<script module lang="ts">
  import type { PresentationTheme } from '#lib/components/presentation/presentation-theme.js';

  export const slideTheme: Partial<PresentationTheme> = {
    pattern: 'triangles',
  };
</script>

<script lang="ts">
  import { Badge } from '#lib/components/ui/badge/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Table from '#lib/components/ui/table/index.js';
  import type { Color } from '#lib/utils.ts';

  const risks: readonly {
    id: string;
    description: string;
    category: string;
    probability: number;
    impact: number;
    exposure: number;
    mitigation: string;
    contingency: string;
    monitoringMetrics: string;
  }[] = [
    {
      id: 'R07',
      description: 'Ground-truth annotation stalls during June–July tabulation hall closure',
      category: 'Operational',
      probability: 4,
      impact: 3,
      exposure: 12,
      mitigation: 'Schedule 2k and 20k annotation bursts outside June–July; secure formal hall allocation',
      contingency: 'Request temporary locked alternate room on board premises under NDA',
      monitoringMetrics:
        'Mark grids double-annotated per day; % of target completed before June 1; hall booking status',
    },
    {
      id: 'R08',
      description: 'Team capacity bottlenecks (1 DevOps, 1 PM, 2 junior ML theses due H1 2028)',
      category: 'Resource',
      probability: 3,
      impact: 4,
      exposure: 12,
      mitigation: 'Cross-train senior backend on DevOps; front-load ML tasks before March 2028',
      contingency: 'Reallocate Drishti bench staff temporarily during thesis deadline months',
      monitoringMetrics:
        'Milestone completion rate; weekly hours logged by thesis-bound ML staff; single-owner task backlog',
    },
    {
      id: 'R09',
      description: 'Wrong student result or negative press triggers immediate Chairman cancellation',
      category: 'Reputational',
      probability: 2,
      impact: 5,
      exposure: 10,
      mitigation: 'Enforce mandatory clerk confirmation on all flags; zero unverified live releases',
      contingency: 'Activate Cycle review stop/pivot protocol with transparent audit evidence',
      monitoringMetrics:
        'Count of unverified outputs reaching production (target: 0); clerk override rate (%); media/incident alerts',
    },
    {
      id: 'R10',
      description: "Board's 4 IT staff and 5 clerks fail to operate the system after handover",
      category: 'Organisational',
      probability: 2,
      impact: 4,
      exposure: 8,
      mitigation: 'Involve board IT staff from Cycle 2 onward; write plain-language operations manuals',
      contingency: 'Provide extended on-site shadowing during the 2028 re-scrutiny operational trial',
      monitoringMetrics:
        'Board IT meeting attendance rate; UAT task completion score & error rate during hands-on training',
    },
    {
      id: 'R11',
      description: "Tranche 2 or 3 funding delayed by the Ministry's 3-week file-processing buffer",
      category: 'Financial',
      probability: 2,
      impact: 4,
      exposure: 8,
      mitigation: "Lock Dr. Zaman's independent report delivery 3+ weeks before each tranche date",
      contingency: 'Maintain Drishti operating cash buffer; pause non-critical vendor spend',
      monitoringMetrics: 'Days ahead of 3-week buffer report is submitted; Ministry tranche file approval status',
    },
    {
      id: 'R12',
      description: 'Drishti Labs faces revenue shock if project stops at Cycle 1 (13/24 staff tied up)',
      category: 'Business',
      probability: 2,
      impact: 3,
      exposure: 6,
      mitigation: 'Report results accurately and maintain an external sales pipeline',
      contingency: 'Reassign 13 staff to a new contract within the 2-month company runway',
      monitoringMetrics:
        'Cycle 1 interim accuracy trend (go/no-go signal); active sales pipeline value; cash runway (months)',
    },
  ];

  function exposureColor(exposure: number): Color {
    if (exposure >= 15) return 'red';
    if (exposure >= 8) return 'yellow';
    return 'green';
  }
</script>

<div
  class="grid h-full min-h-0 grid-cols-1 gap-4 overflow-y-auto pr-1 pb-1 text-[18pt] sm:grid-cols-12 sm:grid-rows-6 sm:overflow-visible sm:p-0"
>
  <Card.Root color="white" class="h-full min-h-0 p-4 sm:col-span-12 sm:row-span-6">
    <Card.Content class="flex min-h-0 flex-1 flex-col gap-2 overflow-auto pb-1.5 text-[18pt]">
      <p class="text-[18pt] italic">Prob.: 1–5 | Impact: 1–5 | Exposure / Priority = Prob. × Impact</p>
      <Table.Root headerColor="blue" rowColor="bright-white" class="text-[13pt]">
        <Table.Header>
          <Table.Row>
            <Table.Head class="h-8 px-2 py-1 text-center text-[13pt] whitespace-nowrap">Risk ID</Table.Head>
            <Table.Head class="h-8 px-2 py-1 text-[13pt]">Risk Description</Table.Head>
            <Table.Head class="h-8 px-2 py-1 text-[13pt]">Category</Table.Head>
            <Table.Head class="h-8 px-2 py-1 text-center text-[13pt]">Prob.</Table.Head>
            <Table.Head class="h-8 px-2 py-1 text-center text-[13pt]">Impact</Table.Head>
            <Table.Head class="h-8 px-2 py-1 text-center text-[13pt]">Exposure</Table.Head>
            <Table.Head class="h-8 px-2 py-1 text-[13pt]">Mitigation</Table.Head>
            <Table.Head class="h-8 px-2 py-1 text-[13pt]">Contingency</Table.Head>
            <Table.Head class="h-8 px-2 py-1 text-[13pt]">Monitoring Metrics</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {#each risks as r (r.id)}
            <Table.Row>
              <Table.Cell class="px-2 py-1.5 text-center font-mono text-[13pt] font-bold whitespace-nowrap">
                {r.id}
              </Table.Cell>
              <Table.Cell class="px-2 py-1.5 text-[13pt] font-medium">{r.description}</Table.Cell>
              <Table.Cell class="px-2 py-1.5 text-[13pt] whitespace-nowrap">{r.category}</Table.Cell>
              <Table.Cell class="px-2 py-1.5 text-center font-mono text-[13pt]">{r.probability}</Table.Cell>
              <Table.Cell class="px-2 py-1.5 text-center font-mono text-[13pt]">{r.impact}</Table.Cell>
              <Table.Cell class="px-2 py-1.5 text-center text-[13pt]">
                <Badge color={exposureColor(r.exposure)} class="font-mono text-[13pt] font-bold">{r.exposure}</Badge>
              </Table.Cell>
              <Table.Cell class="px-2 py-1.5 text-[13pt]">{r.mitigation}</Table.Cell>
              <Table.Cell class="px-2 py-1.5 text-[13pt]">{r.contingency}</Table.Cell>
              <Table.Cell class="px-2 py-1.5 text-[13pt]">{r.monitoringMetrics}</Table.Cell>
            </Table.Row>
          {/each}
        </Table.Body>
      </Table.Root>
    </Card.Content>
  </Card.Root>
</div>
