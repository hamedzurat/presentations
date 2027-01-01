<script module lang="ts">
  import type { PresentationTheme } from '#lib/components/presentation/presentation-theme.js';

  export const slideTheme: Partial<PresentationTheme> = {
    pattern: 'diamonds',
  };
</script>

<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import type { Color } from '#lib/utils.ts';

  const impactLevels = [
    { value: 1, label: '1 (Very Low)' },
    { value: 2, label: '2 (Low)' },
    { value: 3, label: '3 (Medium)' },
    { value: 4, label: '4 (High)' },
    { value: 5, label: '5 (Very High)' },
  ] as const;

  const probabilityLevels = [
    { value: 5, label: '5 (Very High)' },
    { value: 4, label: '4 (High)' },
    { value: 3, label: '3 (Medium)' },
    { value: 2, label: '2 (Low)' },
    { value: 1, label: '1 (Very Low)' },
  ] as const;

  const cellRisks: Record<string, string> = {
    '4-3': 'R07',
    '4-5': 'R01, R02',
    '3-4': 'R06, R08',
    '3-5': 'R03, R04, R05',
    '2-3': 'R12',
    '2-4': 'R10, R11',
    '2-5': 'R09',
  };

  function zoneColor(probability: number, impact: number): Color {
    const score = probability * impact;
    if (score >= 15) return 'red';
    if (score >= 8) return 'yellow';
    return 'green';
  }
</script>

<div
  class="grid h-full min-h-0 grid-cols-1 gap-4 overflow-y-auto pr-1 pb-1 text-[18pt] sm:grid-cols-12 sm:grid-rows-6 sm:overflow-visible sm:p-0"
>
  <Card.Root color="white" class="h-full min-h-0 p-4 sm:col-span-8 sm:row-span-6">
    <Card.Content class="flex min-h-0 flex-1 flex-col gap-2 overflow-auto pb-2 text-[18pt]">
      <p class="text-[1em] italic sm:text-[1em]">Impact: 1–5 | Probability: 1–5 | Exposure = Impact × Probability</p>
      <div class="neoretro-border neoretro-shadow grid min-w-135 flex-1 grid-cols-6 overflow-clip rounded">
        <div
          class="neoretro-clr flex items-center justify-center p-2 text-center text-[1em] font-bold"
          data-color="bright-white"
        >
          P \ I
        </div>
        {#each impactLevels as imp (imp.value)}
          <div
            class="neoretro-border-l neoretro-clr flex items-center justify-center p-2 text-center text-[1em] font-bold"
            data-color="blue"
          >
            {imp.label}
          </div>
        {/each}

        {#each probabilityLevels as prob (prob.value)}
          <div
            class="neoretro-border-t neoretro-clr flex items-center justify-center p-2 text-center text-[1em] font-bold"
            data-color="cyan"
          >
            {prob.label}
          </div>

          {#each impactLevels as imp (imp.value)}
            {const key = $derived(`${prob.value}-${imp.value}`)}
            {const riskIds = $derived(cellRisks[key])}
            <div
              class="neoretro-border-t neoretro-border-l neoretro-clr flex min-h-14 flex-col items-center justify-center gap-0.5 p-1.5 text-center"
              data-color={zoneColor(prob.value, imp.value)}
            >
              {#if riskIds}
                <span class="font-mono text-[1em] font-black sm:text-[1em]">{riskIds}</span>
                <span class="font-mono text-[1em]">({prob.value * imp.value})</span>
              {:else}
                <span class="font-mono text-[1em] font-bold">—</span>
              {/if}
            </div>
          {/each}
        {/each}
      </div>
    </Card.Content>
  </Card.Root>

  <Card.Root color="red" class="h-full min-h-0 justify-center p-4 sm:col-span-4 sm:row-span-2">
    <Card.Header class="pb-0">
      <Card.Title class="text-[1em] sm:text-[1.125em]">Critical Zone (15–25)</Card.Title>
    </Card.Header>
    <Card.Content class="min-h-0 flex-1 space-y-1 overflow-auto">
      <p class="font-mono text-[1em] font-bold sm:text-[1em]">R01, R02, R03, R04, R05</p>
      <p class="text-[1em] leading-snug sm:text-[1em]">
        Actively managed in Cycle 0 &amp; Cycle 1 via Spiral risk-retirement gates.
      </p>
    </Card.Content>
  </Card.Root>

  <Card.Root color="yellow" class="h-full min-h-0 justify-center p-4 sm:col-span-4 sm:row-span-2">
    <Card.Header class="pb-0">
      <Card.Title class="text-[1em] sm:text-[1.125em]">High / Moderate Zone (8–14)</Card.Title>
    </Card.Header>
    <Card.Content class="min-h-0 flex-1 space-y-1 overflow-auto">
      <p class="font-mono text-[1em] font-bold sm:text-[1em]">R06, R07, R08, R09, R10, R11</p>
      <p class="text-[1em] leading-snug sm:text-[1em]">
        Controlled through scheduling buffers, architecture sizing, and early IT involvement.
      </p>
    </Card.Content>
  </Card.Root>

  <Card.Root color="green" class="h-full min-h-0 justify-center p-4 sm:col-span-4 sm:row-span-2">
    <Card.Header class="pb-0">
      <Card.Title class="text-[1em] sm:text-[1.125em]">Low Zone (1–6)</Card.Title>
    </Card.Header>
    <Card.Content class="min-h-0 flex-1 space-y-1 overflow-auto">
      <p class="font-mono text-[1em] font-bold sm:text-[1em]">R12</p>
      <p class="text-[1em] leading-snug sm:text-[1em]">
        Monitored at the executive level by Drishti’s Managing Director.
      </p>
    </Card.Content>
  </Card.Root>
</div>
