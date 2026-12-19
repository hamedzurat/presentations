import Slide01 from './01-abstract.svelte';
import Slide02 from './02-intro.svelte';
import Slide03 from './03-lit-llm-decompilation.svelte';
import Slide04 from './04-lit-datasets.svelte';
import Slide05 from './05-lit-hints.svelte';
import Slide06 from './06-lit-hypothesis-validation.svelte';
import Slide07 from './07-methodology-dataset.svelte';
import Slide08 from './08-methodology-pipeline.svelte';
import Slide09 from './09-methodology-runtime.svelte';

export const slides = [
  { id: 'abstract', name: 'Abstract', component: Slide01 },
  { id: 'intro', name: 'Intro', component: Slide02 },
  { id: 'lit-llm-decompilation', name: 'Lit Review: LLM Decompilation', component: Slide03 },
  { id: 'lit-datasets', name: 'Lit Review: Datasets', component: Slide04 },
  { id: 'lit-hints', name: 'Lit Review: Hints', component: Slide05 },
  { id: 'lit-hypothesis-validation', name: 'Lit Review: Hypothesis Validation', component: Slide06 },
  { id: 'methodology-dataset', name: 'Methodology: Dataset', component: Slide07 },
  { id: 'methodology-pipeline', name: 'Methodology: Pipeline', component: Slide08 },
  { id: 'methodology-runtime', name: 'Methodology: Runtime', component: Slide09 },
] as const;
