<script module lang="ts">
  import type { PresentationTheme } from '#lib/components/presentation/presentation-theme.js';

  export const slideTheme: Partial<PresentationTheme> = {
    pattern: 'dots',
  };
</script>

<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
</script>

<div
  class="grid h-full min-h-0 grid-cols-1 gap-4 overflow-y-auto pr-1 pb-1 text-[18pt] sm:grid-cols-12 sm:grid-rows-6 sm:overflow-visible sm:p-0"
>
  <Card.Root color="white" class="h-full min-h-0 justify-center p-4 text-center sm:col-span-7 sm:row-span-3 sm:p-6">
    <Card.Header class="pb-0">
      <Card.Title class="text-[1.25em] sm:text-[1.5em]">The Client</Card.Title>
    </Card.Header>
    <Card.Content class="min-h-0 overflow-auto">
      <p class="text-[1em] leading-relaxed sm:text-[1em]">
        Padma Education Board administers SSC and HSC public exams across its division, processing
        <strong>~1.9 million handwritten answer scripts/year</strong> marked by ~14,000 contracted examiners.
      </p>
    </Card.Content>
  </Card.Root>

  <Card.Root color="yellow" class="h-full min-h-0 justify-center p-4 text-center sm:col-span-5 sm:row-span-3 sm:p-6">
    <Card.Header class="pb-0">
      <Card.Title class="text-[1.25em] sm:text-[1.5em]">Operational Bottleneck</Card.Title>
    </Card.Header>
    <Card.Content class="min-h-0 overflow-auto">
      <p class="text-[1em] leading-relaxed sm:text-[1em]">
        Five clerks handle <strong>41,000 re-scrutiny applications a year</strong>. They re-add cover-page marks and
        check for unmarked questions. Retrieving a script from warehouse sacks takes 2 days to 3 weeks.
      </p>
    </Card.Content>
  </Card.Root>

  <Card.Root color="red" class="h-full min-h-0 justify-center p-4 text-center sm:col-span-5 sm:row-span-3 sm:p-6">
    <Card.Header class="pb-0">
      <Card.Title class="text-[1.25em] sm:text-[1.5em]">Triggering Incidents</Card.Title>
    </Card.Header>
    <Card.Content class="min-h-0 overflow-auto">
      <p class="text-[1em] leading-relaxed sm:text-[1em]">
        A lost script led to a pending High Court writ petition. A newspaper alleged examiner leniency, but the board
        had no data to respond.
      </p>
    </Card.Content>
  </Card.Root>

  <Card.Root color="cyan" class="h-full min-h-0 justify-center p-4 text-center sm:col-span-7 sm:row-span-3 sm:p-6">
    <Card.Header class="pb-0">
      <Card.Title class="text-[1.25em] sm:text-[1.5em]">Why Now</Card.Title>
    </Card.Header>
    <Card.Content class="min-h-0 overflow-auto">
      <p class="text-[1em] leading-relaxed sm:text-[1em]">
        The Ministry of Education allocated <strong>BDT 2.4 crore</strong> for a feasibility project, released in three review-gated
        tranches. Drishti Labs Ltd. was contracted on 1 February 2027 after a pilot at another board failed.
      </p>
    </Card.Content>
  </Card.Root>
</div>
