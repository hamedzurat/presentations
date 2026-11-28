<script module lang="ts">
  import type { PresentationTheme } from '#lib/components/presentation/presentation-theme.js';

  export const slideTheme: Partial<PresentationTheme> = {
    pattern: 'bricks',
  };
</script>

<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import { Switch } from '#lib/components/ui/switch/index.js';

  let assumptions = $state([
    {
      id: 'assumption-1',
      title: 'Board Approval for Script Retention',
      desc: 'The Chairman will sign off on holding one subject’s scripts past the 3-month post-May destruction window if hardware arrives late.',
      checked: true,
    },
    {
      id: 'assumption-2',
      title: 'Examiner Cooperation',
      desc: 'Formally excluding examiner ranking will secure the cooperation of the ~14,000 examiners.',
      checked: true,
    },
    {
      id: 'assumption-3',
      title: 'Acceptable Fallback',
      desc: 'If ML accuracy falls short of >= 99.5%, the board accepts the indexed script retrieval system as a valuable handover deliverable.',
      checked: true,
    },
    {
      id: 'assumption-4',
      title: 'Human-in-the-Loop Acceptance',
      desc: 'The board will accept a "machine is unsure" routing state (similar to Drishti’s bank cheque reader) rather than forcing automated guesses.',
      checked: true,
    },
  ]);

  let dependencies = $state([
    {
      id: 'dependency-1',
      title: 'Hardware Import & Customs',
      desc: 'Two production scanners and one GPU server take 12–16 weeks to import, plus unpredictable port clearance; Cycle 1 ML work cannot start without them.',
      checked: true,
    },
    {
      id: 'dependency-2',
      title: 'Ministry Review Buffer',
      desc: 'Independent reviewer reports must be submitted at least 3 weeks before Tranches 2 and 3 can be released.',
      checked: true,
    },
    {
      id: 'dependency-3',
      title: 'Physical Space & Calendar',
      desc: 'Annotation relies on the old tabulation hall, which is unavailable during June–July tabulation; offline data exchange depends on the board’s 4 IT staff.',
      checked: true,
    },
  ]);
</script>

<div
  class="grid h-full min-h-0 grid-cols-1 gap-4 overflow-y-auto pr-1 pb-1 text-[18pt] sm:grid-cols-12 sm:grid-rows-6 sm:overflow-visible sm:p-0"
>
  <Card.Root color="white" class="h-full min-h-0 p-4 sm:col-span-6 sm:row-span-6 sm:p-6">
    <Card.Header class="pb-0">
      <Card.Title class="text-[1.25em] font-black sm:text-[1.5em]">Assumptions</Card.Title>
    </Card.Header>
    <Card.Content class="min-h-0 flex-1 overflow-auto pb-1.5">
      <ul class="space-y-4 text-[1em] leading-relaxed sm:text-[1em]">
        {#each assumptions as item (item.id)}
          <li class="flex items-start gap-3">
            <Switch id={item.id} color="green" bind:checked={item.checked} class="mt-[0.3125em]" />
            <label for={item.id} class="cursor-pointer">
              <strong>{item.title}:</strong>
              {item.desc}
            </label>
          </li>
        {/each}
      </ul>
    </Card.Content>
  </Card.Root>

  <Card.Root color="yellow" class="h-full min-h-0 p-4 sm:col-span-6 sm:row-span-6 sm:p-6">
    <Card.Header class="pb-0">
      <Card.Title class="text-[1.25em] font-black sm:text-[1.5em]">Dependencies</Card.Title>
    </Card.Header>
    <Card.Content class="min-h-0 flex-1 overflow-auto pb-1.5">
      <ul class="space-y-4 text-[1em] leading-relaxed sm:text-[1em]">
        {#each dependencies as item (item.id)}
          <li class="flex items-start gap-3">
            <Switch id={item.id} color="blue" bind:checked={item.checked} class="mt-[0.3125em]" />
            <label for={item.id} class="cursor-pointer">
              <strong>{item.title}:</strong>
              {item.desc}
            </label>
          </li>
        {/each}
      </ul>
    </Card.Content>
  </Card.Root>
</div>
