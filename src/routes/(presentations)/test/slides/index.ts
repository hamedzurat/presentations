import Slide01 from './01-bento.svelte';
import Slide02, { slideTheme as theme02 } from './02-components.svelte';
import Slide03, { slideTheme as theme03 } from './03-card-color.svelte';
import Slide04, { slideTheme as theme04 } from './04-end.svelte';

export const slides = [
  { id: 'bento-layout', name: 'Bento Layout', component: Slide01 },
  { id: 'ui-components', name: 'UI Components', component: Slide02, theme: theme02 },
  { id: 'card-color', name: 'Card Color', component: Slide03, theme: theme03 },
  { id: 'end', name: 'END', component: Slide04, theme: theme04 },
] as const;
