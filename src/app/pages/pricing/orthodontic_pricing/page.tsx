'use client';

import PricingPageLayout, { PricingSection } from '@/component/pricing/PricingPageLayout';

const OrthodonticPricing: React.FC = () => {
  const sections: PricingSection[] = [
    {
      id: 'orthodontics',
      headers: ['type_of_service', 'price_of_service', 'warranty'],
      rows: [
        {
          id: 'bracket-std',
          cells: [
            { key: 'orthodontic_item_bracket_standard' },
            { key: 'orthodontic_item_bracket_standard_price', isPrice: true },
            { key: 'years_3' },
          ],
        },
        {
          id: 'bracket-self',
          cells: [
            { key: 'orthodontic_item_bracket_selfligating' },
            { key: 'orthodontic_item_bracket_selfligating_price', isPrice: true },
            { key: 'years_3' },
          ],
        },
        {
          id: 'bracket-ceramic',
          cells: [
            { key: 'orthodontic_item_bracket_ceramic' },
            { key: 'orthodontic_item_bracket_ceramic_price', isPrice: true },
            { key: 'years_3' },
          ],
        },
        {
          id: 'bracket-ceramic-self',
          cells: [
            { key: 'orthodontic_item_bracket_ceramic_selfligating' },
            { key: 'orthodontic_item_bracket_ceramic_selfligating_price', isPrice: true },
            { key: 'years_3' },
          ],
        },
        {
          id: 'aux',
          cells: [
            { key: 'orthodontic_item_auxiliary_appliance' },
            { key: 'orthodontic_item_auxiliary_appliance_price', isPrice: true },
            { literal: '-' },
          ],
        },
        {
          id: 'minivis',
          cells: [
            { key: 'orthodontic_item_minivis' },
            { key: 'orthodontic_item_minivis_price', isPrice: true },
            { literal: '-' },
          ],
        },
        {
          id: 'retainer',
          cells: [
            { key: 'orthodontic_item_retainer' },
            { key: 'orthodontic_item_retainer_price', isPrice: true },
            { literal: '-' },
          ],
        },
        {
          id: 'invis-1',
          cells: [
            { key: 'orthodontic_item_invisalign_1' },
            { key: 'orthodontic_item_invisalign_1_price', isPrice: true },
            { key: 'years_3' },
          ],
        },
        {
          id: 'invis-2',
          cells: [
            { key: 'orthodontic_item_invisalign_2' },
            { key: 'orthodontic_item_invisalign_2_price', isPrice: true },
            { key: 'years_3' },
          ],
        },
        {
          id: 'invis-combo',
          cells: [
            { key: 'orthodontic_item_invisalign_combo' },
            { key: 'orthodontic_item_invisalign_combo_price', isPrice: true },
            { key: 'years_3' },
          ],
        },
      ],
    },
  ];

  return (
    <PricingPageLayout
      titleKey="orthodontic_title"
      introKey="orthodontic_intro"
      sections={sections}
      noteKey="orthodontic_note"
      defaultServiceSlug="Chỉnh nha Invisalign"
    />
  );
};

export default OrthodonticPricing;
