<script module lang="ts">
  import type { PresentationTheme } from '#lib/components/presentation/presentation-theme.js';

  export const slideTheme: Partial<PresentationTheme> = { pattern: 'bricks' };
</script>

<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
</script>

<div
  class="grid h-full min-h-0 auto-rows-[minmax(max-content,1fr)] grid-cols-1 gap-4 overflow-y-auto p-1 lg:grid-cols-2"
>
  <Card.Root color="cyan" class="min-w-0 p-4">
    <Card.Header class="p-0 pb-3">
      <Card.Title class="text-[22pt] leading-tight">3.0 Hardware Procurement &amp; Air-Gapped Site Setup</Card.Title>
    </Card.Header>
    <Card.Content class="space-y-4 p-0">
      <section class="space-y-2">
        <h3 class="text-[19pt] leading-tight font-bold">3.1 Procurement &amp; Import Logistics</h3>
        <ul class="space-y-2 text-[18pt] leading-tight">
          <li>3.1.1 Scanner (x2), GPU server, storage, and UPS specification &amp; ordering</li>
          <li>3.1.2 Customs clearance tracking and delivery acceptance</li>
        </ul>
      </section>
      <section class="space-y-2">
        <h3 class="text-[19pt] leading-tight font-bold">3.2 Facility &amp; Security Preparation</h3>
        <ul class="space-y-2 text-[18pt] leading-tight">
          <li>3.2.1 Air-gapped processing room setup and backup power installation</li>
          <li>3.2.2 Formal allocation of tabulation hall (excluding June–July) &amp; NDA logging</li>
        </ul>
      </section>
    </Card.Content>
  </Card.Root>
  <Card.Root color="yellow" class="min-w-0 p-4">
    <Card.Header class="p-0 pb-3">
      <Card.Title class="text-[22pt] leading-tight">4.0 Scanning, Data Migration &amp; Annotation</Card.Title>
    </Card.Header>
    <Card.Content class="space-y-4 p-0">
      <section class="space-y-2">
        <h3 class="text-[19pt] leading-tight font-bold">4.1 Physical Script Handling &amp; Scanning</h3>
        <ul class="space-y-2 text-[18pt] leading-tight">
          <li>4.1.1 Zero-damage unstapling/restapling SOP and incident logging</li>
          <li>4.1.2 Pilot scanning (2,000 scripts) &amp; full-scale scanning (20,000 scripts)</li>
        </ul>
      </section>
      <section class="space-y-2">
        <h3 class="text-[19pt] leading-tight font-bold">4.2 Legacy Data Migration &amp; Offline Exchange</h3>
        <ul class="space-y-2 text-[18pt] leading-tight">
          <li>4.2.1 Offline disk transfer &amp; mapping of board result and registration databases</li>
        </ul>
      </section>
      <section class="space-y-2">
        <h3 class="text-[19pt] leading-tight font-bold">4.3 Ground-Truth Annotation</h3>
        <ul class="space-y-2 text-[18pt] leading-tight">
          <li>4.3.1 Hiring, NDA onboarding, and supervision of 12 contract annotators</li>
          <li>4.3.2 Double-blind annotation and disagreement adjudication (2k &amp; 20k sets)</li>
        </ul>
      </section>
    </Card.Content>
  </Card.Root>
</div>
