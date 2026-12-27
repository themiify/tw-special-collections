import { motionDefaults } from '../../collection/motion';

export const defaults = {
  heading: 'دفتر الدنيم',
  intro: 'نظرة قريبة إلى النسيج والحافة وأثر الاستخدام.',
  layout: 'ledger',
  image: 'https://cdn.files.salla.network/other/720424048/a4988ba7-0985-4bd2-bffd-54332227707d-thumbnail.webp',
  alt: 'حواف الدنيم مع أحذية بيضاء',
  care: true,
  initial: 1,
  items: [
    {
      title: 'عند الحافة',
      note: 'تكشف الحافة الخام عن خيوط النسيج المتقاطعة.',
      care_note: 'راجعي تعليمات الغسل على الملصق الداخلي.',
      detail: 'https://cdn.files.salla.network/other/720424048/a4988ba7-0985-4bd2-bffd-54332227707d-thumbnail.webp',
      caption: 'تفاصيل حافة الدنيم',
    },
    {
      title: 'مع الحركة',
      note: 'تظهر طيّات القماش عند الركبة بوضوح أثناء الجلوس.',
      care_note: 'اتّبعي إرشادات التجفيف الخاصة بالقطعة.',
      detail: 'https://cdn.files.salla.network/other/720424048/65a759bb-01a6-42cd-9a5c-6de89585f277-thumbnail.webp',
      caption: 'ثنيات الدنيم أثناء الجلوس',
    },
  ],
  link: '',
  cta: 'اكتشفي المجموعة',
  surface: '#f7f5f1',
  ink: '#20201e',
  ...motionDefaults,
};

export const translations: Record<string, string> = {
  'دفتر الدنيم': 'Denim notebook',
  'نظرة قريبة إلى النسيج والحافة وأثر الاستخدام.':
    'A study of weave, hems and the marks of wear.',
  'حواف الدنيم مع أحذية بيضاء': 'Denim hems above white trainers',
  'عند الحافة': 'At the hem',
  'تكشف الحافة الخام عن خيوط النسيج المتقاطعة.':
    'An unfinished edge reveals the crossing threads of the weave.',
  'راجعي تعليمات الغسل على الملصق الداخلي.':
    'Check the inside label before washing.',
  'تفاصيل حافة الدنيم': 'The denim hem in detail',
  'مع الحركة': 'In movement',
  'تظهر طيّات القماش عند الركبة بوضوح أثناء الجلوس.':
    'Seated, the fabric folds at the knee and opens out along the leg.',
  'اتّبعي إرشادات التجفيف الخاصة بالقطعة.':
    'Follow the drying instructions for your garment.',
  'ثنيات الدنيم أثناء الجلوس': 'Denim folds in a seated silhouette',
  'اكتشفي المجموعة': 'Explore the collection',
};
