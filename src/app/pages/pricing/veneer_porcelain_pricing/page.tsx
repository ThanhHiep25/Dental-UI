'use client';

import PricingPageLayout, { PricingSection } from '@/component/pricing/PricingPageLayout';

const VeneerPorcelainPricing: React.FC = () => {
  const headers = ['type_of_service', 'price_of_service', 'warranty', 'strength'];

  const sections: PricingSection[] = [
    {
      id: 'porcelain-crowns',
      titleKey: 'veneer_group1',
      headers,
      rows: [
        {
          id: 'bio-dt-1',
          cells: [
            { key: 'veneer_bio_dt_1' },
            { key: 'veneer_bio_dt_1_price', isPrice: true },
            { key: 'veneer_bio_dt_1_warranty' },
            { key: 'veneer_bio_dt_1_strength' },
          ],
        },
        {
          id: 'fuzir-ii',
          cells: [
            { key: 'veneer_fuzir_ii' },
            { key: 'veneer_fuzir_ii_price', isPrice: true },
            { key: 'veneer_fuzir_ii_warranty' },
            { key: 'veneer_fuzir_ii_strength' },
          ],
        },
        {
          id: 'fuzir-i',
          cells: [
            { key: 'veneer_fuzir_i' },
            { key: 'veneer_fuzir_i_price', isPrice: true },
            { key: 'veneer_fuzir_i_warranty' },
            { key: 'veneer_fuzir_i_strength' },
          ],
        },
      ],
    },
    {
      id: 'veneer-standard',
      titleKey: 'veneers_title_standard',
      headers,
      rows: [
        {
          id: 'std-v1',
          cells: [
            { key: 'veneer_standard_v1' },
            { key: 'veneer_standard_v1_price', isPrice: true },
            { key: 'veneer_standard_v1_warranty' },
            { key: 'veneer_standard_v1_strength' },
          ],
        },
        {
          id: 'std-v2',
          cells: [
            { key: 'veneer_standard_v2' },
            { key: 'veneer_standard_v2_price', isPrice: true },
            { key: 'veneer_standard_v2_warranty' },
            { key: 'veneer_standard_v2_strength' },
          ],
        },
      ],
    },
    {
      id: 'veneer-premium',
      titleKey: 'veneers_title_premium',
      headers,
      rows: [
        {
          id: 'mizuguchi',
          cells: [
            { key: 'veneer_mizuguchi' },
            { key: 'veneer_mizuguchi_price', isPrice: true },
            { key: 'veneer_mizuguchi_warranty' },
            { key: 'veneer_mizuguchi_strength' },
          ],
        },
        {
          id: 'mizuguchi-plus',
          cells: [
            { key: 'veneer_mizuguchi_plus' },
            { key: 'veneer_mizuguchi_plus_price', isPrice: true },
            { key: 'veneer_mizuguchi_plus_warranty' },
            { key: 'veneer_mizuguchi_plus_strength' },
          ],
        },
      ],
    },
  ];

  return (
    <PricingPageLayout
      titleKey="title_veneer_porcelain"
      introKey="veneer_intro"
      imageSrc="/IMGPrice/veneer.jpg"
      sections={sections}
      defaultServiceSlug="Dán sứ Veneer"
    />
  );
};

export default VeneerPorcelainPricing;
