import { motionDefaults } from '../../collection/motion';

export const defaults = {
  heading: 'تفاصيل الإطلالة',
  intro: 'اختاري قطعة من الصورة لاستكشاف تفاصيلها.',
  layout: 'pins',
  image: 'https://cdn.files.salla.network/other/720424048/71220a57-3313-4a18-b3c8-c602ee81a277-thumbnail.webp',
  alt: 'فستان مزهر مع حقيبة كتف',
  initial: 1,
  items: [
    {
      title: 'الفستان',
      note: 'طبعة زهرية بأكمام طويلة.',
      x: 50,
      y: 46,
    },
    {
      title: 'حقيبة الكتف',
      note: 'حقيبة فاتحة تبرز ألوان الطبعة.',
      x: 71,
      y: 83,
    },
  ],
  surface: '#f7f5f1',
  ink: '#20201e',
  ...motionDefaults,
};

export const translations: Record<string, string> = {
  'تفاصيل الإطلالة': 'Inside the look',
  'اختاري قطعة من الصورة لاستكشاف تفاصيلها.':
    'Choose a garment to explore the styling notes.',
  'فستان مزهر مع حقيبة كتف': 'A floral dress with a shoulder bag',
  'الفستان': 'The dress',
  'طبعة زهرية بأكمام طويلة.': 'A long-sleeved silhouette in a floral print.',
  'حقيبة الكتف': 'The shoulder bag',
  'حقيبة فاتحة تبرز ألوان الطبعة.':
    'A pale shoulder bag picks up the lighter tones of the print.',
};
