import Slide01, { slideTheme as theme01 } from './01-title.svelte';
import Slide02, { slideTheme as theme02 } from './02-agenda.svelte';
import Slide03, { slideTheme as theme03 } from './03-project-background.svelte';
import Slide04, { slideTheme as theme04 } from './04-stakeholders.svelte';
import Slide05, { slideTheme as theme05 } from './05-users.svelte';
import Slide06, { slideTheme as theme06 } from './06-assumptions-dependencies.svelte';
import Slide07, { slideTheme as theme07 } from './07-constraints.svelte';
import Slide08, { slideTheme as theme08 } from './08-vision-statement.svelte';
import Slide09, { slideTheme as theme09 } from './09-scope-must-have.svelte';
import Slide10, { slideTheme as theme10 } from './10-scope-should-could.svelte';
import Slide11, { slideTheme as theme11 } from './11-out-of-scope.svelte';
import Slide12, { slideTheme as theme12 } from './12-methodology-criteria.svelte';
import Slide13, { slideTheme as theme13 } from './13-methodology-matrix.svelte';
import Slide14, { slideTheme as theme14 } from './14-methodology-selection.svelte';
import Slide15, { slideTheme as theme15 } from './15-wbs-setup.svelte';
import Slide15Continuation, { slideTheme as theme15Continuation } from './16-wbs-setup-continuation.svelte';
import Slide16, { slideTheme as theme16 } from './17-wbs-build.svelte';
import Slide17, { slideTheme as theme17 } from './18-wbs-handover.svelte';
import Slide18, { slideTheme as theme18 } from './19-risk-plan.svelte';
import Slide19, { slideTheme as theme19 } from './20-risk-plan.svelte';
import Slide20, { slideTheme as theme20 } from './21-risk-matrix.svelte';
import Slide21, { slideTheme as theme21 } from './22-end.svelte';
import Slide14Rejections, { slideTheme as theme14Rejections } from './methodology-rejections.svelte';

export const slides = [
  { id: 'title', name: 'Title', component: Slide01, theme: theme01 },
  { id: 'agenda', name: 'Agenda', component: Slide02, theme: theme02 },
  { id: 'project-background', name: 'Project Background', component: Slide03, theme: theme03 },
  { id: 'stakeholders', name: 'Stakeholders', component: Slide04, theme: theme04 },
  { id: 'users', name: 'Users', component: Slide05, theme: theme05 },
  {
    id: 'assumptions-and-dependencies',
    name: 'Assumptions & Dependencies',
    component: Slide06,
    theme: theme06,
  },
  { id: 'constraints', name: 'Constraints', component: Slide07, theme: theme07 },
  { id: 'vision-statement', name: 'Vision Statement', component: Slide08, theme: theme08 },
  { id: 'scope-must-have', name: 'Features in Scope (1/2 — Must-Have)', component: Slide09, theme: theme09 },
  { id: 'scope-should-could', name: 'Features in Scope (2/2 — Should & Could)', component: Slide10, theme: theme10 },
  { id: 'out-of-scope', name: 'Out of Scope', component: Slide11, theme: theme11 },
  { id: 'methodology-criteria', name: 'Methodology — Benchmark Criteria', component: Slide12, theme: theme12 },
  { id: 'methodology-matrix', name: 'Methodology — Comparison Matrix', component: Slide13, theme: theme13 },
  { id: 'methodology-selection', name: 'Methodology — Selection', component: Slide14, theme: theme14 },
  {
    id: 'methodology-rejections',
    name: 'Methodology — Rejections',
    component: Slide14Rejections,
    theme: theme14Rejections,
  },
  { id: 'wbs-setup', name: 'WBS (1 of 4 — Governance & Requirements)', component: Slide15, theme: theme15 },
  {
    id: 'wbs-setup-continuation',
    name: 'WBS (2 of 4 — Procurement & Data)',
    component: Slide15Continuation,
    theme: theme15Continuation,
  },
  { id: 'wbs-build', name: 'WBS (3 of 4 — ML & Build)', component: Slide16, theme: theme16 },
  { id: 'wbs-handover', name: 'WBS (4 of 4 — Testing & Handover)', component: Slide17, theme: theme17 },
  { id: 'risk-plan', name: 'Risk Plan (1/2)', component: Slide18, theme: theme18 },
  { id: 'risk-plan-continuation', name: 'Risk Plan (2/2)', component: Slide19, theme: theme19 },
  { id: 'risk-matrix', name: 'Probability–Impact Matrix', component: Slide20, theme: theme20 },
  { id: 'end', name: 'END', component: Slide21, theme: theme21 },
] as const;
