import { motionDefaults } from '../../collection/motion';

export const defaults = {
  heading: 'خزانة لكل مناسبة',
  intro: 'ابدئي بالمناسبة واكتشفي القطع المختارة لها.',
  layout: 'index',
  initial: 1,
  limit: 4,
  items: [
    {
      title: 'يوم العمل',
      note: 'إطلالة العمل من أحدث القطع في المتجر.',
      product_source: 'latest',
      image: 'https://cdn.files.salla.network/other/720424048/1a315344-e48b-48ba-8a2c-c6aee3c132d2-thumbnail.webp',
      alt: 'معطف بلون محايد',
    },
    {
      title: 'نهاية الأسبوع',
      note: 'ابدئي تنسيق عطلة الأسبوع من قطع العروض.',
      product_source: 'offers',
      image: 'https://cdn.files.salla.network/other/720424048/06df141e-4b1f-4404-b67d-55030a6b6072-thumbnail.webp',
      alt: 'إطلالة نهارية بقميص أبيض',
    },
  ],
  surface: '#f7f5f1',
  ink: '#20201e',
  ...motionDefaults,
};

export const translations: Record<string, string> = {
  'خزانة لكل مناسبة': 'Dress for the occasion',
  'ابدئي بالمناسبة واكتشفي القطع المختارة لها.':
    'Start with an occasion and explore its edit.',
  'اكتشفي المجموعة': 'Explore the collection',
  'يوم العمل': 'Working hours',
  'إطلالة العمل من أحدث القطع في المتجر.':
    'Build a workday wardrobe from the latest arrivals.',
  'معطف بلون محايد': 'A neutral tailored coat',
  'نهاية الأسبوع': 'Weekend plans',
  'ابدئي تنسيق عطلة الأسبوع من قطع العروض.':
    'Start a weekend outfit with pieces currently on offer.',
  'إطلالة نهارية بقميص أبيض': 'A white tee in daylight',
};
