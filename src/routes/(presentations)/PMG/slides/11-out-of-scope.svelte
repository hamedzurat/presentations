<script module lang="ts">
  import type { PresentationTheme } from '#lib/components/presentation/presentation-theme.js';

  export const slideTheme: Partial<PresentationTheme> = {
    pattern: 'checkerboard',
  };
</script>

<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import type { Color } from '#lib/utils.ts';

  const excludedItems: readonly {
    title: string;
    reason: string;
    cardColor: Color;
  }[] = [
    {
      title: 'Examiner Consistency / Ranking Reports',
      reason:
        'Examiners’ association will boycott scanning if built; statistically invalid across non-comparable student bundles. Requires separate Academic Committee + association approval.',
      cardColor: 'red',
    },
    {
      title: 'Automated AI Grading of Written Answers',
      reason:
        'Bangla handwriting grading remains a research problem. This project includes a feasibility report, not a production system.',
      cardColor: 'white',
    },
    {
      title: 'Cloud Compute, Internet & Remote Access',
      reason:
        'Strictly prohibited by Legal Adviser; scripts and images are court evidence that cannot leave board premises.',
      cardColor: 'yellow',
    },
    {
      title: 'Student Self-Service Script Copies',
      reason: 'Raised in passing only; outside current contract, budget, and legal privacy clearance.',
      cardColor: 'white',
    },
    {
      title: 'Photo-Matching for Impersonation Detection',
      reason: 'Not approved. Biometric matching is outside the re-scrutiny scope.',
      cardColor: 'cyan',
    },
    {
      title: 'Direct Automatic Result Tabulation',
      reason:
        'Not approved because incorrect tabulation could harm the board’s reputation. Outside re-scrutiny verification.',
      cardColor: 'bright-white',
    },
  ];
</script>

<div
  class="grid h-full min-h-0 grid-cols-1 gap-4 overflow-y-auto pr-1 pb-1 text-[18pt] sm:grid-cols-12 sm:grid-rows-6 sm:overflow-visible sm:p-0"
>
  {#each excludedItems as item (item.title)}
    <Card.Root
      color={item.cardColor}
      class="h-full min-h-0 justify-center p-4 text-center sm:col-span-4 sm:row-span-3 sm:p-5"
    >
      <Card.Header class="pb-0">
        <Card.Title class="text-[1em] leading-snug sm:text-[1.125em]">{item.title}</Card.Title>
      </Card.Header>
      <Card.Content class="min-h-0 overflow-auto">
        <p class="text-[1em] leading-relaxed sm:text-[1em]">{item.reason}</p>
      </Card.Content>
    </Card.Root>
  {/each}
</div>
