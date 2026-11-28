<script module lang="ts">
  import type { PresentationTheme } from '#lib/components/presentation/presentation-theme.js';

  export const slideTheme: Partial<PresentationTheme> = {
    pattern: 'diamonds',
  };
</script>

<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
</script>

<div
  class="grid h-full min-h-0 grid-cols-1 gap-4 overflow-y-auto pr-1 pb-1 text-[18pt] sm:grid-cols-12 sm:grid-rows-6 sm:overflow-visible sm:p-0"
>
  <Card.Root color="cyan" class="h-full min-h-0 justify-center p-4 sm:col-span-3 sm:row-span-3 sm:p-6">
    <Card.Header class="pb-0">
      <Card.Title class="font-mono text-[1em] tracking-wider uppercase sm:text-[1em]">For</Card.Title>
    </Card.Header>
    <Card.Content class="min-h-0 overflow-auto">
      <p class="text-[1em] leading-relaxed font-semibold sm:text-[1.25em]">
        the Padma Education Board’s Re-scrutiny Cell and Examination Section,
      </p>
    </Card.Content>
  </Card.Root>

  <Card.Root color="yellow" class="h-full min-h-0 justify-center p-4 sm:col-span-5 sm:row-span-3 sm:p-6">
    <Card.Header class="pb-0">
      <Card.Title class="font-mono text-[1em] tracking-wider uppercase sm:text-[1em]">Who need</Card.Title>
    </Card.Header>
    <Card.Content class="min-h-0 overflow-auto">
      <p class="text-[1em] leading-relaxed font-semibold sm:text-[1.25em]">
        fast verification of handwritten exam scripts and reliable digital lookup of physical scripts,
      </p>
    </Card.Content>
  </Card.Root>

  <Card.Root color="blue" class="h-full min-h-0 justify-center p-4 sm:col-span-4 sm:row-span-3 sm:p-6">
    <Card.Header class="pb-0">
      <Card.Title class="font-mono text-[1em] tracking-wider uppercase sm:text-[1em]">Khata Drishti is</Card.Title>
    </Card.Header>
    <Card.Content class="min-h-0 overflow-auto">
      <p class="text-[1em] leading-relaxed font-semibold sm:text-[1.25em]">
        an air-gapped, on-premises document digitization and mark-verification platform
      </p>
    </Card.Content>
  </Card.Root>

  <Card.Root color="green" class="h-full min-h-0 justify-center p-4 sm:col-span-6 sm:row-span-3 sm:p-6">
    <Card.Header class="pb-0">
      <Card.Title class="font-mono text-[1em] tracking-wider uppercase sm:text-[1em]">That</Card.Title>
    </Card.Header>
    <Card.Content class="min-h-0 overflow-auto">
      <p class="text-[1em] leading-relaxed font-semibold sm:text-[1.25em]">
        checks cover-page mark totals, flags unmarked questions, finds scripts in 30 seconds, and keeps a
        court-admissible audit trail for three years,
      </p>
    </Card.Content>
  </Card.Root>

  <Card.Root color="red" class="h-full min-h-0 justify-center p-4 sm:col-span-6 sm:row-span-3 sm:p-6">
    <Card.Header class="pb-0">
      <Card.Title class="font-mono text-[1em] tracking-wider uppercase sm:text-[1em]">Unlike</Card.Title>
    </Card.Header>
    <Card.Content class="min-h-0 overflow-auto">
      <p class="text-[1em] leading-relaxed font-semibold sm:text-[1.25em]">
        the current process, where five clerks re-add marks on 41,000 scripts and warehouse searches take up to three
        weeks.
      </p>
    </Card.Content>
  </Card.Root>
</div>
