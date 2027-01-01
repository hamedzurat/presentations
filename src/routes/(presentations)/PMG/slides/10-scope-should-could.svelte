<script module lang="ts">
  import type { PresentationTheme } from '#lib/components/presentation/presentation-theme.js';

  export const slideTheme: Partial<PresentationTheme> = {
    pattern: 'triangles',
  };
</script>

<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
</script>

<div
  class="grid h-full min-h-0 grid-cols-1 gap-4 overflow-y-auto pr-1 pb-1 text-[18pt] sm:grid-cols-12 sm:grid-rows-6 sm:overflow-visible sm:p-0"
>
  <Card.Root color="yellow" class="h-full min-h-0 justify-center p-4 text-center sm:col-span-6 sm:row-span-2">
    <Card.Header class="space-y-1 pb-0">
      <p class="font-mono text-[1em] font-bold sm:text-[1em]">Should-Have · Fallback</p>
      <Card.Title class="text-[1em] leading-snug sm:text-[1.125em]">Indexed Script Image Retrieval</Card.Title>
    </Card.Header>
    <Card.Content class="min-h-0 overflow-auto">
      <p class="text-[1em] leading-snug sm:text-[1em]">
        Find a scanned script by roll number and subject in 30 seconds, instead of up to three weeks.
      </p>
    </Card.Content>
  </Card.Root>

  <Card.Root color="cyan" class="h-full min-h-0 justify-center p-4 text-center sm:col-span-6 sm:row-span-2">
    <Card.Header class="space-y-1 pb-0">
      <p class="font-mono text-[1em] font-bold sm:text-[1em]">Should-Have</p>
      <Card.Title class="text-[1em] leading-snug sm:text-[1.125em]">Unmarked-Question Detection</Card.Title>
    </Card.Header>
    <Card.Content class="min-h-0 overflow-auto">
      <p class="text-[1em] leading-snug sm:text-[1em]">
        Scan inside answer booklets to detect questions left unmarked by examiners (Cycle 3).
      </p>
    </Card.Content>
  </Card.Root>

  <Card.Root color="white" class="h-full min-h-0 justify-center p-4 text-center sm:col-span-4 sm:row-span-2">
    <Card.Header class="space-y-1 pb-0">
      <p class="font-mono text-[1em] font-bold sm:text-[1em]">Should-Have</p>
      <Card.Title class="text-[1em] leading-snug sm:text-[1.125em]">
        Re-scrutiny Intake &amp; Decision Letter Generation
      </Card.Title>
    </Card.Header>
    <Card.Content class="min-h-0 overflow-auto">
      <p class="text-[1em] leading-snug sm:text-[1em]">
        Integrate operational trial directly with the 2028 re-scrutiny cell workflow.
      </p>
    </Card.Content>
  </Card.Root>

  <Card.Root color="green" class="h-full min-h-0 justify-center p-4 text-center sm:col-span-4 sm:row-span-2">
    <Card.Header class="space-y-1 pb-0">
      <p class="font-mono text-[1em] font-bold sm:text-[1em]">Should-Have</p>
      <Card.Title class="text-[1em] leading-snug sm:text-[1.125em]">Operational &amp; Quality Reporting</Card.Title>
    </Card.Header>
    <Card.Content class="min-h-0 overflow-auto">
      <p class="text-[1em] leading-snug sm:text-[1em]">
        Generate batch QC, annotation disagreement, model evaluation, and daily throughput/damage summaries.
      </p>
    </Card.Content>
  </Card.Root>

  <Card.Root color="blue" class="h-full min-h-0 justify-center p-4 text-center sm:col-span-4 sm:row-span-2">
    <Card.Header class="space-y-1 pb-0">
      <p class="font-mono text-[1em] font-bold sm:text-[1em]">Should-Have</p>
      <Card.Title class="text-[1em] leading-snug sm:text-[1.125em]">Written-Answer AI Feasibility Report</Card.Title>
    </Card.Header>
    <Card.Content class="min-h-0 overflow-auto">
      <p class="text-[1em] leading-snug sm:text-[1em]">Assess AI answer grading and recommend whether to proceed.</p>
    </Card.Content>
  </Card.Root>

  <Card.Root color="magenta" class="h-full min-h-0 justify-center p-4 text-center sm:col-span-6 sm:row-span-2">
    <Card.Header class="space-y-1 pb-0">
      <p class="font-mono text-[1em] font-bold sm:text-[1em]">Could-Have</p>
      <Card.Title class="text-[1em] leading-snug sm:text-[1.125em]">
        Warehouse Retrieval Slips &amp; Status Lookups
      </Card.Title>
    </Card.Header>
    <Card.Content class="min-h-0 overflow-auto">
      <p class="text-[1em] leading-snug sm:text-[1em]">
        Read-only queries for batch status, custody history, flagged lists, and annotator progress.
      </p>
    </Card.Content>
  </Card.Root>

  <Card.Root color="bright-white" class="h-full min-h-0 justify-center p-4 text-center sm:col-span-6 sm:row-span-2">
    <Card.Header class="space-y-1 pb-0">
      <p class="font-mono text-[1em] font-bold sm:text-[1em]">Could-Have</p>
      <Card.Title class="text-[1em] leading-snug sm:text-[1.125em]">Reusable Pipeline Architecture</Card.Title>
    </Card.Header>
    <Card.Content class="min-h-0 overflow-auto">
      <p class="text-[1em] leading-snug sm:text-[1em]">
        Modularize image pipeline and audit trail for future Drishti bids to other education boards.
      </p>
    </Card.Content>
  </Card.Root>
</div>
