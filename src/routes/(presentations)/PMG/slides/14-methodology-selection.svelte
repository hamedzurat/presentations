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
      <Card.Title class="text-[1.25em] font-black sm:text-[1.5em]">Chosen methodology</Card.Title>
      <Card.Description class="text-[1.125em] font-bold">Spiral model, 34 of 35</Card.Description>
    </Card.Header>
    <Card.Content class="min-h-0 flex-1 overflow-auto pb-1.5">
      <ul class="space-y-3 text-[1em] leading-relaxed">
        <li class="flex items-start gap-3">
          <Switch id="spiral-rationale-1" color="blue" bind:checked={spiralChecked[0]} class="mt-[0.3125em] shrink-0" />
          <label for="spiral-rationale-1" class="min-w-0 flex-1 cursor-pointer">
            <strong>Test the core risk before committing the full budget.</strong>
            Machine learning lead Dr. Anika Tabassum says accuracy on warehouse-stored Bangla mark grids is unknown. The scripts
            come from 400 examiners. They contain red or black ink, crossed-out marks, and tea stains. Cycle 1 tests 2,000
            scripts against the 99.5% accuracy target before work expands to 20,000 scripts.
          </label>
        </li>
        <li class="flex items-start gap-3">
          <Switch id="spiral-rationale-2" color="blue" bind:checked={spiralChecked[1]} class="mt-[0.3125em] shrink-0" />
          <label for="spiral-rationale-2" class="min-w-0 flex-1 cursor-pointer">
            <strong>Match the funding gates and stop option.</strong>
            The Ministry of Education will release 2.4 crore Bangladeshi taka (BDT) in tranches of 35%, 40%, and 25%. Each
            tranche requires an independent audit by Dr. Farhana Zaman. Week 1 minutes allow the board to stop or switch to
            a 30-second script lookup if machine learning misses its target. Spiral reviews fit those gates.
          </label>
        </li>
        <li class="flex items-start gap-3">
          <Switch id="spiral-rationale-3" color="blue" bind:checked={spiralChecked[2]} class="mt-[0.3125em] shrink-0" />
          <label for="spiral-rationale-3" class="min-w-0 flex-1 cursor-pointer">
            <strong>Revise estimates while keeping legal records.</strong>
            Appendix C says PM Shamim cannot estimate accurately until Cycle 1 shows what the team can build. Re-estimate
            at every review. Spiral also supports the three-year, court-admissible audit trail Barrister Ashfaqur requires.
          </label>
        </li>
      </ul>
    </Card.Content>
  </Card.Root>
</div>
