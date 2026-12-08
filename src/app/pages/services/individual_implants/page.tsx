'use client';

import ServiceSimpleLayout from '@/component/services/ServiceSimpleLayout';

const IndividualImplants: React.FC = () => (
  <ServiceSimpleLayout
    badgeKey="individual_implants"
    titleKey="svc_ind_implant_title"
    descKey="svc_ind_implant_desc"
    imageSrc="/IMGServices/cosmetic_porcelain_teeth/img-dental-section1.jpg.webp"
    defaultServiceSlug="Implant Đơn lẻ. Giải Pháp Toàn Diện Cho Người Mất Răng"
    highlights={[
      { titleKey: 'svc_ind_implant_h1_title', descKey: 'svc_ind_implant_h1_desc' },
      { titleKey: 'svc_ind_implant_h2_title', descKey: 'svc_ind_implant_h2_desc' },
      { titleKey: 'svc_ind_implant_h3_title', descKey: 'svc_ind_implant_h3_desc' },
    ]}
  />
);

export default IndividualImplants;
