<script module lang="ts">
  import type { PresentationTheme } from '#lib/components/presentation/presentation-theme.js';

  export const slideTheme: Partial<PresentationTheme> = { pattern: 'bricks' };
</script>

<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
</script>

<div
  class="grid h-full min-h-0 auto-rows-[minmax(max-content,1fr)] grid-cols-1 gap-4 overflow-y-auto p-1 lg:grid-cols-[0.85fr_1.15fr]"
>
  <Card.Root color="cyan" class="min-w-0 p-4">
    <Card.Header class="p-0 pb-3">
      <Card.Title class="text-[22pt] leading-tight">
        5.0 Machine Learning Pipeline &amp; Feasibility Research
      </Card.Title>
    </Card.Header>
    <Card.Content class="space-y-4 p-0">
      <section class="space-y-2">
        <h3 class="text-[19pt] leading-tight font-bold">5.1 Mark-Grid Digit Recognition</h3>
        <ul class="space-y-2 text-[18pt] leading-tight">
          <li>5.1.1 Image preprocessing (deskew, ink/stain/strikethrough handling)</li>
          <li>5.1.2 Model training, tuning, and validation against ground truth</li>
        </ul>
      </section>
      <section class="space-y-2">
        <h3 class="text-[19pt] leading-tight font-bold">5.2 Advanced Detection &amp; Research</h3>
        <ul class="space-y-2 text-[18pt] leading-tight">
          <li>5.2.1 Inside-script unmarked-question detection pipeline</li>
          <li>5.2.2 Written-answer AI feasibility investigation &amp; recommendation report</li>
        </ul>
      </section>
    </Card.Content>
  </Card.Root>
  <Card.Root color="white" class="min-w-0 p-4">
    <Card.Header class="p-0 pb-3">
      <Card.Title class="text-[22pt] leading-tight">6.0 Core Software &amp; Audit Trail Development</Card.Title>
    </Card.Header>
    <Card.Content class="space-y-4 p-0">
      <section class="space-y-2">
        <h3 class="text-[19pt] leading-tight font-bold">6.1 Backend &amp; Data Layer</h3>
        <ul class="space-y-2 text-[18pt] leading-tight">
          <li>6.1.1 Batch, physical custody, and damage-incident management services</li>
          <li>6.1.2 Addition-check engine, discrepancy generator, and offline DB connectors</li>
          <li>6.1.3 Immutable 3-year legal audit trail and model-version register</li>
        </ul>
      </section>
      <section class="space-y-2">
        <h3 class="text-[19pt] leading-tight font-bold">6.2 Frontend &amp; Integration</h3>
        <ul class="space-y-2 text-[18pt] leading-tight">
          <li>6.2.1 Annotation entry and adjudication UI</li>
          <li>6.2.2 Clerk discrepancy review/override screen and 30-second script lookup UI</li>
          <li>6.2.3 Vendor scanner C-library integration</li>
        </ul>
      </section>
    </Card.Content>
  </Card.Root>
</div>
