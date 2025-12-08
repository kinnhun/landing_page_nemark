export type BannerOverlay = {
  enabled: boolean;
  fromColor: string;
  toColor: string;
  opacity: number;
};

export type BannerCTA = {
  label: string;
  link: string;
  visible: boolean;
};

export type BannerSlide = {
  id: string; // unique identifier
  title: string;
  description: string;
  backgroundImage: string;
  titleColor?: string;
  descriptionColor?: string;
  cta?: BannerCTA;
};

export type BannerSettings = {
  slides: BannerSlide[];
  // Legacy fields kept for backward compatibility or migration, but we will mostly use 'slides'
  overlay: BannerOverlay;
  
  // These are now potentially deprecated or used as defaults/global settings if slides are empty
  title?: string;
  description?: string;
  backgroundImage?: string;
  cta?: BannerCTA; 
};
