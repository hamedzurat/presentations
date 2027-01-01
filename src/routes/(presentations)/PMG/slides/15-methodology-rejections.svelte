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
      <Card.Title class="text-[1.125em] sm:text-[1.25em]">RUP (Rejected)</Card.Title>
    </Card.Header>
    <Card.Content class="min-h-0 flex-1 overflow-auto pb-1.5">
      <div class="space-y-3 text-[1em] leading-relaxed">
        <p>
          RUP is the closest runner-up because it handles strict documentation and high reliability well. However, RUP
          is built around <em>locking down use cases and architecture early</em> for a system you already know you can build.
        </p>
        <p>
          Here, there is no formal problem statement (Section 3), and Shamim explicitly notes in Appendix C that
          <em>“the size of what we are building is unknown”</em> until Cycle 1 ends.
        </p>
        <p>
          Pushing early architecture and workflow design directly contradicts Frontend Lead Priyanka Saha's Week 8
          warning not to design the clerk's screen in month two—because <em>
            “if the reading does not work, the workflow is a different workflow, or there isn't one.”
          </em>
        </p>
      </div>
    </Card.Content>
  </Card.Root>

  <Card.Root color="red" class="h-full min-h-0 p-4 sm:col-span-6 sm:row-span-6 sm:p-5">
    <Card.Header class="pb-0">
      <Card.Title class="text-[1.125em] sm:text-[1.25em]">Scrum (Rejected)</Card.Title>
    </Card.Header>
    <Card.Content class="min-h-0 flex-1 overflow-auto pb-1.5">
      <div class="space-y-3 text-[1em] leading-relaxed">
        <p>
          Scrum depends on steady 1–4 week sprints, regular client feedback, and shipping small working pieces
          early—none of which hold up here:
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
              <strong>Hard bottlenecks break sprint rhythm:</strong>
              Imported scanners and the GPU take 12–16 weeks plus unpredictable customs delays (Week 3), Ministry funding
              files need a 3-week review buffer (Week 9), and the annotation hall is closed in June–July (Week 6).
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
              <strong>You cannot ship “partially working” software:</strong>
              Chairman Prof. Abdul Jalil warned in Week 1 that if a wrong result reaches a student or hits the newspapers,
              he will shut the project down that week.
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
              <strong>No day-to-day Product Owner access:</strong>
              The air-gapped site is a 90-minute commute each way (Appendix A), the five re-scrutiny clerks are buried under
              41,000 applications (Section 2), and the board's four IT staff have not attended a single meeting yet (Section
              8).
            </label>
          </li>
        </ul>
      </div>
    </Card.Content>
  </Card.Root>
</div>
