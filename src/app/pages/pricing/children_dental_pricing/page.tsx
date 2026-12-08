'use client';

import PricingPageLayout, { PricingSection } from '@/component/pricing/PricingPageLayout';

const ChildrenDentalPricing: React.FC = () => {
  const sections: PricingSection[] = [
    {
      id: 'children-dental',
      headers: ['type_of_service', 'price_of_service'],
      rows: [
        { id: 'exam', cells: [{ key: 'children_item_exam' }, { key: 'children_item_exam_price', isPrice: true }] },
        { id: 'ext-no-anest', cells: [{ key: 'children_item_extraction_no_anesthesia' }, { key: 'children_item_extraction_no_anesthesia_price', isPrice: true }] },
        { id: 'fluoride-1-5', cells: [{ key: 'children_item_fluoride_1_5' }, { key: 'children_item_fluoride_1_5_price', isPrice: true }] },
        { id: 'fluoride-5-10', cells: [{ key: 'children_item_fluoride_5_10' }, { key: 'children_item_fluoride_5_10_price', isPrice: true }] },
        { id: 'fluoride-full', cells: [{ key: 'children_item_fluoride_full' }, { key: 'children_item_fluoride_full_price', isPrice: true }] },
        { id: 'pedo-simple', cells: [{ key: 'children_item_pedo_filling_simple' }, { key: 'children_item_pedo_filling_simple_price', isPrice: true }] },
        { id: 'pedo-ii', cells: [{ key: 'children_item_pedo_filling_ii' }, { key: 'children_item_pedo_filling_ii_price', isPrice: true }] },
        { id: 'ext-anest', cells: [{ key: 'children_item_extraction_with_anesthesia' }, { key: 'children_item_extraction_with_anesthesia_price', isPrice: true }] },
        { id: 'endo-1', cells: [{ key: 'children_item_pedo_endodontic_1' }, { key: 'children_item_pedo_endodontic_1_price', isPrice: true }] },
        { id: 'endo-2', cells: [{ key: 'children_item_pedo_endodontic_2' }, { key: 'children_item_pedo_endodontic_2_price', isPrice: true }] },
      ],
    },
  ];

  return (
    <PricingPageLayout
      titleKey="children_dental_title"
      introKey="children_dental_intro"
      sections={sections}
      noteKey="children_dental_note"
    />
  );
};

export default ChildrenDentalPricing;
