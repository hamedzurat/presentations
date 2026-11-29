<script module lang="ts">
  import type { PresentationTheme } from '#lib/components/presentation/presentation-theme.js';

  export const slideTheme: Partial<PresentationTheme> = { pattern: 'grid' };
</script>

<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
</script>

<div
  class="grid h-full min-h-0 auto-rows-[minmax(max-content,1fr)] grid-cols-1 gap-4 overflow-y-auto p-1 xl:grid-cols-2"
>
  <Card.Root color="white" class="min-w-0 p-4">
    <Card.Header class="p-0 pb-3">
      <Card.Title class="text-[22pt] leading-tight">1.0 Project Management &amp; Governance</Card.Title>
    </Card.Header>
    <Card.Content class="space-y-4 p-0">
      <section class="space-y-2">
        <h3 class="text-[19pt] leading-tight font-bold">1.1 Initiation &amp; Scope Alignment</h3>
        <ul class="space-y-2 text-[18pt] leading-tight">
          <li>1.1.1 Objectives, constraints, and risk register</li>
          <li>1.1.2 Scope boundary sign-off with Examiners’ Association</li>
          <li>1.1.3 Evaluation protocol agreement with Academic Reviewer</li>
        </ul>
      </section>
      <section class="space-y-2">
        <h3 class="text-[19pt] leading-tight font-bold">1.2 Cycle Reviews &amp; Tranche Governance</h3>
        <ul class="space-y-2 text-[18pt] leading-tight">
          <li>1.2.1 Cycle 1 &amp; 2 independent review coordination</li>
          <li>1.2.2 Re-estimation workshops and Go/Pivot/Stop gate approvals</li>
        </ul>
      </section>
    </Card.Content>
  </Card.Root>
  <Card.Root color="cyan" class="min-w-0 p-4">
    <Card.Header class="p-0 pb-3">
      <Card.Title class="text-[22pt] leading-tight">2.0 Requirements &amp; System Design</Card.Title>
    </Card.Header>
    <Card.Content class="space-y-4 p-0">
      <ul class="space-y-3 text-[18pt] leading-tight">
        <li>2.0.1 Requirements Specification Document</li>
        <li>2.0.2 System Architecture Design</li>
        <li>2.0.3 Database &amp; Data Model Design</li>
        <li>2.0.4 UI/UX Wireframes &amp; Prototypes</li>
        <li>2.0.5 Security Architecture Design</li>
      </ul>
    </Card.Content>
  </Card.Root>
</div>
