'use client';

import ServiceSimpleLayout from '@/component/services/ServiceSimpleLayout';

const PeriodonticGumDiseases: React.FC = () => (
  <ServiceSimpleLayout
    badgeKey="periodontic_gum_diseases"
    titleKey="svc_perio_title"
    descKey="svc_perio_desc"
    imageSrc="/IMGServices/Periodontic-2-compresesd.jpg.webp"
    defaultServiceSlug="Điều trị nha chu"
    highlights={[
      { titleKey: 'svc_perio_h1_title', descKey: 'svc_perio_h1_desc' },
      { titleKey: 'svc_perio_h2_title', descKey: 'svc_perio_h2_desc' },
      { titleKey: 'svc_perio_h3_title', descKey: 'svc_perio_h3_desc' },
    ]}
  />
);

export default PeriodonticGumDiseases;
