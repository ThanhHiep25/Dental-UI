'use client';

import PricingPageLayout, { PricingSection } from '@/component/pricing/PricingPageLayout';

const FixedRemovablePricing: React.FC = () => {
  const threeColHeaders = ['type_of_service', 'price_of_service', 'warranty'];

  const sections: PricingSection[] = [
    {
      id: 'consultation',
      headers: ['type_of_service', 'price_of_service'],
      rows: [
        { id: 'exam', cells: [{ key: 'dental_exam' }, { key: 'free', isPrice: true }] },
      ],
    },
    {
      id: 'fixed',
      titleKey: 'prosthetics_fixed_title',
      headers: threeColHeaders,
      rows: [
        {
          id: 'fixed-1',
          cells: [
            { key: 'prosthetics_fixed_row1_service' },
            { key: 'prosthetics_fixed_row1_price', isPrice: true },
            { key: 'prosthetics_fixed_row1_warranty' },
          ],
        },
        {
          id: 'fixed-2',
          cells: [
            { key: 'prosthetics_fixed_row2_service' },
            { key: 'prosthetics_fixed_row2_price', isPrice: true },
            { key: 'prosthetics_fixed_row2_warranty' },
          ],
        },
      ],
    },
    {
      id: 'framework',
      titleKey: 'prosthetics_framework_title',
      headers: threeColHeaders,
      rows: [
        {
          id: 'fw-1',
          cells: [
            { key: 'prosthetics_framework_row1_service' },
            { key: 'prosthetics_framework_row1_price', isPrice: true },
            { key: 'prosthetics_framework_row1_warranty' },
          ],
        },
        {
          id: 'fw-2',
          cells: [
            { key: 'prosthetics_framework_row2_service' },
            { key: 'prosthetics_framework_row2_price', isPrice: true },
            { key: 'prosthetics_framework_row2_warranty' },
          ],
        },
      ],
    },
    {
      id: 'partial',
      titleKey: 'prosthetics_partial_title',
      headers: threeColHeaders,
      rows: [
        {
          id: 'part-1',
          cells: [
            { key: 'prosthetics_partial_row1_service' },
            { key: 'prosthetics_partial_row1_price', isPrice: true },
            { key: 'prosthetics_partial_row1_warranty' },
          ],
        },
        {
          id: 'part-2',
          cells: [
            { key: 'prosthetics_partial_row2_service' },
            { key: 'prosthetics_partial_row2_price', isPrice: true },
            { key: 'prosthetics_partial_row2_warranty' },
          ],
        },
        {
          id: 'part-3',
          cells: [
            { key: 'prosthetics_partial_row3_service' },
            { key: 'prosthetics_partial_row3_price', isPrice: true },
            { key: 'prosthetics_partial_row3_warranty' },
          ],
        },
      ],
    },
    {
      id: 'full',
      titleKey: 'prosthetics_full_title',
      headers: threeColHeaders,
      rows: [
        {
          id: 'full-1',
          cells: [
            { key: 'prosthetics_full_row1_service' },
            { key: 'prosthetics_full_row1_price', isPrice: true },
            { key: 'prosthetics_full_row1_warranty' },
          ],
        },
        {
          id: 'full-2',
          cells: [
            { key: 'prosthetics_full_row2_service' },
            { key: 'prosthetics_full_row2_price', isPrice: true },
            { key: 'prosthetics_full_row2_warranty' },
          ],
        },
        {
          id: 'full-3',
          cells: [
            { key: 'prosthetics_full_row3_service' },
            { key: 'prosthetics_full_row3_price', isPrice: true },
            { key: 'prosthetics_full_row3_warranty' },
          ],
        },
      ],
    },
  ];

  return (
    <PricingPageLayout
      titleKey="prosthetics_title"
      introKey="prosthetics_intro"
      sections={sections}
    />
  );
};

export default FixedRemovablePricing;
