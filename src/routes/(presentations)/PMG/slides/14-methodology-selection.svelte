<script module lang="ts">
  import type { PresentationTheme } from '#lib/components/presentation/presentation-theme.js';

  export const slideTheme: Partial<PresentationTheme> = {
    pattern: 'isometric',
  };
</script>

<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import { Switch } from '#lib/components/ui/switch/index.js';

  let spiralChecked = $state([true, true, true]);
</script>

<div
  class="grid h-full min-h-0 grid-cols-1 gap-4 overflow-y-auto pr-1 pb-1 text-[18pt] sm:grid-cols-12 sm:grid-rows-6 sm:overflow-visible sm:p-0"
>
  <Card.Root color="green" class="h-full min-h-0 p-4 sm:col-span-12 sm:row-span-6 sm:p-6">
    <Card.Header class="pb-0">
      <Card.Title class="text-[1.25em] font-black sm:text-[1.5em]">Chosen Methodology</Card.Title>
      <Card.Description class="text-[1.125em] font-bold">Spiral Model</Card.Description>
    </Card.Header>
    <Card.Content class="min-h-0 flex-1 overflow-auto pb-1.5">
      <ul class="space-y-3 text-[1em] leading-relaxed">
        <li class="flex items-start gap-3">
          <Switch id="spiral-rationale-1" color="blue" bind:checked={spiralChecked[0]} class="mt-[0.3125em] shrink-0" />
          <label for="spiral-rationale-1" class="min-w-0 flex-1 cursor-pointer">
            <strong>It tests whether the core idea actually works before spending everything.</strong>
            ML Lead Dr. Anika Tabassum honestly admits she does not know if a machine can read messy, warehouse-stored Bangla
            mark grids (400 examiners, red/black ink, crossings-out, tea stains) at &gt;= 99.5% accuracy. Spiral is built
            for this: Cycle 1 focuses purely on testing that biggest unknown with 2,000 scripts before committing to the full
            20,000-script build.
          </label>
        </li>
        <li class="flex items-start gap-3">
          <Switch id="spiral-rationale-2" color="blue" bind:checked={spiralChecked[1]} class="mt-[0.3125em] shrink-0" />
          <label for="spiral-rationale-2" class="min-w-0 flex-1 cursor-pointer">
            <strong>It matches how the funding and the “stop” option work.</strong>
            The Ministry is releasing BDT 2.4 crore in three tranches (35% / 40% / 25%), and each one requires Dr. Farhana
            Zaman's independent audit. PM Shamim also got it written into the Week 1 minutes that stopping the project is
            an acceptable outcome—or pivoting to the 30-second script lookup fallback if ML fails. Spiral's end-of-cycle review
            gates map directly to this setup.
          </label>
        </li>
        <li class="flex items-start gap-3">
          <Switch id="spiral-rationale-3" color="blue" bind:checked={spiralChecked[2]} class="mt-[0.3125em] shrink-0" />
          <label for="spiral-rationale-3" class="min-w-0 flex-1 cursor-pointer">
            <strong>It lets us re-estimate and design as we learn, without skipping legal paperwork.</strong>
            In Appendix C, Shamim notes that any upfront estimate is just a guess until Cycle 1 proves what can be built,
            so the plan has to be re-estimated at every review. At the same time, Spiral still supports the heavy documentation
            Barrister Ashfaqur needs for a 3-year court-admissible audit trail.
          </label>
        </li>
      </ul>
    </Card.Content>
  </Card.Root>
</div>
