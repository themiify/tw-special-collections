import { motionDefaults } from '../../collection/motion';

export const defaults = {
  heading: 'دفتر الحركة',
  intro: 'لقطات من الإطلالة، وتفاصيل تستحق التوقف.',
  layout: 'featured',
  muted: true,
  products: true,
  desktop: 2,
  gap: 16,
  arrows: true,
  pagination: true,
  items: [
    {
      title: 'الإطلالة أثناء الحركة',
      note: 'شاهدي الفيلم القصير.',
      poster:
        'https://skytheme-demo.myshopify.com/cdn/shop/files/preview_images/e932152ebad14476a49d44387417b987.thumbnail.0000000000_1100x.jpg?v=1790236176',
      clip: 'https://skytheme-demo.myshopify.com/cdn/shop/videos/c/vp/e932152ebad14476a49d44387417b987/e932152ebad14476a49d44387417b987.HD-1080p-4.8Mbps-95403904.mp4?v=0',
    },
    {
      title: 'في ضوء النهار',
      note: 'لقطة ثابتة في الضوء الطبيعي.',
      poster: 'https://cdn.files.salla.network/other/720424048/06df141e-4b1f-4404-b67d-55030a6b6072-thumbnail.webp',
    },
    {
      title: 'بين الخطوات',
      note: 'لقطة قريبة من الحافة والحذاء.',
      poster: 'https://cdn.files.salla.network/other/720424048/a4988ba7-0985-4bd2-bffd-54332227707d-thumbnail.webp',
    },
  ],
  surface: '#f7f5f1',
  ink: '#20201e',
  ...motionDefaults,
};

export const translations: Record<string, string> = {
  'دفتر الحركة': 'Motion studies',
  'لقطات من الإطلالة، وتفاصيل تستحق التوقف.':
    'A moving portrait and stills from the wardrobe.',
  'الإطلالة أثناء الحركة': 'The moving silhouette',
  'شاهدي الفيلم القصير.': 'Watch the short fashion film.',
  'في ضوء النهار': 'In daylight',
  'لقطة ثابتة في الضوء الطبيعي.': 'A still in natural light.',
  'بين الخطوات': 'Between steps',
  'لقطة قريبة من الحافة والحذاء.': 'A closer view of hems and footwear.',
};
