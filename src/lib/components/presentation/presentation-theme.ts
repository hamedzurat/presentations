import type { PatternType } from '#lib/components/ui/background-pattern/index.js';
import type { Color } from '#lib/utils.ts';

export type PresentationTheme = {
  pattern: PatternType;
};

export type PresentationThemeState = {
  defaults: PresentationTheme;
  active: PresentationTheme;
  headerColor: Color;
  footerColor: Color;
  rangeColor: Color;
  footerBadgeColor: Color;
  footerButtonColor: Color;
  folderName: string;
  slideName: string;
};

export const presentationThemeKey = 'presentation-theme';
