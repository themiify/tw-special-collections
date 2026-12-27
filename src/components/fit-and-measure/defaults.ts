import { motionDefaults } from '../../collection/motion';

export const defaults = {
  heading: 'دليل قياسات القميص',
  intro: 'افردي قميصًا مناسبًا وقارني قياساته بالجدول.',
  layout: 'table',
  unit: 'cm',
  convert: true,
  initial: 1,
  across: 'عرض الصدر',
  length: 'طول القميص',
  image: '',
  alt: 'طريقة قياس القميص',
  items: [
    { size: 'S', width: 50, height: 68 },
    { size: 'M', width: 53, height: 70 },
    { size: 'L', width: 56, height: 72 },
  ],
  link: '',
  cta: 'اكتشفي المجموعة',
  surface: '#f7f5f1',
  ink: '#20201e',
  ...motionDefaults,
};

export const translations: Record<string, string> = {
  'دليل قياسات القميص': 'The shirt measurement guide',
  'افردي قميصًا مناسبًا وقارني قياساته بالجدول.':
    'Lay a well-fitting shirt flat and compare its measurements.',
  'عرض الصدر': 'Chest width',
  'طول القميص': 'Body length',
  'طريقة قياس القميص': 'How to measure a shirt',
  'اكتشفي المجموعة': 'Explore the collection',
};
