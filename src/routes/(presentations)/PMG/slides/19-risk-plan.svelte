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
      id: 'R01',
      description: 'ML fails to hit >= 99.5% digit accuracy or < 1% false alarms on messy Bangla mark grids',
      category: 'Technical',
      probability: 4,
      impact: 5,
      exposure: 20,
      mitigation: 'Run Cycle 1 2k-script pilot first; route low-confidence boxes to human clerks',
      contingency: 'Pivot to fallback indexed script retrieval deliverable or stop at Cycle 1',
      monitoringMetrics:
        'Per-digit validation accuracy (%); false-alarm rate (%) on flagged scripts; miss rate (%) vs. ground truth',
    },
    {
      id: 'R02',
      description: 'Imported production scanners or GPU server delayed at customs past 16 weeks',
      category: 'Supply Chain',
      probability: 4,
      impact: 5,
      exposure: 20,
      mitigation: 'Place orders by 31 Mar 2027 (D2); include written customs-delay schedule clause',
      contingency: 'Shift downstream dates per clause; build non-ML backend and audit trail early',
      monitoringMetrics: 'Days elapsed since PO; vendor shipping milestones; port/customs clearance status',
    },
    {
      id: 'R03',
      description: 'Missing the 3-month post-May SSC script destruction window delays data by 1 year',
      category: 'Schedule / Data',
      probability: 3,
      impact: 5,
      exposure: 15,
      mitigation: "Request written Chairman approval in Cycle 0 to hold one subject's scripts",
      contingency: 'Use held subject batch for pilot; reschedule full-scale scan to next exam cycle',
      monitoringMetrics:
        'Days remaining to destruction date; written hold-approval status; scanning station readiness date',
    },
    {
      id: 'R04',
      description: 'Physical script torn/damaged during manual unstapling or mid-scan power outage',
      category: 'Operational',
      probability: 3,
      impact: 5,
      exposure: 15,
      mitigation: 'Install dedicated scanner UPS; enforce safe rate (< 40 booklets/hr); halt on power cut',
      contingency: 'Trigger formal evidence incident report protocol and re-train operators',
      monitoringMetrics:
        'Number of script damage incidents (target: 0); booklets/person-hour; UPS battery health & outage hours',
    },
    {
      id: 'R05',
      description: "Examiners' association boycotts scanning over fears of leniency ranking",
      category: 'Organisational',
      probability: 3,
      impact: 5,
      exposure: 15,
      mitigation: 'Formally exclude examiner consistency/ranking reports from scope in writing (D1)',
      contingency: 'Escalate to Academic Committee with association representatives present',
      monitoringMetrics: 'Signed scope-exclusion acknowledgment; association feedback/concerns logged in check-ins',
    },
    {
      id: 'R06',
      description: 'On-premises disk storage underestimated for 3+ year legal image retention',
      category: 'Technical / Legal',
      probability: 3,
      impact: 4,
      exposure: 12,
      mitigation: 'Confirm retention rule (3 yrs + pending cases) with Legal before purchasing disks',
      contingency: 'Add local NAS expansion bays; apply lossless TIFF/PNG archival compression',
      monitoringMetrics:
        'Average MB per scanned 16–32 page script (300 dpi duplex); projected vs. available disk capacity (%)',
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
