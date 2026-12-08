'use client';

import PricingPageLayout, { PricingSection } from '@/component/pricing/PricingPageLayout';

const ImplantSurgeryPricing: React.FC = () => {
  const allOnHeaders = [
    'implant_col_brands',
    'implant_col_warranty',
    'implant_col_listed_price',
    'implant_col_july_2025',
  ];

  const sections: PricingSection[] = [
    {
      id: 'abutment',
      descKey: 'implant_abutment_description',
      headers: ['implant_abutment_title', 'implant_col_listed_price'],
      rows: [
        {
          id: 'consult',
          cells: [
            { key: 'implant_abutment_row_consultation' },
            { key: 'implant_abutment_row_consultation_price', isPrice: true },
          ],
        },
      ],
    },
    {
      id: 'single-implant',
      titleKey: 'implant_single_title',
      headers: [
        'implant_single_col_manufacture',
        'implant_single_col_brands',
        'implant_single_col_price',
        'implant_single_col_warranty',
      ],
      rows: [
        {
          id: 'single-1',
          cells: [
            { key: 'implant_single_row1_manufacture' },
            { key: 'implant_single_row1_brands' },
            { key: 'implant_single_row1_price', isPrice: true },
            { key: 'implant_single_row1_warranty' },
          ],
        },
        {
          id: 'single-2',
          cells: [
            { key: 'implant_single_row2_manufacture' },
            { key: 'implant_single_row2_brands' },
            { key: 'implant_single_row2_price', isPrice: true },
            { key: 'implant_single_row2_warranty' },
          ],
        },
        {
          id: 'single-3',
          cells: [
            { key: 'implant_single_row3_manufacture' },
            { key: 'implant_single_row3_brands' },
            { key: 'implant_single_row3_price', isPrice: true },
            { key: 'implant_single_row3_warranty' },
          ],
        },
        {
          id: 'single-4',
          cells: [
            { key: 'implant_single_row4_manufacture' },
            { key: 'implant_single_row4_brands' },
            { key: 'implant_single_row4_price', isPrice: true },
            { key: 'implant_single_row4_warranty' },
          ],
        },
      ],
    },
    {
      id: 'all-on-8',
      titleKey: 'implant_all_on_8_title',
      headers: allOnHeaders,
      rows: [
        {
          id: 'allon8-1',
          cells: [
            { key: 'implant_allon_row1_brands' },
            { key: 'implant_allon_row1_warranty' },
            { key: 'implant_allon_row1_price', isPrice: true },
            { key: 'implant_allon_row1_special', isPrice: true },
          ],
        },
        {
          id: 'allon8-2',
          cells: [
            { key: 'implant_allon_row2_brands' },
            { key: 'implant_allon_row2_warranty' },
            { key: 'implant_allon_row2_price', isPrice: true },
            { key: 'implant_allon_row2_special', isPrice: true },
          ],
        },
        {
          id: 'allon8-3',
          cells: [
            { key: 'implant_allon_row3_brands' },
            { key: 'implant_allon_row3_warranty' },
            { key: 'implant_allon_row3_price', isPrice: true },
            { key: 'implant_allon_row3_special', isPrice: true },
          ],
        },
      ],
    },
    {
      id: 'all-on-6',
      titleKey: 'implant_all_on_6_title',
      headers: allOnHeaders,
      rows: [
        {
          id: 'allon6-1',
          cells: [
            { key: 'implant_allon6_row1_brands' },
            { key: 'implant_allon6_row1_warranty' },
            { key: 'implant_allon6_row1_price', isPrice: true },
            { key: 'implant_allon6_row1_special', isPrice: true },
          ],
        },
        {
          id: 'allon6-2',
          cells: [
            { key: 'implant_allon6_row2_brands' },
            { key: 'implant_allon6_row2_warranty' },
            { key: 'implant_allon6_row2_price', isPrice: true },
            { key: 'implant_allon6_row2_special', isPrice: true },
          ],
        },
        {
          id: 'allon6-3',
          cells: [
            { key: 'implant_allon6_row3_brands' },
            { key: 'implant_allon6_row3_warranty' },
            { key: 'implant_allon6_row3_price', isPrice: true },
            { key: 'implant_allon6_row3_special', isPrice: true },
          ],
        },
      ],
    },
    {
      id: 'all-on-4',
      titleKey: 'implant_all_on_4_title',
      headers: allOnHeaders,
      rows: [
        {
          id: 'allon4-1',
          cells: [
            { key: 'implant_allon4_row1_brands' },
            { key: 'implant_allon4_row1_warranty' },
            { key: 'implant_allon4_row1_price', isPrice: true },
            { key: 'implant_allon4_row1_special', isPrice: true },
          ],
        },
        {
          id: 'allon4-2',
          cells: [
            { key: 'implant_allon4_row2_brands' },
            { key: 'implant_allon4_row2_warranty' },
            { key: 'implant_allon4_row2_price', isPrice: true },
            { key: 'implant_allon4_row2_special', isPrice: true },
          ],
        },
        {
          id: 'allon4-3',
          cells: [
            { key: 'implant_allon4_row3_brands' },
            { key: 'implant_allon4_row3_warranty' },
            { key: 'implant_allon4_row3_price', isPrice: true },
            { key: 'implant_allon4_row3_special', isPrice: true },
          ],
        },
      ],
    },
    {
      id: 'additional',
      titleKey: 'implant_additional_title',
      headers: ['implant_additional_col_service', 'implant_additional_col_price'],
      rows: [
        { id: 'add-1', cells: [{ key: 'implant_additional_row1_service' }, { key: 'implant_additional_row1_price', isPrice: true }] },
        { id: 'add-2', cells: [{ key: 'implant_additional_row2_service' }, { key: 'implant_additional_row2_price', isPrice: true }] },
        { id: 'add-3', cells: [{ key: 'implant_additional_row3_service' }, { key: 'implant_additional_row3_price', isPrice: true }] },
        { id: 'add-4', cells: [{ key: 'implant_additional_row4_service' }, { key: 'implant_additional_row4_price', isPrice: true }] },
      ],
    },
  ];

  return (
    <PricingPageLayout
      titleKey="implant_title"
      sections={sections}
      defaultServiceSlug="Implant đơn lẻ"
    />
  );
};

export default ImplantSurgeryPricing;
