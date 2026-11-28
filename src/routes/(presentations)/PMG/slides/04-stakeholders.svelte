<script module lang="ts">
  import type { PresentationTheme } from '#lib/components/presentation/presentation-theme.js';

  export const slideTheme: Partial<PresentationTheme> = {
    pattern: 'circles',
  };
</script>

<script lang="ts">
  import { Badge } from '#lib/components/ui/badge/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Table from '#lib/components/ui/table/index.js';
  import type { Color } from '#lib/utils.ts';

  const stakeholders: readonly {
    name: string;
    role: string;
    wants: string;
    influence: 'High' | 'Medium' | 'Low';
    badgeColor: Color;
  }[] = [
    {
      name: 'Prof. Abdul Jalil',
      role: 'Chairman, Padma Education Board',
      wants: 'Credible announcement; zero wrong results or bad press (will cancel immediately)',
      influence: 'High',
      badgeColor: 'red',
    },
    {
      name: 'Nasima Begum',
      role: 'Deputy Secretary, Ministry of Education',
      wants: 'Defensible evidence at each review gate to release 35% / 40% / 25% funding tranches',
      influence: 'High',
      badgeColor: 'red',
    },
    {
      name: 'Md. Rezaul Hoque',
      role: 'Controller of Examinations',
      wants: 'Intact chain of custody, zero torn scripts, and better re-scrutiny error detection',
      influence: 'High',
      badgeColor: 'red',
    },
    {
      name: 'Barrister Ashfaqur Rahman',
      role: 'Legal Adviser to the Board',
      wants: 'Air-gapped evidence handling and 3-year+ court-admissible audit traceability',
      influence: 'High',
      badgeColor: 'red',
    },
    {
      name: 'Mohammad Ilias',
      role: 'Head Examiner (Physics) / Association',
      wants: 'Addition & unmarked-question checks that help students; no examiner ranking',
      influence: 'High',
      badgeColor: 'red',
    },
    {
      name: 'Dr. Farhana Zaman',
      role: 'Independent Academic Reviewer',
      wants: 'Rigorous, unbiased accuracy metrics against double-annotated ground truth',
      influence: 'High',
      badgeColor: 'red',
    },
    {
      name: 'Shirin Sultana',
      role: 'In-charge, Re-scrutiny Cell',
      wants: 'Fewer wasted warehouse trips for her 5 clerks handling 41,000 applications',
      influence: 'Medium',
      badgeColor: 'yellow',
    },
    {
      name: 'Engr. Towhidul Bari',
      role: 'Regional Manager, Scanner Vendor',
      wants: 'Clear hardware specs, throughput expectations, and realistic import lead times',
      influence: 'Medium',
      badgeColor: 'yellow',
    },
    {
      name: 'Jubair Alam',
      role: 'Parent (Lost-Script Writ Petitioner)',
      wants: 'Assurance that no candidate’s script is ever lost again',
      influence: 'Low',
      badgeColor: 'cyan',
    },
  ];
</script>

<div
  class="grid h-full min-h-0 grid-cols-1 gap-4 overflow-y-auto pr-1 pb-1 text-[18pt] sm:grid-cols-12 sm:grid-rows-6 sm:overflow-visible sm:p-0"
>
  <Card.Root color="white" class="h-full min-h-0 p-4 sm:col-span-12 sm:row-span-6">
    <Card.Content class="min-h-0 flex-1 overflow-auto pb-1.5">
      <Table.Root headerColor="blue" rowColor="bright-white" class="text-[15pt]">
        <Table.Header>
          <Table.Row>
            <Table.Head class="h-10 px-3 py-2 text-[15pt] sm:text-[15pt]">Name</Table.Head>
            <Table.Head class="h-10 px-3 py-2 text-[15pt] sm:text-[15pt]">Role</Table.Head>
            <Table.Head class="h-10 px-3 py-2 text-[15pt] sm:text-[15pt]">What They Want</Table.Head>
            <Table.Head class="h-10 px-3 py-2 text-center text-[15pt] sm:text-[15pt]">Influence</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {#each stakeholders as s (s.name)}
            <Table.Row>
              <Table.Cell class="px-3 py-2 text-[15pt] font-bold whitespace-nowrap sm:text-[15pt]">{s.name}</Table.Cell>
              <Table.Cell class="px-3 py-2 text-[15pt] sm:text-[15pt]">{s.role}</Table.Cell>
              <Table.Cell class="px-3 py-2 text-[15pt] sm:text-[15pt]">{s.wants}</Table.Cell>
              <Table.Cell class="px-3 py-2 text-center text-[15pt] sm:text-[15pt]">
                <Badge color={s.badgeColor} class="text-[15pt]">{s.influence}</Badge>
              </Table.Cell>
            </Table.Row>
          {/each}
        </Table.Body>
      </Table.Root>
    </Card.Content>
  </Card.Root>
</div>
