<script module lang="ts">
  import type { PresentationTheme } from '#lib/components/presentation/presentation-theme.js';

  export const slideTheme: Partial<PresentationTheme> = {
    pattern: 'waves',
  };
</script>

<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import type { Color } from '#lib/utils.ts';

  const criteria: readonly {
    title: string;
    desc: string;
    cardColor: Color;
    span: string;
  }[] = [
    {
      title: '1. Technical Risk & Feasibility Uncertainty',
      desc: 'Can the system read Bangla mark grids from 400 examiners at 99.5% accuracy?',
      cardColor: 'red',
      span: 'sm:col-span-4 sm:row-span-2',
    },
    {
      title: '2. Requirement Volatility & Scope Pivots',
      desc: 'Unreconciled stakeholder visions, contested features, and mandatory fallback deliverable if ML fails.',
      cardColor: 'yellow',
      span: 'sm:col-span-4 sm:row-span-2',
    },
    {
      title: '3. Contract Type & Governance',
      desc: 'BDT 2.4 crore released in 3 review-gated tranches (35%/40%/25%) with a minuted stop option.',
      cardColor: 'white',
      span: 'sm:col-span-4 sm:row-span-2',
    },
    {
      title: '4. Regulatory, Legal & Reliability Needs',
      desc: 'Air-gapped evidence handling, zero script damage, Very High reliability, and 3-year court traceability.',
      cardColor: 'cyan',
      span: 'sm:col-span-6 sm:row-span-2',
    },
    {
      title: '5. Client Availability & Site Access',
      desc: 'Busy government board 90 minutes away; overloaded clerks; uninvolved IT staff; hall closed June–July.',
      cardColor: 'bright-white',
      span: 'sm:col-span-6 sm:row-span-2',
    },
    {
      title: '6. Release Cadence & External Dependencies',
      desc: '12–16 week hardware imports, 3-week Ministry review lag, annual exam/destruction calendar; no partial live releases.',
      cardColor: 'green',
      span: 'sm:col-span-6 sm:row-span-2',
    },
    {
      title: '7. Team Size & Domain Experience',
      desc: 'Single 13-person software team + 12 contract annotators; high coding skill but Very Low application experience (AEXP).',
      cardColor: 'magenta',
      span: 'sm:col-span-6 sm:row-span-2',
    },
  ];
</script>

<div
  class="grid h-full min-h-0 grid-cols-1 gap-4 overflow-y-auto pr-1 pb-1 text-[18pt] sm:grid-cols-12 sm:grid-rows-6 sm:overflow-visible sm:p-0"
>
  {#each criteria as c (c.title)}
    <Card.Root color={c.cardColor} class="h-full min-h-0 justify-center p-4 text-center {c.span}">
      <Card.Header class="pb-0">
        <Card.Title class="text-[1em] leading-snug sm:text-[1.125em]">{c.title}</Card.Title>
      </Card.Header>
      <Card.Content class="min-h-0 overflow-auto">
        <p class="text-[1em] leading-relaxed sm:text-[1em]">{c.desc}</p>
      </Card.Content>
    </Card.Root>
  {/each}
</div>
