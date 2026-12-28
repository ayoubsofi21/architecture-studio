import type photos from './photos.json';

export type Lang = 'fr' | 'ar' | 'en';
export type Localized = Record<Lang, string>;
/** Name of a file in photos-src/ (without extension). */
export type PhotoId = keyof typeof photos;

export type Category = 'house' | 'apartment' | 'office' | 'riad';

export interface Project {
  slug: string;
  title: Localized;
  category: Category;
  district: Localized;
  /** Indicative surface of the concept, in m². */
  surface: number;
  scope: Localized;
  summary: Localized;
  description: Localized[];
  cover: PhotoId;
  gallery: PhotoId[];
}
