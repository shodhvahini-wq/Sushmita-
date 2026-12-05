export type Category =
  | 'all'
  | 'architecture'
  | 'children'
  | 'culture-tradition'
  | 'documentary'
  | 'landscape'
  | 'mariyamman-festival'
  | 'people'
  | 'toda';

export interface ExifData {
  camera: string;
  lens: string;
  focalLength: string;
  aperture: string;
  shutterSpeed: string;
  iso: string;
  location: string;
  year: string;
}

export interface Photo {
  id: string;
  title: string;
  category: Category;
  aspectRatio: 'tall' | 'wide' | 'square' | 'panoramic';
  url: string;
  thumbnailUrl: string;
  caption: string;
  story?: string;
  exif: ExifData;
  featured?: boolean;
}

export interface DocumentaryVideo {
  id: string;
  youtubeId: string;
  title: string;
  watchUrl: string;
  description?: string[];
}

export interface InquiryFormData {
  name: string;
  email: string;
  projectType: string;
  budgetRange: string;
  timeline: string;
  message: string;
}
