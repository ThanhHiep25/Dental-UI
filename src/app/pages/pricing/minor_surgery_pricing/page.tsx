'use client';

import PricingPageLayout, { PricingSection } from '@/component/pricing/PricingPageLayout';

const MinorSurgeryPricing: React.FC = () => {
  const sections: PricingSection[] = [
    {
      id: 'minor-surgery',
      headers: ['type_of_service', 'price_of_service'],
      rows: [
        {
          id: 'extraction-multi',
          cells: [
            { key: 'minor_surgery_item_extraction_multi_root' },
            { key: 'minor_surgery_item_extraction_multi_root_price', isPrice: true },
          ],
        },
        {
          id: 'wisdom-simple',
          cells: [
            { key: 'minor_surgery_item_wisdom_simple' },
            { key: 'minor_surgery_item_wisdom_simple_price', isPrice: true },
          ],
        },
        {
          id: 'wisdom-impacted',
          cells: [
            { key: 'minor_surgery_item_wisdom_impacted' },
            { key: 'minor_surgery_item_wisdom_impacted_price', isPrice: true },
          ],
        },
        {
          id: 'apicectomy',
          cells: [
            { key: 'minor_surgery_item_apicectomy' },
            { key: 'minor_surgery_item_apicectomy_price', isPrice: true },
          ],
        },
        {
          id: 'frenectomy',
          cells: [
            { key: 'minor_surgery_item_frenectomy' },
            { key: 'minor_surgery_item_frenectomy_price', isPrice: true },
          ],
        },
        {
          id: 'alveoloplasty',
          cells: [
            { key: 'minor_surgery_item_alveoloplasty' },
            { key: 'minor_surgery_item_alveoloplasty_price', isPrice: true },
          ],
        },
        {
          id: 'cyst-enucleation',
          cells: [
            { key: 'minor_surgery_item_cyst_enucleation' },
            { key: 'minor_surgery_item_cyst_enucleation_price', isPrice: true },
          ],
        },
      ],
    },
  ];

  return (
    <PricingPageLayout
      titleKey="minor_surgery_title"
      introKey="minor_surgery_intro"
      sections={sections}
      noteKey="minor_surgery_note"
    />
  );
};

export default MinorSurgeryPricing;
