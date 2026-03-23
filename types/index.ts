export interface NavStyle {
  bg: string;
  border: string;
  homeColor: string;
  titleColor: string;
  mutedColor: string;
  accentColor: string;
  fontStyle?: string;
}

export interface SectionStyleConfig {
  cssVars: Record<string, string>;
  rootClassName: string;
  moduleClass?: string;
  nav: NavStyle;
}

export interface BookSection {
  id: string;
  slug: string;
  sectionNumber: number;
  title: string;
  subtitle: string;
  tagline: string;
  emoji: string;
  color: string;
  styleConfig: SectionStyleConfig;
}

export interface DesignStyleCard {
  id: string;
  name: string;
  era: string;
  tagline: string;
  keyTraits: string[];
  cssVars: Record<string, string>;
  moduleClass?: string;
}

export interface BookState {
  currentSection: number;
  totalSections: number;
  isFlipping: boolean;
  flipDirection: 'forward' | 'backward';
  isTOCOpen: boolean;
}

export interface BookContextValue extends BookState {
  goToSection: (n: number) => void;
  goNext: () => void;
  goPrev: () => void;
  openTOC: () => void;
  closeTOC: () => void;
  setFlipping: (v: boolean) => void;
}
