<script module lang="ts">
  import type { PresentationTheme } from '#lib/components/presentation/presentation-theme.js';

  export const slideTheme: Partial<PresentationTheme> = {
    pattern: 'horizontal-lines',
  };
</script>

<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
</script>

<div
  class="grid h-full min-h-0 grid-cols-1 gap-4 overflow-y-auto pr-1 pb-1 text-[18pt] sm:grid-cols-12 sm:grid-rows-6 sm:overflow-visible sm:p-0"
>
  <Card.Root color="yellow" class="h-full min-h-0 justify-center p-4 text-center sm:col-span-4 sm:row-span-3 sm:p-5">
    <Card.Header class="pb-0">
      <Card.Title class="text-[1.125em] sm:text-[1.25em]">Budget</Card.Title>
    </Card.Header>
    <Card.Content class="min-h-0 overflow-auto">
      <p class="text-[1em] leading-relaxed sm:text-[1em]">
        <strong>BDT 2.4 crore</strong> total (35% / 40% / 25% tranches); must cover all imported hardware, storage, UPS, 13
        Drishti staff (BDT 110k/mo), and 12 contract annotators (BDT 18k/mo).
      </p>
    </Card.Content>
  </Card.Root>

  <Card.Root color="cyan" class="h-full min-h-0 justify-center p-4 text-center sm:col-span-4 sm:row-span-3 sm:p-5">
    <Card.Header class="pb-0">
      <Card.Title class="text-[1.125em] sm:text-[1.25em]">Deadline</Card.Title>
    </Card.Header>
    <Card.Content class="min-h-0 overflow-auto">
      <p class="text-[1em] leading-relaxed sm:text-[1em]">
        <strong>1 February 2027 – 30 September 2028</strong>, bound to fixed SSC/HSC exam cycles, post-May script
        destruction, and 3-week Ministry review gaps.
      </p>
    </Card.Content>
  </Card.Root>

  <Card.Root color="blue" class="h-full min-h-0 justify-center p-4 text-center sm:col-span-4 sm:row-span-3 sm:p-5">
    <Card.Header class="pb-0">
      <Card.Title class="text-[1.125em] sm:text-[1.25em]">Technology</Card.Title>
    </Card.Header>
    <Card.Content class="min-h-0 overflow-auto">
      <p class="text-[1em] leading-relaxed sm:text-[1em]">
        Strictly <strong>air-gapped</strong> on-premises setup (no cloud, internet, or remote access); massive 300 dpi duplex
        storage; dedicated UPS required due to 2–4 hour summer power outages.
      </p>
    </Card.Content>
  </Card.Root>

  <Card.Root color="red" class="h-full min-h-0 justify-center p-4 text-center sm:col-span-6 sm:row-span-3 sm:p-5">
    <Card.Header class="pb-0">
      <Card.Title class="text-[1.125em] sm:text-[1.25em]">Regulatory &amp; Legal</Card.Title>
    </Card.Header>
    <Card.Content class="min-h-0 overflow-auto">
      <p class="text-[1em] leading-relaxed sm:text-[1em]">
        Scripts/images are legal evidence—zero damage tolerance, full chain of custody, NDA-bound on-premises
        annotators, and 3-year+ court-admissible traceability (image + model version + timestamp).
      </p>
    </Card.Content>
  </Card.Root>

  <Card.Root color="white" class="h-full min-h-0 justify-center p-4 text-center sm:col-span-6 sm:row-span-3 sm:p-5">
    <Card.Header class="pb-0">
      <Card.Title class="text-[1.125em] sm:text-[1.25em]">Organisational &amp; Operational</Card.Title>
    </Card.Header>
    <Card.Content class="min-h-0 overflow-auto">
      <p class="text-[1em] leading-relaxed sm:text-[1em]">
        13/24 company staff assigned (1 PM, 1 junior DevOps, 2 ML juniors with H1 2028 theses); 90-minute commute each
        way; manual unstapling caps throughput at 40–50 booklets/person-hour; Chairman will halt over bad press.
      </p>
    </Card.Content>
  </Card.Root>
</div>
