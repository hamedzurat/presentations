<script module lang="ts">
  import type { PresentationTheme } from '#lib/components/presentation/presentation-theme.js';

  export const slideTheme: Partial<PresentationTheme> = {
    pattern: 'grid',
  };
</script>

<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
</script>

<div
  class="grid h-full min-h-0 grid-cols-1 gap-4 overflow-y-auto pr-1 pb-1 text-[18pt] sm:grid-cols-12 sm:grid-rows-6 sm:overflow-visible sm:p-0"
>
  <Card.Root color="white" class="h-full min-h-0 justify-center p-4 sm:col-span-4 sm:row-span-2 sm:p-5">
    <Card.Header class="pb-0">
      <Card.Title class="text-[1.125em] sm:text-[1.25em]">1. Project Background &amp; People</Card.Title>
    </Card.Header>
    <Card.Content>
      <p class="text-[1em]">Context, stakeholders, and users</p>
    </Card.Content>
  </Card.Root>

  <Card.Root color="cyan" class="h-full min-h-0 justify-center p-4 sm:col-span-4 sm:row-span-2 sm:p-5">
    <Card.Header class="pb-0">
      <Card.Title class="text-[1.125em] sm:text-[1.25em]">2. Project Boundaries &amp; Vision</Card.Title>
    </Card.Header>
    <Card.Content>
      <p class="text-[1em]">Assumptions, dependencies, constraints, and vision</p>
    </Card.Content>
  </Card.Root>

  <Card.Root color="yellow" class="h-full min-h-0 justify-center p-4 sm:col-span-4 sm:row-span-2 sm:p-5">
    <Card.Header class="pb-0">
      <Card.Title class="text-[1.125em] sm:text-[1.25em]">3. Scope Definition</Card.Title>
    </Card.Header>
    <Card.Content>
      <p class="text-[1em]">In-scope features and exclusions</p>
    </Card.Content>
  </Card.Root>

  <Card.Root color="green" class="h-full min-h-0 justify-center p-4 sm:col-span-6 sm:row-span-2 sm:p-5">
    <Card.Header class="pb-0">
      <Card.Title class="text-[1.125em] sm:text-[1.25em]">4. Methodology Evaluation</Card.Title>
    </Card.Header>
    <Card.Content>
      <p class="text-[1em]">Selection criteria, model comparison, and Spiral choice</p>
    </Card.Content>
  </Card.Root>

  <Card.Root color="blue" class="h-full min-h-0 justify-center p-4 sm:col-span-6 sm:row-span-2 sm:p-5">
    <Card.Header class="pb-0">
      <Card.Title class="text-[1.125em] sm:text-[1.25em]">5. Work Breakdown Structure (WBS)</Card.Title>
    </Card.Header>
    <Card.Content>
      <p class="text-[1em]">Level 3 deliverables and project work</p>
    </Card.Content>
  </Card.Root>

  <Card.Root color="red" class="h-full min-h-0 justify-center p-4 sm:col-span-7 sm:row-span-2 sm:p-5">
    <Card.Header class="pb-0">
      <Card.Title class="text-[1.125em] sm:text-[1.25em]">6. Risk Management</Card.Title>
    </Card.Header>
    <Card.Content>
      <p class="text-[1em]">12 risks and probability-impact matrix</p>
    </Card.Content>
  </Card.Root>

  <Card.Root color="magenta" class="h-full min-h-0 justify-center p-4 sm:col-span-5 sm:row-span-2 sm:p-5">
    <Card.Header class="pb-0">
      <Card.Title class="text-[1.125em] sm:text-[1.25em]">7. Conclusion &amp; Q&amp;A</Card.Title>
    </Card.Header>
    <Card.Content>
      <p class="text-[1em]">Questions and discussion</p>
    </Card.Content>
  </Card.Root>
</div>
