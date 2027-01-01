<script module lang="ts">
  import type { PresentationTheme } from '#lib/components/presentation/presentation-theme.js';

  export const slideTheme: Partial<PresentationTheme> = {
    pattern: 'truchet',
  };
</script>

<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Table from '#lib/components/ui/table/index.js';

  const matrixRows = [
    {
      criterion: '1. Technical Risk & Feasibility Uncertainty',
      spiral: 5,
      rup: 4,
      incremental: 3,
      waterfall: 1,
      scrum: 3,
      kanban: 2,
      rad: 2,
      xp: 2,
    },
    {
      criterion: '2. Requirement Volatility & Scope Pivots',
      spiral: 5,
      rup: 4,
      incremental: 3,
      waterfall: 1,
      scrum: 4,
      kanban: 3,
      rad: 4,
      xp: 4,
    },
    {
      criterion: '3. Gated Funding & Formal Stop Option',
      spiral: 5,
      rup: 4,
      incremental: 3,
      waterfall: 2,
      scrum: 2,
      kanban: 1,
      rad: 2,
      xp: 1,
    },
    {
      criterion: '4. Legal, Auditability & Very High Reliability',
      spiral: 5,
      rup: 5,
      incremental: 3,
      waterfall: 4,
      scrum: 2,
      kanban: 2,
      rad: 1,
      xp: 2,
    },
    {
      criterion: '5. Low Client Availability & Air-Gapped Site',
      spiral: 4,
      rup: 4,
      incremental: 4,
      waterfall: 4,
      scrum: 2,
      kanban: 3,
      rad: 1,
      xp: 1,
    },
    {
      criterion: '6. Hardware Lead Times & Non-Continuous Release',
      spiral: 5,
      rup: 4,
      incremental: 4,
      waterfall: 4,
      scrum: 2,
      kanban: 2,
      rad: 2,
      xp: 1,
    },
    {
      criterion: '7. Team Size (13+12) & Very Low Domain Exp.',
      spiral: 5,
      rup: 4,
      incremental: 3,
      waterfall: 2,
      scrum: 3,
      kanban: 3,
      rad: 2,
      xp: 2,
    },
  ] as const;
</script>

<div
  class="grid h-full min-h-0 grid-cols-1 gap-4 overflow-y-auto pr-1 pb-1 text-[18pt] sm:grid-cols-12 sm:grid-rows-6 sm:overflow-visible sm:p-0"
>
  <Card.Root color="white" class="h-full min-h-0 p-4 sm:col-span-12 sm:row-span-6">
    <Card.Content class="flex min-h-0 flex-1 flex-col gap-3 overflow-auto pb-1.5">
      <p class="text-[1em] italic sm:text-[1em]">Scored 1–5 per criterion: 1 = Very Poor Fit, 5 = Excellent Fit</p>
      <Table.Root headerColor="blue" rowColor="bright-white" class="text-[18pt]">
        <Table.Header>
          <Table.Row>
            <Table.Head class="h-10 px-3 py-2 text-[1em] sm:text-[1em]">Benchmark Criterion</Table.Head>
            <Table.Head class="h-10 px-3 py-2 text-center text-[1em] sm:text-[1em]">Spiral</Table.Head>
            <Table.Head class="h-10 px-3 py-2 text-center text-[1em] sm:text-[1em]">RUP</Table.Head>
            <Table.Head class="h-10 px-3 py-2 text-center text-[1em] sm:text-[1em]">Incremental</Table.Head>
            <Table.Head class="h-10 px-3 py-2 text-center text-[1em] sm:text-[1em]">Waterfall</Table.Head>
            <Table.Head class="h-10 px-3 py-2 text-center text-[1em] sm:text-[1em]">Scrum</Table.Head>
            <Table.Head class="h-10 px-3 py-2 text-center text-[1em] sm:text-[1em]">Kanban</Table.Head>
            <Table.Head class="h-10 px-3 py-2 text-center text-[1em] sm:text-[1em]">RAD</Table.Head>
            <Table.Head class="h-10 px-3 py-2 text-center text-[1em] sm:text-[1em]">XP</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {#each matrixRows as row (row.criterion)}
            <Table.Row>
              <Table.Cell class="px-3 py-2 text-[1em] font-bold sm:text-[1em]">{row.criterion}</Table.Cell>
              <Table.Cell class="px-3 py-2 text-center font-mono text-[1em] font-black sm:text-[1em]">
                {row.spiral}
              </Table.Cell>
              <Table.Cell class="px-3 py-2 text-center font-mono text-[1em] sm:text-[1em]">{row.rup}</Table.Cell>
              <Table.Cell class="px-3 py-2 text-center font-mono text-[1em] sm:text-[1em]">
                {row.incremental}
              </Table.Cell>
              <Table.Cell class="px-3 py-2 text-center font-mono text-[1em] sm:text-[1em]">{row.waterfall}</Table.Cell>
              <Table.Cell class="px-3 py-2 text-center font-mono text-[1em] sm:text-[1em]">{row.scrum}</Table.Cell>
              <Table.Cell class="px-3 py-2 text-center font-mono text-[1em] sm:text-[1em]">{row.kanban}</Table.Cell>
              <Table.Cell class="px-3 py-2 text-center font-mono text-[1em] sm:text-[1em]">{row.rad}</Table.Cell>
              <Table.Cell class="px-3 py-2 text-center font-mono text-[1em] sm:text-[1em]">{row.xp}</Table.Cell>
            </Table.Row>
          {/each}
        </Table.Body>
        <Table.Footer>
          <Table.Row>
            <Table.Cell class="px-3 py-2.5 text-[1em] font-bold sm:text-[1em]">Total Score (out of 35)</Table.Cell>
            <Table.Cell class="p-2 text-center font-mono text-[1em] font-black sm:text-[1em]">34</Table.Cell>
            <Table.Cell class="p-2 text-center font-mono text-[1em] font-bold sm:text-[1em]">29</Table.Cell>
            <Table.Cell class="p-2 text-center font-mono text-[1em] font-bold sm:text-[1em]">23</Table.Cell>
            <Table.Cell class="p-2 text-center font-mono text-[1em] font-bold sm:text-[1em]">18</Table.Cell>
            <Table.Cell class="p-2 text-center font-mono text-[1em] font-bold sm:text-[1em]">18</Table.Cell>
            <Table.Cell class="p-2 text-center font-mono text-[1em] font-bold sm:text-[1em]">16</Table.Cell>
            <Table.Cell class="p-2 text-center font-mono text-[1em] font-bold sm:text-[1em]">14</Table.Cell>
            <Table.Cell class="p-2 text-center font-mono text-[1em] font-bold sm:text-[1em]">13</Table.Cell>
          </Table.Row>
        </Table.Footer>
      </Table.Root>
    </Card.Content>
  </Card.Root>
</div>
