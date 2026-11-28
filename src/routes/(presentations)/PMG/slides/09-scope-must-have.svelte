<script module lang="ts">
  import type { PresentationTheme } from '#lib/components/presentation/presentation-theme.js';

  export const slideTheme: Partial<PresentationTheme> = {
    pattern: 'hexagons',
  };
</script>

<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import type { Color } from '#lib/utils.ts';

  const mustHaveFeatures: readonly {
    num: string;
    title: string;
    desc: string;
    cardColor: Color;
  }[] = [
    {
      num: '01',
      title: 'Batch & Physical Custody Registration',
      desc: 'Log sacks, booklets, and chain-of-custody transfers on premises.',
      cardColor: 'white',
    },
    {
      num: '02',
      title: 'Safe Scanning & Quality Control Workflow',
      desc: 'Submit scan jobs, reject/rescan poor pages, and log damaged/missing script incidents.',
      cardColor: 'cyan',
    },
    {
      num: '03',
      title: 'Double-Blind Annotation & Adjudication Module',
      desc: 'Capture 20,000 double-annotated mark grids and resolve disagreements for ground truth.',
      cardColor: 'yellow',
    },
    {
      num: '04',
      title: 'Mark-Grid Digit Extraction & Addition Check',
      desc: 'Read cover-page marks (>= 99.5% digit accuracy, < 1% false alarms) and verify totals.',
      cardColor: 'blue',
    },
    {
      num: '05',
      title: 'Discrepancy Report & Clerk Review Screen',
      desc: 'Display flagged scripts alongside images for clerks to confirm or override machine output.',
      cardColor: 'green',
    },
    {
      num: '06',
      title: 'Immutable 3-Year Legal Audit Trail',
      desc: 'Permanently link every reading and edit to image, model version, and timestamp; export single-script court packets.',
      cardColor: 'magenta',
    },
    {
      num: '07',
      title: 'Model Version & Threshold Management',
      desc: 'Register/activate ML models and configure flagging thresholds offline.',
      cardColor: 'bright-white',
    },
    {
      num: '08',
      title: 'Offline Database & Scanner Interfaces',
      desc: 'Signed physical-disk file exchange with board result/registration DBs and vendor scanner C library.',
      cardColor: 'cyan',
    },
  ];
</script>

<div
  class="grid h-full min-h-0 grid-cols-1 gap-4 overflow-y-auto pr-1 pb-1 text-[18pt] sm:grid-cols-12 sm:grid-rows-6 sm:overflow-visible sm:p-0"
>
  {#each mustHaveFeatures as f (f.num)}
    <Card.Root color={f.cardColor} class="h-full min-h-0 justify-center p-4 text-center sm:col-span-3 sm:row-span-3">
      <Card.Header class="space-y-1 pb-0">
        <p class="font-mono text-[1em] font-bold sm:text-[1em]">Must-Have</p>
        <Card.Title class="text-[1.125em] leading-snug sm:text-[1.25em]">{f.title}</Card.Title>
      </Card.Header>
      <Card.Content class="min-h-0 overflow-auto">
        <p class="text-[1em] leading-relaxed sm:text-[1em]">{f.desc}</p>
      </Card.Content>
    </Card.Root>
  {/each}
</div>
