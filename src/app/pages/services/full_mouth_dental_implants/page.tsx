'use client';

import ServiceSimpleLayout from '@/component/services/ServiceSimpleLayout';

const FullMouthDentalImplants: React.FC = () => (
  <ServiceSimpleLayout
    badgeKey="full_mouth_dental_implants"
    titleKey="svc_full_implant_title"
    descKey="svc_full_implant_desc"
    imageSrc="/IMGServices/cosmetic_porcelain_teeth/ct-scan-compressed-section6-1.jpg.webp"
    defaultServiceSlug="Implant Toàn Hàm Giải Pháp Toàn Diện Cho Người Mất Răng"
    highlights={[
      { titleKey: 'svc_full_implant_h1_title', descKey: 'svc_full_implant_h1_desc' },
      { titleKey: 'svc_full_implant_h2_title', descKey: 'svc_full_implant_h2_desc' },
      { titleKey: 'svc_full_implant_h3_title', descKey: 'svc_full_implant_h3_desc' },
    ]}
  />
);

export default FullMouthDentalImplants;
