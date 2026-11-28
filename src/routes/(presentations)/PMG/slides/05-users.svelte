<script module lang="ts">
  import type { PresentationTheme } from '#lib/components/presentation/presentation-theme.js';

  export const slideTheme: Partial<PresentationTheme> = {
    pattern: 'cross',
  };
</script>

<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Table from '#lib/components/ui/table/index.js';

  const users = [
    {
      userClass: 'Re-scrutiny Clerks',
      count: '5',
      skill: 'Low (Non-technical)',
      features: 'Discrepancy review screen, confirm/override marks, 30-second script image lookup, decision letters',
    },
    {
      userClass: 'Contract Annotators',
      count: '12',
      skill: 'Low (Supervised)',
      features: 'Clean on-prem mark-grid entry form, adjudication queue, progress tracking',
    },
    {
      userClass: 'Scanning & Custody Operators',
      count: '2–4 (allocated)',
      skill: 'Low–Medium',
      features: 'Batch registration, scan job submission, quality rejection/rescan, custody & damage incident logs',
    },
    {
      userClass: 'Board IT Staff',
      count: '4',
      skill: 'Medium (No ML exp.)',
      features:
        'Model-version register, offline file exchange with result/registration DBs, backups, operations manual',
    },
    {
      userClass: 'Drishti ML & Data Engineers',
      count: '8',
      skill: 'High',
      features: 'Double-annotated ground-truth exports, model evaluation reports, threshold/flagging configuration',
    },
    {
      userClass: 'Controller / Cell In-charge',
      count: '2',
      skill: 'Low–Medium',
      features: 'Daily throughput & damage summaries, 3-year audit-trail exports, batch status lookups',
    },
  ] as const;
</script>

<div
  class="grid h-full min-h-0 grid-cols-1 gap-4 overflow-y-auto pr-1 pb-1 text-[18pt] sm:grid-cols-12 sm:grid-rows-6 sm:overflow-visible sm:p-0"
>
  <Card.Root color="cyan" class="h-full min-h-0 justify-center gap-1 py-2 sm:col-span-12 sm:row-span-1">
    <Card.Content>
      <p class="text-[1em] sm:text-[1em]">These are the people who will use the system.</p>
    </Card.Content>
  </Card.Root>

  <Card.Root color="white" class="h-full min-h-0 p-4 sm:col-span-12 sm:row-span-5">
    <Card.Content class="min-h-0 flex-1 overflow-auto pb-1.5">
      <Table.Root headerColor="blue" rowColor="bright-white" class="text-[18pt]">
        <Table.Header>
          <Table.Row>
            <Table.Head class="h-10 px-3 py-2 text-[1em] sm:text-[1em]">User Class</Table.Head>
            <Table.Head class="h-10 px-3 py-2 text-center text-[1em] sm:text-[1em]">Approx. Count</Table.Head>
            <Table.Head class="h-10 px-3 py-2 text-[1em] sm:text-[1em]">Technical Skill</Table.Head>
            <Table.Head class="h-10 px-3 py-2 text-[1em] sm:text-[1em]">Features</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {#each users as u (u.userClass)}
            <Table.Row>
              <Table.Cell class="px-3 py-2.5 text-[1em] font-bold sm:text-[1em]">{u.userClass}</Table.Cell>
              <Table.Cell class="px-3 py-2.5 text-center font-mono text-[1em] sm:text-[1em]">{u.count}</Table.Cell>
              <Table.Cell class="px-3 py-2.5 text-[1em] font-semibold sm:text-[1em]">{u.skill}</Table.Cell>
              <Table.Cell class="px-3 py-2.5 text-[1em] sm:text-[1em]">{u.features}</Table.Cell>
            </Table.Row>
          {/each}
        </Table.Body>
      </Table.Root>
    </Card.Content>
  </Card.Root>
</div>
