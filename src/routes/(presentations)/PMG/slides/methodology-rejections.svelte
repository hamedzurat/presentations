<script module lang="ts">
  import type { PresentationTheme } from '#lib/components/presentation/presentation-theme.js';

  export const slideTheme: Partial<PresentationTheme> = {
    pattern: 'diamonds',
  };
</script>

<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import { Switch } from '#lib/components/ui/switch/index.js';

  let scrumChecked = $state([false, false, false]);
</script>

<div
  class="grid h-full min-h-0 grid-cols-1 gap-4 overflow-y-auto pr-1 pb-1 text-[18pt] sm:grid-cols-12 sm:grid-rows-6 sm:overflow-visible sm:p-0"
>
  <Card.Root color="yellow" class="h-full min-h-0 p-4 sm:col-span-6 sm:row-span-6 sm:p-5">
    <Card.Header class="pb-0">
      <Card.Title class="text-[1.125em] sm:text-[1.25em]">RUP</Card.Title>
      <Card.Description class="text-[1em]">29 of 35</Card.Description>
    </Card.Header>
    <Card.Content class="min-h-0 flex-1 overflow-auto pb-1.5">
      <div class="space-y-3 text-[1em] leading-relaxed">
        <p>
          RUP is the closest alternative. It supports detailed documentation and high reliability. It assumes teams can
          settle use cases and architecture before development.
        </p>
        <p>
          Section 3 has no formal problem statement. PM Shamim writes in Appendix C that the system's size will remain
          unknown until Cycle 1 ends.
        </p>
        <p>
          In Week 8, Frontend Lead Priyanka Saha warned against designing the clerk screen in month two. Its workflow
          depends on whether mark reading works.
        </p>
      </div>
    </Card.Content>
  </Card.Root>

  <Card.Root color="red" class="h-full min-h-0 p-4 sm:col-span-6 sm:row-span-6 sm:p-5">
    <Card.Header class="pb-0">
      <Card.Title class="text-[1.125em] sm:text-[1.25em]">Scrum</Card.Title>
      <Card.Description class="text-[1em]">18 of 35</Card.Description>
    </Card.Header>
    <Card.Content class="min-h-0 flex-1 overflow-auto pb-1.5">
      <div class="space-y-3 text-[1em] leading-relaxed">
        <p>
          Scrum depends on steady sprints, frequent releases, and regular client feedback. This project cannot provide
          those conditions.
        </p>
        <ul class="space-y-2">
          <li class="flex items-start gap-3">
            <Switch
              id="scrum-rejection-1"
              color="white"
              bind:checked={scrumChecked[0]}
              class="mt-[0.3125em] shrink-0"
            />
            <label for="scrum-rejection-1" class="min-w-0 flex-1 cursor-pointer">
              Production scanners and the graphics processing unit (GPU) server take 12 to 16 weeks to arrive. Week 3
              records additional customs delays. Ministry files need a three-week review buffer, as recorded in Week 9.
              The annotation hall closes in June and July, as noted in Week 6.
            </label>
          </li>
          <li class="flex items-start gap-3">
            <Switch
              id="scrum-rejection-2"
              color="white"
              bind:checked={scrumChecked[1]}
              class="mt-[0.3125em] shrink-0"
            />
            <label for="scrum-rejection-2" class="min-w-0 flex-1 cursor-pointer">
              Chairman Prof. Abdul Jalil said in Week 1 that he would stop the project if a wrong result reached a
              student or the newspapers.
            </label>
          </li>
          <li class="flex items-start gap-3">
            <Switch
              id="scrum-rejection-3"
              color="white"
              bind:checked={scrumChecked[2]}
              class="mt-[0.3125em] shrink-0"
            />
            <label for="scrum-rejection-3" class="min-w-0 flex-1 cursor-pointer">
              The air-gapped site is a 90-minute commute each way. Five re-scrutiny clerks handle 41,000 applications.
              Section 8 notes that the board's four IT staff have not attended a meeting.
            </label>
          </li>
        </ul>
      </div>
    </Card.Content>
  </Card.Root>
</div>
