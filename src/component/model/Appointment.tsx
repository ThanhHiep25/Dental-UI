'use client';

import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import {
    X,
    CalendarCheck,
    MessageSquareHeart,
    Clock,
    Info,
    User,
    Mail,
    Phone,
    Building2,
    ChevronDown,
    Sparkles,
    Stethoscope,
    CalendarDays,
    Sun,
    Sunset,
    Moon,
    ChevronLeft,
    ChevronRight,
} from 'lucide-react';
import { getServices, Service } from '@/services/services';
// dentist selection removed per request
import { sendConsultation, quickBooking, validateQuickBooking, QuickBookingPayload } from '@/services/appointment';
import { UserAPI, ApiResponse, UserProfile } from '@/services/user';
import { Dentist, DentistAPI, DentistDayData, DentistAppointment } from '@/services/dentist';
import { Branch, BranchAPI } from '@/services/branches';

interface AppointmentModalProps {
    isOpen: boolean;
    onClose: () => void;
    defaultTab?: 'consultation' | 'appointment';
    // When provided, try to preselect a service whose description or name matches this slug
    defaultServiceSlug?: string;
    // Optional: prefer preselect by id when pages know the service id
    defaultServiceId?: number;
}

const AppointmentModal: React.FC<AppointmentModalProps> = ({
    isOpen,
    onClose,
    defaultTab,
    defaultServiceSlug,
    defaultServiceId,
}) => {
    const { t, i18n } = useTranslation();
    const [loading, setLoading] = useState(false);
    const [activeTab, setActiveTab] = useState('consultation');
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [dentistId, setDentistId] = useState<number | ''>('');
    const [branchId, setBranchId] = useState<number | ''>('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [notes, setNotes] = useState('');
    const [dentists, setDentists] = useState<Dentist[]>([]);
    const [services, setServices] = useState<Service[]>([]);
    const [branches, setBranches] = useState<Branch[]>([]);

    const [serviceId, setServiceId] = useState<number | ''>('');

    const [consultationMethod, setConsultationMethod] = useState('Zalo');
    const [consultationContent, setConsultationContent] = useState('');

    // State for available time slots
    const [availableSlots, setAvailableSlots] = useState<string[]>([]);
    const [bookedSlots, setBookedSlots] = useState<string[]>([]); // Slots that are booked
    const [pastSlots, setPastSlots] = useState<string[]>([]); // Slots that are in the past (for today)
    const [loadingSlots, setLoadingSlots] = useState(false);
    const [dentistDayData, setDentistDayData] = useState<DentistDayData | null>(null);
    const [mounted, setMounted] = useState(false);
    const [timePeriod, setTimePeriod] = useState<'morning' | 'afternoon' | 'evening'>('morning');
    const customDateInputRef = useRef<HTMLInputElement | null>(null);
    const dateStripRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        setMounted(true);
    }, []);

    // Generate next 14 days for quick horizontal date strip
    const quickDates = useMemo(() => {
        const list: { iso: string; weekday: string; dayNum: string; monthLabel: string }[] = [];
        const weekdayKeys = ['appt_sun', 'appt_mon', 'appt_tue', 'appt_wed', 'appt_thu', 'appt_fri', 'appt_sat'];
        const enMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const now = new Date();
        const isEn = i18n.language?.startsWith('en');
        for (let i = 0; i < 14; i++) {
            const d = new Date(now);
            d.setDate(now.getDate() + i);
            const yyyy = d.getFullYear();
            const mm = String(d.getMonth() + 1).padStart(2, '0');
            const dd = String(d.getDate()).padStart(2, '0');
            const iso = `${yyyy}-${mm}-${dd}`;
            const weekday = i === 0 ? t('appt_today') : i === 1 ? t('appt_tomorrow') : t(weekdayKeys[d.getDay()]);
            const monthLabel = isEn ? enMonths[d.getMonth()] : `Th${d.getMonth() + 1}`;
            list.push({
                iso,
                weekday,
                dayNum: dd,
                monthLabel,
            });
        }
        return list;
    }, [t, i18n.language]);

    // Working hours configuration (8:00 - 20:00)
    const WORK_START_HOUR = 8;
    const WORK_END_HOUR = 20;
    const SLOT_INTERVAL_MINUTES = 30; // 30-minute slots

    // Calculate all time slots and categorize them
    const calculateAllSlots = useCallback((appointments: DentistAppointment[], selectedDate: string): { available: string[], booked: string[], past: string[] } => {
        const available: string[] = [];
        const booked: string[] = [];
        const past: string[] = [];
        const now = new Date();
        const selectedDateObj = new Date(selectedDate);
        const isToday = selectedDateObj.toDateString() === now.toDateString();

        // Generate all possible slots from 8:00 to 20:00
        for (let hour = WORK_START_HOUR; hour < WORK_END_HOUR; hour++) {
            for (let minute = 0; minute < 60; minute += SLOT_INTERVAL_MINUTES) {
                const slotTime = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
                
                // If today, check if slot is in the past
                if (isToday) {
                    const slotDateTime = new Date(selectedDate);
                    slotDateTime.setHours(hour, minute, 0, 0);
                    if (slotDateTime <= now) {
                        past.push(slotTime);
                        continue;
                    }
                }

                // Check if this slot conflicts with any appointment
                let isBooked = false;
                const slotStart = hour * 60 + minute; // in minutes from midnight
                const slotEnd = slotStart + SLOT_INTERVAL_MINUTES; // slot end time

                for (const apt of appointments) {
                    // Parse appointment times (they are in UTC, need to convert to local)
                    const aptStart = new Date(apt.scheduledTime);
                    const aptEnd = new Date(apt.endTime);
                    
                    // Convert to local minutes from midnight
                    const aptStartMinutes = aptStart.getHours() * 60 + aptStart.getMinutes();
                    const aptEndMinutes = aptEnd.getHours() * 60 + aptEnd.getMinutes();

                    // Check overlap: Two intervals [A, B) and [C, D) overlap if A < D AND C < B
                    // Slot interval: [slotStart, slotEnd)
                    // Appointment interval: [aptStartMinutes, aptEndMinutes)
                    // They overlap if: slotStart < aptEndMinutes AND aptStartMinutes < slotEnd
                    if (slotStart < aptEndMinutes && aptStartMinutes < slotEnd) {
                        isBooked = true;
                        break;
                    }
                }

                if (isBooked) {
                    booked.push(slotTime);
                } else {
                    available.push(slotTime);
                }
            }
        }

        return { available, booked, past };
    }, []);

    // Fetch dentist appointments when date or dentistId changes
    useEffect(() => {
        if (!isOpen || !date) {
            setAvailableSlots([]);
            setBookedSlots([]);
            setPastSlots([]);
            setDentistDayData(null);
            return;
        }

        if (dentistId === '') {
            const { available, booked, past } = calculateAllSlots([], date);
            setAvailableSlots(available);
            setBookedSlots(booked);
            setPastSlots(past);
            setDentistDayData(null);
            return;
        }

        const fetchDentistSchedule = async () => {
            setLoadingSlots(true);
            try {
                const res = await DentistAPI.getDentistsByDay(date);
                if (res.success && res.data) {
                    const dentistData = res.data.find(d => d.dentistId === Number(dentistId));
                    if (dentistData) {
                        setDentistDayData(dentistData);
                        const { available, booked, past } = calculateAllSlots(dentistData.appointments, date);
                        setAvailableSlots(available);
                        setBookedSlots(booked);
                        setPastSlots(past);
                    } else {
                        // Dentist not found in response, assume all slots available
                        setDentistDayData(null);
                        const { available, booked, past } = calculateAllSlots([], date);
                        setAvailableSlots(available);
                        setBookedSlots(booked);
                        setPastSlots(past);
                    }
                } else {
                    setAvailableSlots([]);
                    setBookedSlots([]);
                    setPastSlots([]);
                    setDentistDayData(null);
                }
            } catch (err) {
                console.error('Failed to fetch dentist schedule', err);
                setAvailableSlots([]);
                setBookedSlots([]);
                setPastSlots([]);
                setDentistDayData(null);
            } finally {
                setLoadingSlots(false);
            }
        };

        fetchDentistSchedule();
    }, [isOpen, date, dentistId, calculateAllSlots]);

    // client-side min date for date input (YYYY-MM-DD)
    const todayIso = new Date().toISOString().slice(0, 10);

    // Default to today's date when opening modal if no date selected yet
    useEffect(() => {
        if (isOpen && !date) {
            setDate(todayIso);
        }
    }, [isOpen, date, todayIso]);
    const formatDateForBackend = (isoDate: string) => {
        if (!isoDate) return isoDate;
        // Normalize various input forms (yyyy-MM-dd, dd-MM-yyyy, dd/MM/yyyy) -> yyyy-MM-dd
        const parts = isoDate.split(/[-\/]/).map(s => s.trim());
        if (parts.length === 3) {
            let y = parts[0], m = parts[1], d = parts[2];
            // detect year position
            if (parts[0].length === 4) {
                // already yyyy-MM-dd
                y = parts[0]; m = parts[1]; d = parts[2];
            } else if (parts[2].length === 4) {
                // dd-MM-yyyy or dd/MM/yyyy
                y = parts[2]; m = parts[1]; d = parts[0];
            }
            const pad = (s: string) => s.padStart(2, '0');
            return `${y}-${pad(m)}-${pad(d)}`;
        }
        return isoDate;
    };

    // Normalize string for loose matching
    const toNorm = (v?: string) => (v || '').toLowerCase().replace(/[_-]+/g, ' ').trim();

    useEffect(() => {
        if (!isOpen) return;

        (async () => {
            try {
                const list = await getServices();
                setServices(list);
            } catch (err) {
                console.error('Failed to load services', err);
            }
        })();


        (async () => {
            try {
                const res = await DentistAPI.getDentists();
                if (res.success && res.data) {
                    setDentists(res.data);
                }
            } catch (err) {
                console.error('Failed to load dentists', err);
            }
        })();

        (async () => {
            try {
                const res = await BranchAPI.getBranches();
                if (res && res.success && res.data) {
                    setBranches(res.data);
                }
            } catch (err) {
                console.error('Failed to load branches', err);
            }
        })();


        (async () => {
            if (typeof window === 'undefined' || !localStorage.getItem('accessToken')) {
                return;
            }
            try {
                const meRes = await UserAPI.getMe();
                // meRes may be ApiResponse<UserMe> or raw UserMe
                const me = meRes?.data ?? meRes;
                const uid = me?.id;
                if (!uid) return;

                // prefer profile phone if available
                let profilePhone: string | undefined;
                try {
                    const profileRes = (await UserAPI.getProfile(uid)) as ApiResponse<UserProfile> | undefined;
                    if (profileRes && profileRes.success) {
                        profilePhone = profileRes.data?.phone as string | undefined;
                    }
                } catch (innerErr) {
                    console.debug('Failed to load user profile', innerErr);
                }

                const fullName = me?.fullName ?? me?.username ?? '';
                const emailVal = me?.email ?? '';
                const phoneVal = profilePhone ?? me?.phone ?? '';

                // Only auto-fill if fields are empty (so manual edits aren't overwritten)
                if (!name && fullName) setName(fullName);
                if (!email && emailVal) setEmail(emailVal);
                if (!phone && phoneVal) setPhone(phoneVal);
            } catch (error) {
                console.debug('User not logged in or failed to fetch user', error);
            }
        })();
    }, [isOpen, name, email, phone]);

    // When opening, set default tab if provided
    useEffect(() => {
        if (isOpen && defaultTab) {
            setActiveTab(defaultTab);
        }
    }, [isOpen, defaultTab]);

    // Preselect service by slug or name when available
    useEffect(() => {
        if (!isOpen) return;
        // If a numeric id was provided prefer that (most robust)
        if (typeof defaultServiceId === 'number' && serviceId === '') {
            const byId = services.find(s => s.id === defaultServiceId);
            if (byId) {
                setServiceId(byId.id);
                return;
            }
        }

        if (!defaultServiceSlug) return;
        if (serviceId !== '') return; // already selected
        if (!services || services.length === 0) return;

        const slug = toNorm(defaultServiceSlug);
        const match = services.find(s => {
            // allow matching against name, description, or an explicit slug field
            const nameNorm = toNorm(s.name);
            const descNorm = toNorm(s.description);
            const meta = s as Service & Record<string, unknown>;
            const slugFieldRaw = meta.slug ?? meta.code ?? '';
            const slugField = toNorm(String(slugFieldRaw || ''));

            // exact matches
            if (nameNorm === slug) return true;
            if (descNorm === slug) return true;
            if (slugField === slug) return true;

            // partial includes (looser match)
            if (nameNorm.includes(slug)) return true;
            if (descNorm.includes(slug)) return true;
            if (slugField.includes(slug)) return true;

            // also allow passing numeric id as slug string
            if (!Number.isNaN(Number(defaultServiceSlug)) && Number(defaultServiceSlug) === s.id) return true;
            return false;
        });

        if (match) setServiceId(match.id);
    }, [isOpen, defaultServiceSlug, services, serviceId, defaultServiceId]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            setLoading(true);


            if (activeTab === 'consultation') {
                const payload = {
                    fullName: name,
                    email,
                    phone,
                    method: consultationMethod,
                    content: consultationContent || notes,
                    branchId: Number(branchId) || undefined,
                };
                const json = await sendConsultation(payload);
                if (json && json.success) {
                    toast.success(t('appt_success_consult'), {
                        position: "top-right",
                        autoClose: 5000,
                        hideProgressBar: false,
                        closeOnClick: true,
                        pauseOnHover: true,
                        draggable: true,
                        progress: undefined,
                        theme: "light",
                    });
                    setName('');
                    setEmail('');
                    setPhone('');
                    setConsultationMethod('Zalo');
                    setConsultationContent('');
                    setNotes('');
                    setBranchId('');
                    //  setTimeout(() => onClose(), 1200);
                } else {
                    const msg = json?.message || t('appt_fail_consult');
                    toast.error(msg, {
                        position: "top-right",
                        autoClose: 5000,
                        hideProgressBar: false,
                        closeOnClick: true,
                        pauseOnHover: true,
                        draggable: true,
                        progress: undefined,
                        theme: "light",
                    });
                }
                return;
            }

            if (activeTab === 'appointment') {
                if (!date) {
                    toast.error(t('appt_err_select_date'));
                    return;
                }
                if (!time) {
                    toast.error(t('appt_err_select_time'));
                    return;
                }
                // Build robust scheduled time representations to avoid device timezone/parsing issues.
                const buildScheduledIsoAndLocal = (dateStr: string, timeStr: string) => {
                    const pad = (n: number) => String(n).padStart(2, '0');
                    // Accept common separators and orders: YYYY-MM-DD (native date input), DD-MM-YYYY or DD/MM/YYYY
                    const partsRaw = (dateStr || '').split(/[-\/]/).map(s => Number(s));
                    let y = 0, m = 1, d = 1;
                    if (partsRaw.length === 3) {
                        // If first part looks like a year (>= 1000) assume YYYY-M-D
                        if (partsRaw[0] >= 1000) {
                            y = partsRaw[0]; m = partsRaw[1]; d = partsRaw[2];
                        } else if (partsRaw[2] >= 1000) {
                            // if last part looks like a year assume D-M-YYYY
                            y = partsRaw[2]; m = partsRaw[1]; d = partsRaw[0];
                        } else {
                            // Fallback to Y-M-D if ambiguous
                            y = partsRaw[0]; m = partsRaw[1]; d = partsRaw[2];
                        }
                    }

                    const [hh, mm] = (timeStr || '00:00').split(':').map(s => Number(s));
                    // Construct a Date using numeric components (interpreted as local time)
                    const localDt = new Date(y || 0, (m || 1) - 1, d || 1, hh || 0, mm || 0, 0, 0);
                    const iso = localDt.toISOString(); // canonical UTC ISO string

                    const scheduledLocal = `${y}-${pad(m || 1)}-${pad(d || 1)} ${pad(hh || 0)}:${pad(mm || 0)}`;
                    // timezone offset like +07:00
                    const offsetMin = -localDt.getTimezoneOffset();
                    const sign = offsetMin >= 0 ? '+' : '-';
                    const offH = pad(Math.floor(Math.abs(offsetMin) / 60));
                    const offM = pad(Math.abs(offsetMin) % 60);
                    const scheduledLocalWithOffset = `${scheduledLocal} ${sign}${offH}:${offM}`;
                    return { iso, scheduledLocal, scheduledLocalWithOffset };
                };

                const { iso, scheduledLocalWithOffset } = buildScheduledIsoAndLocal(date, time);

                const payload: QuickBookingPayload = {
                    fullName: name,
                    email,
                    phone,
                    serviceId: Number(serviceId) || 0,
                    dentistId: Number(dentistId) || undefined,
                    branchId: Number(branchId) || undefined,
                    date: formatDateForBackend(date),
                    time,
                    // add a canonical ISO scheduled time and a localized representation with timezone offset
                    scheduledTime: iso,
                    scheduledLocal: scheduledLocalWithOffset,
                    notes,
                };
                // runtime validate before sending
                try {
                    const validation = validateQuickBooking(payload);
                    if (!validation.valid) {
                        const msg = validation.errors.join('; ');

                        toast.error(msg, { position: 'top-right', autoClose: 5000, theme: 'light' });
                        setLoading(false);
                        return;
                    }
                } catch (err) {
                    console.error('Validation error', err);
                }

                // Call booking API with defensive error handling so backend messages surface (e.g. trùng thời gian)
                try {
                    const json = await quickBooking(payload);
                    if (json && json.success) {
                        const msg = t('appt_success_book');
                        toast.success(msg, {
                            position: "top-right",
                            autoClose: 5000,
                            hideProgressBar: false,
                            closeOnClick: true,
                            pauseOnHover: true,
                            draggable: true,
                            progress: undefined,
                            theme: "light",
                        });
                        setName('');
                        setEmail('');
                        setPhone('');
                        setDentistId('');
                        setBranchId('');
                        setServiceId('');
                        setDate('');
                        setTime('');
                        setNotes('');
                    } else {
                        const msg = json?.message || t('appt_fail_book');
                        toast.error(msg, {
                            position: "top-right",
                            autoClose: 5000,
                            hideProgressBar: false,
                            closeOnClick: true,
                            pauseOnHover: true,
                            draggable: true,
                            progress: undefined,
                            theme: "light",
                        });

                        // Handle time conflict: clear time and refresh slots so user can re-pick
                        if (msg && msg.includes('trùng thời gian')) {
                            setTime('');
                            if (date && dentistId !== '') {
                                setLoadingSlots(true);
                                try {
                                    const res = await DentistAPI.getDentistsByDay(date);
                                    if (res.success && res.data) {
                                        const dentistData = res.data.find(d => d.dentistId === Number(dentistId));
                                        if (dentistData) {
                                            setDentistDayData(dentistData);
                                            const { available, booked, past } = calculateAllSlots(dentistData.appointments || [], date);
                                            setAvailableSlots(available);
                                            setBookedSlots(booked);
                                            setPastSlots(past);
                                        } else {
                                            // Dentist not in payload, assume free slots
                                            setDentistDayData(null);
                                            const { available, booked, past } = calculateAllSlots([], date);
                                            setAvailableSlots(available);
                                            setBookedSlots(booked);
                                            setPastSlots(past);
                                        }
                                        toast.info(t('appt_slots_updated'), {
                                            position: "top-right",
                                            autoClose: 4000,
                                            hideProgressBar: false,
                                            closeOnClick: true,
                                            pauseOnHover: true,
                                            draggable: true,
                                            progress: undefined,
                                            theme: "light",
                                        });
                                    }
                                } catch (refreshErr) {
                                    console.error('Failed to refresh slots after conflict', refreshErr);
                                } finally {
                                    setLoadingSlots(false);
                                }
                            }
                        }
                    }
                } catch (bookingErr) {
                    console.error('Booking error', bookingErr);
                    const apiMsg = (bookingErr as any)?.response?.data?.message;
                    const msg = apiMsg || t('appt_fail_book');
                    toast.error(msg, {
                        position: "top-right",
                        autoClose: 5000,
                        hideProgressBar: false,
                        closeOnClick: true,
                        pauseOnHover: true,
                        draggable: true,
                        progress: undefined,
                        theme: "light",
                    });

                    if (msg && msg.includes('trùng thời gian')) {
                        setTime('');
                        if (date && dentistId !== '') {
                            setLoadingSlots(true);
                            try {
                                const res = await DentistAPI.getDentistsByDay(date);
                                if (res.success && res.data) {
                                    const dentistData = res.data.find(d => d.dentistId === Number(dentistId));
                                    if (dentistData) {
                                        setDentistDayData(dentistData);
                                        const { available, booked, past } = calculateAllSlots(dentistData.appointments || [], date);
                                        setAvailableSlots(available);
                                        setBookedSlots(booked);
                                        setPastSlots(past);
                                    } else {
                                        setDentistDayData(null);
                                        const { available, booked, past } = calculateAllSlots([], date);
                                        setAvailableSlots(available);
                                        setBookedSlots(booked);
                                        setPastSlots(past);
                                    }
                                    toast.info('Danh sách khung giờ đã được cập nhật. Vui lòng chọn khung giờ khác.', {
                                        position: "top-right",
                                        autoClose: 4000,
                                        hideProgressBar: false,
                                        closeOnClick: true,
                                        pauseOnHover: true,
                                        draggable: true,
                                        progress: undefined,
                                        theme: "light",
                                    });
                                }
                            } catch (refreshErr) {
                                console.error('Failed to refresh slots after conflict', refreshErr);
                            } finally {
                                setLoadingSlots(false);
                            }
                        }
                    }
                }
                return;
            }
        } catch (err) {
            console.error('Submit error', err);
            toast.error(t('appt_network_error'), {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
            });
        } finally {
            setLoading(false);
        }
    };

    const backdropVariants = { hidden: { opacity: 0 }, visible: { opacity: 1 } };
    const modalVariants = {
        hidden: { y: '50vh', opacity: 0 },
        visible: { y: '0', opacity: 1, transition: { duration: 0.4, damping: 25, stiffness: 500 } },
        exit: { y: '100vh', opacity: 0 },
    };

    if (!isOpen || !mounted) return null;

    const inputClass =
        'w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-gray-50/70 text-gray-800 text-sm focus:bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none transition-all';
    const inputWithIconClass =
        'w-full pl-10 pr-3.5 py-2.5 rounded-xl border border-gray-200 bg-gray-50/70 text-gray-800 text-sm focus:bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none transition-all';
    const selectWithIconClass =
        'w-full pl-10 pr-9 py-2.5 rounded-xl border border-gray-200 bg-gray-50/70 text-gray-800 text-sm focus:bg-white focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 focus:outline-none transition-all cursor-pointer';
    const labelClass = 'block text-xs font-semibold text-gray-700 mb-1.5';

    return createPortal(
        <AnimatePresence>
            <motion.div
                className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-3 sm:p-4"
                variants={backdropVariants}
                initial="hidden"
                animate="visible"
                exit="hidden"
                onClick={onClose}
            >
                <motion.div
                    className="bg-white rounded-3xl shadow-2xl border border-gray-100 w-full max-w-2xl mx-auto relative flex flex-col max-h-[90vh] overflow-hidden"
                    variants={modalVariants}
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Top bar with modern segmented tabs and close button */}
                    <div className="px-5 sm:px-7 pt-5 pb-4 border-b border-gray-100 flex items-center justify-between gap-4 bg-white shrink-0">
                        <div className="grid grid-cols-2 bg-gray-100 p-1 rounded-xl flex-1 max-w-sm">
                            <button
                                type="button"
                                className={`relative flex items-center justify-center gap-2 py-2 px-3 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                                    activeTab === 'consultation'
                                        ? 'text-gray-900'
                                        : 'text-gray-500 hover:text-gray-800'
                                }`}
                                onClick={() => setActiveTab('consultation')}
                            >
                                {activeTab === 'consultation' && (
                                    <motion.span
                                        layoutId="appointment-tab-pill"
                                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                                        className="absolute inset-0 bg-white rounded-lg shadow-sm"
                                    />
                                )}
                                <MessageSquareHeart className={`w-4 h-4 relative z-10 ${activeTab === 'consultation' ? 'text-teal-600' : ''}`} />
                                <span className="relative z-10">{t('appt_tab_consultation')}</span>
                            </button>

                            <button
                                type="button"
                                className={`relative flex items-center justify-center gap-2 py-2 px-3 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                                    activeTab === 'appointment'
                                        ? 'text-gray-900'
                                        : 'text-gray-500 hover:text-gray-800'
                                }`}
                                onClick={() => setActiveTab('appointment')}
                            >
                                {activeTab === 'appointment' && (
                                    <motion.span
                                        layoutId="appointment-tab-pill"
                                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                                        className="absolute inset-0 bg-white rounded-lg shadow-sm"
                                    />
                                )}
                                <CalendarCheck className={`w-4 h-4 relative z-10 ${activeTab === 'appointment' ? 'text-teal-600' : ''}`} />
                                <span className="relative z-10">{t('appt_tab_appointment')}</span>
                            </button>
                        </div>

                        <button
                            type="button"
                            onClick={onClose}
                            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-800 flex items-center justify-center transition-colors cursor-pointer shrink-0"
                            aria-label="Close modal"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>

                    <div className="px-5 sm:px-7 py-6 overflow-y-auto flex-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                    <AnimatePresence mode="wait">
                        {activeTab === 'consultation' && (
                            <motion.form key="consultation" onSubmit={handleSubmit} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 16 }} transition={{ duration: 0.18 }} className="space-y-4">
                                <div className="pb-1">
                                    <h2 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
                                        {t('appt_consult_title')}
                                    </h2>
                                    <p className="text-xs sm:text-sm text-gray-500 mt-1">
                                        {t('appt_consult_subtitle')}
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className={labelClass}>{t('appt_full_name')}</label>
                                        <div className="relative">
                                            <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                            <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder={t('appt_full_name_placeholder')} className={inputWithIconClass} required />
                                        </div>
                                    </div>
                                    <div>
                                        <label className={labelClass}>{t('appt_email')}</label>
                                        <div className="relative">
                                            <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@example.com" className={inputWithIconClass} required />
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className={labelClass}>{t('appt_phone')}</label>
                                        <div className="relative">
                                            <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                            <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="09xx xxx xxx" className={inputWithIconClass} required />
                                        </div>
                                    </div>

                                    <div>
                                        <label className={labelClass}>{t('appt_branch_optional')}</label>
                                        <div className="relative">
                                            <Building2 className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                            <select value={branchId} onChange={(e) => setBranchId(e.target.value === '' ? '' : Number(e.target.value))} className={selectWithIconClass}>
                                                <option value="">{t('appt_select_branch')}</option>
                                                {branches.map(b => <option key={b.id} value={b.id}>{b.name}{b.address ? ` - ${b.address}` : ''}</option>)}
                                            </select>
                                            <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label className={labelClass}>{t('appt_consult_method')}</label>
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                                        {(['Zalo', 'Hotline', 'Email', 'Phone'] as const).map((method) => (
                                            <label
                                                key={method}
                                                className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-xs sm:text-sm font-medium cursor-pointer transition-all ${
                                                    consultationMethod === method
                                                        ? 'border-teal-600 bg-teal-50 text-teal-700 font-semibold'
                                                        : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50'
                                                }`}
                                            >
                                                <input
                                                    type="radio"
                                                    name="consultationMethod"
                                                    value={method}
                                                    checked={consultationMethod === method}
                                                    onChange={(e) => setConsultationMethod(e.target.value)}
                                                    className="sr-only"
                                                />
                                                <span className={`w-1.5 h-1.5 rounded-full ${consultationMethod === method ? 'bg-teal-600' : 'bg-gray-300'}`} />
                                                <span>{method}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className={labelClass}>{t('appt_consult_content')}</label>
                                    <textarea
                                        value={consultationContent || notes}
                                        onChange={(e) => { setConsultationContent(e.target.value); setNotes(e.target.value); }}
                                        rows={3}
                                        placeholder={t('appt_consult_content_placeholder')}
                                        className={inputClass}
                                    />
                                </div>

                                <motion.button
                                    whileHover={{ scale: 1.01 }}
                                    whileTap={{ scale: 0.99 }}
                                    type="submit"
                                    className="w-full bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold py-3.5 rounded-xl shadow-sm transition-colors cursor-pointer disabled:opacity-60"
                                    disabled={loading}
                                >
                                    {loading ? t('appt_sending') : t('appt_submit_consult')}
                                </motion.button>
                            </motion.form>
                        )}

                        {activeTab === 'appointment' && (
                            <motion.form key="appointment" onSubmit={handleSubmit} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.18 }} className="space-y-4">
                                <div className="pb-1">
                                    <h2 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
                                        {t('appt_book_title')}
                                    </h2>
                                    <p className="text-xs sm:text-sm text-gray-500 mt-1">
                                        {t('appt_book_subtitle')}
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className={labelClass}>{t('appt_full_name')}</label>
                                        <div className="relative">
                                            <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                            <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder={t('appt_full_name_placeholder')} className={inputWithIconClass} required />
                                        </div>
                                    </div>
                                    <div>
                                        <label className={labelClass}>{t('appt_email')}</label>
                                        <div className="relative">
                                            <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@example.com" className={inputWithIconClass} required />
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className={labelClass}>{t('appt_phone')}</label>
                                        <div className="relative">
                                            <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                            <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="09xx xxx xxx" className={inputWithIconClass} required />
                                        </div>
                                    </div>
                                    <div>
                                        <label className={labelClass}>{t('appt_branch')}</label>
                                        <div className="relative">
                                            <Building2 className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                            <select value={branchId} onChange={(e) => setBranchId(e.target.value === '' ? '' : Number(e.target.value))} className={selectWithIconClass} required>
                                                <option value="">{t('appt_select_branch')}</option>
                                                {branches.map(b => <option key={b.id} value={b.id}>{b.name}{b.address ? ` - ${b.address}` : ''}</option>)}
                                            </select>
                                            <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                                        </div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div>
                                        <label className={labelClass}>{t('appt_select_service')}</label>
                                        <div className="relative">
                                            <Sparkles className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                            <select value={serviceId} onChange={(e) => setServiceId(e.target.value === '' ? '' : Number(e.target.value))} className={selectWithIconClass} required>
                                                <option value="">{t('appt_select_service')}</option>
                                                {services.map((s) => (
                                                    <option key={s.id} value={s.id}>
                                                        {s.name}
                                                        {typeof s.price === 'number' ? ` - ${s.price.toLocaleString('vi-VN')}đ` : ''}
                                                        {typeof s.durationMinutes === 'number' ? ` • ${s.durationMinutes} ${t('appt_minutes')}` : ''}
                                                    </option>
                                                ))}
                                            </select>
                                            <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                                        </div>

                                        {serviceId !== '' && (() => {
                                            const svc = services.find(s => s.id === Number(serviceId));
                                            if (!svc) return null;
                                            return (
                                                <div className="mt-2.5 rounded-xl border border-teal-100 bg-teal-50/60 p-3 text-xs sm:text-sm text-gray-700">
                                                    <div className="font-semibold text-teal-800">{svc.name}</div>
                                                    <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-teal-700">
                                                        {typeof svc.price === 'number' && (
                                                            <span><span className="font-medium">{t('appt_price')}</span> {svc.price.toLocaleString('vi-VN')}đ</span>
                                                        )}
                                                        {typeof svc.durationMinutes === 'number' && (
                                                            <span><span className="font-medium">{t('appt_duration')}</span> {svc.durationMinutes} {t('appt_minutes')}</span>
                                                        )}
                                                    </div>
                                                    {svc.description && <p className="mt-1 text-gray-600 text-xs">{svc.description}</p>}
                                                </div>
                                            );
                                        })()}
                                    </div>

                                    <div>
                                        <label className={labelClass}>{t('appt_select_dentist')}</label>
                                        <div className="relative">
                                            <Stethoscope className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                                            <select value={dentistId} onChange={(e) => setDentistId(e.target.value === '' ? '' : Number(e.target.value))} className={selectWithIconClass} required>
                                                <option value="">{t('appt_select_dentist')}</option>
                                                {dentists.map((d) => <option key={d.id} value={d.id}>{d.name}{d.specialization ? ` - ${d.specialization}` : ''}</option>)}
                                            </select>
                                            <ChevronDown className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                                        </div>

                                        {dentistId !== '' && (() => {
                                            const dent = dentists.find(d => d.id === Number(dentistId));
                                            if (!dent) return null;
                                            return (
                                                <div className="mt-2.5 rounded-xl border border-teal-100 bg-teal-50/60 p-3 text-xs sm:text-sm text-gray-700">
                                                    <div className="font-semibold text-teal-800">{dent.name}</div>
                                                    <div className="mt-1 text-teal-700 break-all">
                                                        <span className="font-medium">Email:</span> {dent.email}
                                                    </div>
                                                    {dent.specialization && <p className="mt-1 text-gray-600 text-xs">{dent.specialization}</p>}
                                                </div>
                                            );
                                        })()}
                                    </div>
                                </div>

                                {/* Modern Quick-Date Strip */}
                                <div>
                                    <div className="flex items-center justify-between mb-2">
                                        <label className="text-xs font-semibold text-gray-700 flex items-center gap-1.5">
                                            <CalendarDays className="w-4 h-4 text-teal-600" />
                                            <span>{t('appt_date')}</span>
                                            {date && (
                                                <span className="ml-1 px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 font-semibold text-[11px]">
                                                    {date.split('-').reverse().join('/')}
                                                </span>
                                            )}
                                        </label>

                                        <div className="flex items-center gap-2">
                                            <div className="flex items-center gap-1">
                                                <button
                                                    type="button"
                                                    onClick={() => dateStripRef.current?.scrollBy({ left: -220, behavior: 'smooth' })}
                                                    className="w-6 h-6 rounded-full border border-gray-200 bg-white hover:bg-gray-50 text-gray-500 hover:text-gray-800 flex items-center justify-center transition-colors cursor-pointer"
                                                    aria-label="Ngày trước"
                                                >
                                                    <ChevronLeft className="w-3.5 h-3.5" />
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => dateStripRef.current?.scrollBy({ left: 220, behavior: 'smooth' })}
                                                    className="w-6 h-6 rounded-full border border-gray-200 bg-white hover:bg-gray-50 text-gray-500 hover:text-gray-800 flex items-center justify-center transition-colors cursor-pointer"
                                                    aria-label="Ngày tiếp theo"
                                                >
                                                    <ChevronRight className="w-3.5 h-3.5" />
                                                </button>
                                            </div>
                                            <div className="relative">
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        const el = customDateInputRef.current;
                                                        if (!el) return;
                                                        if (typeof el.showPicker === 'function') {
                                                            el.showPicker();
                                                        } else {
                                                            el.click();
                                                        }
                                                    }}
                                                    className="inline-flex items-center gap-1 text-xs font-semibold text-teal-600 hover:text-teal-700 cursor-pointer"
                                                >
                                                    <CalendarDays className="w-3.5 h-3.5" />
                                                    <span>{t('appt_other_date')}</span>
                                                </button>
                                                <input
                                                    ref={customDateInputRef}
                                                    type="date"
                                                    value={date}
                                                    min={todayIso}
                                                    onChange={(e) => { setDate(e.target.value); setTime(''); }}
                                                    className="sr-only"
                                                    tabIndex={-1}
                                                    aria-label={t('appt_other_date')}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div
                                        ref={dateStripRef}
                                        className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
                                    >
                                        {quickDates.map((d) => {
                                            const isSelected = date === d.iso;
                                            return (
                                                <button
                                                    key={d.iso}
                                                    type="button"
                                                    onClick={() => { setDate(d.iso); setTime(''); }}
                                                    className={`shrink-0 min-w-[68px] py-2 px-2.5 rounded-2xl border text-center transition-all cursor-pointer ${
                                                        isSelected
                                                            ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                                                            : 'bg-gray-50/70 text-gray-700 border-gray-200 hover:bg-teal-50/50 hover:border-teal-300'
                                                    }`}
                                                >
                                                    <div className={`text-[11px] font-medium ${isSelected ? 'text-teal-100' : 'text-gray-500'}`}>
                                                        {d.weekday}
                                                    </div>
                                                    <div className="text-base font-bold leading-tight mt-0.5">{d.dayNum}</div>
                                                    <div className={`text-[10px] ${isSelected ? 'text-teal-100' : 'text-gray-400'}`}>
                                                        {d.monthLabel}
                                                    </div>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Available Time Slots grouped by Morning / Afternoon / Evening */}
                                {date && (
                                    <div className="pt-1">
                                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                                            <label className="text-xs font-semibold text-gray-700 inline-flex items-center gap-1.5">
                                                <Clock className="w-4 h-4 text-teal-600" />
                                                <span>{t('appt_select_time')}</span>
                                                {time && (
                                                    <span className="ml-1 px-2 py-0.5 rounded-full bg-teal-600 text-white font-semibold text-[11px]">
                                                        {time}
                                                    </span>
                                                )}
                                                {dentistDayData && (
                                                    <span className="text-xs font-normal text-gray-500 ml-1">
                                                        ({dentistDayData.totalAppointments} {t('appt_appointments_count')})
                                                    </span>
                                                )}
                                            </label>

                                            {/* Legend */}
                                            <div className="flex flex-wrap gap-3 text-[11px]">
                                                <span className="inline-flex items-center gap-1 text-gray-600">
                                                    <span className="w-2.5 h-2.5 rounded-sm bg-white border border-teal-300" />
                                                    {t('appt_legend_available')}
                                                </span>
                                                <span className="inline-flex items-center gap-1 text-gray-600">
                                                    <span className="w-2.5 h-2.5 rounded-sm bg-red-100 border border-red-300" />
                                                    {t('appt_legend_booked')}
                                                </span>
                                                <span className="inline-flex items-center gap-1 text-gray-600">
                                                    <span className="w-2.5 h-2.5 rounded-sm bg-gray-200 border border-gray-300" />
                                                    {t('appt_legend_past')}
                                                </span>
                                            </div>
                                        </div>

                                        {loadingSlots ? (
                                            <div className="flex items-center justify-center py-6 rounded-2xl border border-gray-200 bg-gray-50/70">
                                                <svg className="animate-spin h-5 w-5 text-teal-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                </svg>
                                                <span className="ml-2 text-sm text-gray-600">{t('appt_loading_slots')}</span>
                                            </div>
                                        ) : availableSlots.length > 0 || bookedSlots.length > 0 ? (
                                            <div className="p-3 border border-gray-200/80 rounded-2xl bg-gray-50/60 space-y-3">
                                                {(() => {
                                                    const allSlots: { time: string; hour: number; status: 'available' | 'booked' | 'past' }[] = [];
                                                    for (let hour = WORK_START_HOUR; hour < WORK_END_HOUR; hour++) {
                                                        for (let minute = 0; minute < 60; minute += SLOT_INTERVAL_MINUTES) {
                                                            const slotTime = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
                                                            if (pastSlots.includes(slotTime)) {
                                                                allSlots.push({ time: slotTime, hour, status: 'past' });
                                                            } else if (bookedSlots.includes(slotTime)) {
                                                                allSlots.push({ time: slotTime, hour, status: 'booked' });
                                                            } else if (availableSlots.includes(slotTime)) {
                                                                allSlots.push({ time: slotTime, hour, status: 'available' });
                                                            }
                                                        }
                                                    }

                                                    const groups = [
                                                        { key: 'morning' as const, label: t('appt_morning'), range: '08:00 - 11:30', icon: <Sun className="w-3.5 h-3.5 text-amber-500" />, items: allSlots.filter(s => s.hour < 12) },
                                                        { key: 'afternoon' as const, label: t('appt_afternoon'), range: '12:00 - 17:30', icon: <Sunset className="w-3.5 h-3.5 text-orange-500" />, items: allSlots.filter(s => s.hour >= 12 && s.hour < 18) },
                                                        { key: 'evening' as const, label: t('appt_evening'), range: '18:00 - 19:30', icon: <Moon className="w-3.5 h-3.5 text-indigo-500" />, items: allSlots.filter(s => s.hour >= 18) },
                                                    ];

                                                    const currentGroup = groups.find(g => g.key === timePeriod) || groups[0];

                                                    return (
                                                        <>
                                                            <div className="grid grid-cols-3 gap-1.5 bg-gray-200/60 p-1 rounded-xl">
                                                                {groups.map((g) => {
                                                                    const availCount = g.items.filter(s => s.status === 'available').length;
                                                                    const isActive = timePeriod === g.key;
                                                                    return (
                                                                        <button
                                                                            key={g.key}
                                                                            type="button"
                                                                            onClick={() => setTimePeriod(g.key)}
                                                                            className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                                                                                isActive
                                                                                    ? 'bg-white text-gray-900 shadow-sm'
                                                                                    : 'text-gray-500 hover:text-gray-800'
                                                                            }`}
                                                                        >
                                                                            {g.icon}
                                                                            <span>{g.label}</span>
                                                                            <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                                                                                availCount > 0 ? 'bg-teal-50 text-teal-700' : 'bg-gray-100 text-gray-400'
                                                                            }`}>
                                                                                {availCount}
                                                                            </span>
                                                                        </button>
                                                                    );
                                                                })}
                                                            </div>

                                                            <div className="grid grid-cols-4 sm:grid-cols-6 gap-1.5">
                                                                {currentGroup.items.map((slot) => {
                                                                    if (slot.status === 'past') {
                                                                        return (
                                                                            <div
                                                                                key={`slot-${slot.time}`}
                                                                                className="py-2 px-1 rounded-xl text-xs font-medium bg-gray-100 text-gray-400 border border-gray-200 cursor-not-allowed line-through text-center"
                                                                                title={t('appt_past_title')}
                                                                            >
                                                                                {slot.time}
                                                                            </div>
                                                                        );
                                                                    }
                                                                    if (slot.status === 'booked') {
                                                                        return (
                                                                            <div
                                                                                key={`slot-${slot.time}`}
                                                                                className="py-2 px-1 rounded-xl text-xs font-medium bg-red-50 text-red-400 border border-red-200 cursor-not-allowed text-center"
                                                                                title={t('appt_booked_title')}
                                                                            >
                                                                                {slot.time}
                                                                            </div>
                                                                        );
                                                                    }
                                                                    return (
                                                                        <motion.button
                                                                            key={`slot-${slot.time}`}
                                                                            type="button"
                                                                            whileHover={{ scale: 1.03 }}
                                                                            whileTap={{ scale: 0.96 }}
                                                                            onClick={() => setTime(slot.time)}
                                                                            className={`py-2 px-1 rounded-xl text-xs font-semibold transition-all duration-150 cursor-pointer ${
                                                                                time === slot.time
                                                                                    ? 'bg-teal-600 text-white shadow-sm'
                                                                                    : 'bg-white text-gray-700 border border-gray-200 hover:border-teal-400 hover:text-teal-700 hover:bg-teal-50/50'
                                                                            }`}
                                                                        >
                                                                            {slot.time}
                                                                        </motion.button>
                                                                    );
                                                                })}
                                                            </div>
                                                        </>
                                                    );
                                                })()}
                                            </div>
                                        ) : pastSlots.length > 0 ? (
                                            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-2xl border border-gray-200 bg-gray-50/80 text-center sm:text-left">
                                                <div>
                                                    <p className="text-sm font-semibold text-gray-800">{t('appt_after_hours_title')}</p>
                                                    <p className="text-xs text-gray-500 mt-0.5">{t('appt_after_hours_desc')}</p>
                                                </div>
                                                {quickDates[1] && (
                                                    <button
                                                        type="button"
                                                        onClick={() => { setDate(quickDates[1].iso); setTime(''); }}
                                                        className="shrink-0 px-3.5 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold transition-colors cursor-pointer"
                                                    >
                                                        {t('appt_pick_tomorrow')} ({quickDates[1].dayNum}/{quickDates[1].iso.slice(5, 7)})
                                                    </button>
                                                )}
                                            </div>
                                        ) : (
                                            <div className="text-center py-4 text-sm text-orange-600 bg-orange-50 rounded-2xl border border-orange-200">
                                                {t('appt_fully_booked')}
                                            </div>
                                        )}

                                        {/* Show dentist's booked appointments for reference */}
                                        {dentistDayData && dentistDayData.appointments.length > 0 && (
                                            <div className="mt-3 p-3 bg-gray-50 rounded-xl border border-gray-200">
                                                <p className="text-xs text-gray-600 font-semibold mb-2">{t('appt_dentist_booked_details')}</p>
                                                <div className="flex flex-wrap gap-1.5">
                                                    {dentistDayData.appointments.map((apt) => {
                                                        const startTime = new Date(apt.scheduledTime);
                                                        const endTime = new Date(apt.endTime);
                                                        const startStr = `${String(startTime.getHours()).padStart(2, '0')}:${String(startTime.getMinutes()).padStart(2, '0')}`;
                                                        const endStr = `${String(endTime.getHours()).padStart(2, '0')}:${String(endTime.getMinutes()).padStart(2, '0')}`;
                                                        return (
                                                            <span
                                                                key={apt.id}
                                                                className="px-2 py-0.5 text-xs font-medium bg-red-50 border border-red-200 text-red-700 rounded-md"
                                                            >
                                                                {startStr} - {endStr}
                                                            </span>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                )}

                                {/* Hint when dentist not selected yet */}
                                {dentistId === '' && (
                                    <div className="p-2.5 bg-teal-50/70 rounded-xl border border-teal-100 text-teal-700 text-xs flex items-center gap-2">
                                        <Info className="w-4 h-4 shrink-0 text-teal-600" />
                                        <span>{t('appt_select_dentist_hint')}</span>
                                    </div>
                                )}

                                <motion.button
                                    whileHover={{ scale: 1.01 }}
                                    whileTap={{ scale: 0.99 }}
                                    type="submit"
                                    className="w-full bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold py-3.5 rounded-xl shadow-sm transition-colors cursor-pointer disabled:opacity-60"
                                    disabled={loading}
                                >
                                    {loading ? t('appt_sending') : t('appt_submit_book')}
                                </motion.button>
                            </motion.form>
                        )}
                    </AnimatePresence>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>,
        document.body
    );
};

export default AppointmentModal;
