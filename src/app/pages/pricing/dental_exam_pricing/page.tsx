'use client';

import PricingPageLayout, { PricingSection } from '@/component/pricing/PricingPageLayout';

const DentalExamPricing: React.FC = () => {
  const sections: PricingSection[] = [
    {
      id: 'general-exam',
      descKey: 'des_dental_exam1',
      headers: ['type_of_service', 'price_of_service'],
      rows: [
        {
          id: 'exam',
          cells: [{ key: 'dental_exam' }, { key: 'free', isPrice: true }],
        },
      ],
    },
    {
      id: 'deep-exam',
      titleKey: 'dental_exam_deep',
      descKey: 'des_imaging',
      headers: ['type_of_service', 'price_of_service'],
      rows: [
        {
          id: 'deep',
          cells: [{ key: 'dental_exam_deep' }, { key: 'dental_exam_deep_price', isPrice: true }],
        },
      ],
    },
    {
      id: 'imaging',
      titleKey: 'Scan 3D CT',
      headers: ['type_of_service', 'price_of_service'],
      rows: [
        { id: 'ct3d', cells: [{ key: 'ct_3d' }, { key: 'ct_3d_price', isPrice: true }] },
        { id: 'periapical', cells: [{ key: 'periapical' }, { key: 'periapical_price', isPrice: true }] },
        { id: 'pano', cells: [{ key: 'pano_ceph' }, { key: 'pano_ceph_price', isPrice: true }] },
      ],
    },
  ];

  return (
    <PricingPageLayout
      titleKey="dental_exam_pricing"
      sections={sections}
    />
  );
};

export default DentalExamPricing;
