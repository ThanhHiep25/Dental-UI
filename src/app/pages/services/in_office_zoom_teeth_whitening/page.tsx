'use client';

import ServiceSimpleLayout from '@/component/services/ServiceSimpleLayout';

const InOfficeZoomTeethWhitening: React.FC = () => (
  <ServiceSimpleLayout
    badgeKey="in_office_zoom_teeth_whitening"
    titleKey="svc_zoom_title"
    descKey="svc_zoom_desc"
    imageSrc="/IMGServices/porcelain_veneer/whitening-choosing-compressed.jpg"
    defaultServiceSlug="Tẩy trắng răng"
    highlights={[
      { titleKey: 'svc_zoom_h1_title', descKey: 'svc_zoom_h1_desc' },
      { titleKey: 'svc_zoom_h2_title', descKey: 'svc_zoom_h2_desc' },
      { titleKey: 'svc_zoom_h3_title', descKey: 'svc_zoom_h3_desc' },
    ]}
  />
);

export default InOfficeZoomTeethWhitening;
