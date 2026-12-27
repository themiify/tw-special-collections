import { motionDefaults } from '../../collection/motion';

export const defaults = {
  heading: 'المعطف اليومي',
  intro: 'تفاصيل القصّة من الياقة حتى الحافة.',
  caption: 'تفاصيل القصّة',
  layout: 'portrait',
  image: 'https://cdn.files.salla.network/other/720424048/8cd45459-5f33-4657-bda8-71100416f13c-thumbnail.webp',
  mobile: '',
  alt: 'معطف بني بتصميم مستقيم',
  focus: 'center',
  show_product: true,
  link: '',
  cta: 'اكتشفي المجموعة',
  surface: '#f7f5f1',
  ink: '#20201e',
  ...motionDefaults,
};

export const translations: Record<string, string> = {
  'المعطف اليومي': 'The everyday coat',
  'تفاصيل القصّة من الياقة حتى الحافة.':
    'A closer look at the cut, from collar to hem.',
  'تفاصيل القصّة': 'Silhouette study',
  'معطف بني بتصميم مستقيم': 'A straight-cut brown coat',
  'اكتشفي المجموعة': 'Explore the collection',
};
