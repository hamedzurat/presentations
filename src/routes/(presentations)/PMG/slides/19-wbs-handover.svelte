<script module lang="ts">
  import type { PresentationTheme } from '#lib/components/presentation/presentation-theme.js';

  export const slideTheme: Partial<PresentationTheme> = { pattern: 'hexagons' };
</script>

<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
</script>

<div
  class="grid h-full min-h-0 auto-rows-[minmax(max-content,1fr)] grid-cols-1 gap-4 overflow-y-auto p-1 lg:grid-cols-[0.85fr_1.15fr]"
>
  <Card.Root color="white" class="min-w-0 p-4">
    <Card.Header class="p-0 pb-3">
      <Card.Title class="text-[22pt] leading-tight">7.0 Testing &amp; User Acceptance Testing</Card.Title>
    </Card.Header>
    <Card.Content class="space-y-4 p-0">
      <section class="space-y-2">
        <h3 class="text-[19pt] leading-tight font-bold">7.1 Quality Assurance &amp; Legal Verification</h3>
        <ul class="space-y-2 text-[18pt] leading-tight">
          <li>7.1.1 Unit, integration, and air-gap security testing</li>
          <li>7.1.2 Audit-trail forensic reconstruction test (3-year court traceability)</li>
        </ul>
      </section>
      <section class="space-y-2">
        <h3 class="text-[19pt] leading-tight font-bold">7.2 User Acceptance Testing</h3>
        <ul class="space-y-2 text-[18pt] leading-tight">
          <li>7.2.1 Clerk workflow usability testing with Re-scrutiny Cell</li>
          <li>7.2.2 Independent accuracy, false-alarm, and miss-rate audit</li>
        </ul>
      </section>
    </Card.Content>
  </Card.Root>
  <Card.Root color="yellow" class="min-w-0 p-4">
    <Card.Header class="p-0 pb-3">
      <Card.Title class="text-[22pt] leading-tight">8.0 Deployment, Documentation, Training &amp; Handover</Card.Title>
    </Card.Header>
    <Card.Content class="space-y-4 p-0">
      <section class="space-y-2">
        <h3 class="text-[19pt] leading-tight font-bold">8.1 Deployment &amp; Operational Trial</h3>
        <ul class="space-y-2 text-[18pt] leading-tight">
          <li>8.1.1 On-premises production installation in locked processing room</li>
          <li>8.1.2 One-subject operational trial during 2028 re-scrutiny window</li>
        </ul>
      </section>
      <section class="space-y-2">
        <h3 class="text-[19pt] leading-tight font-bold">8.2 Documentation &amp; Training</h3>
        <ul class="space-y-2 text-[18pt] leading-tight">
          <li>8.2.1 Non-technical operations manual and model-version register guide</li>
          <li>8.2.2 Hands-on training for 5 re-scrutiny clerks and 4 board IT staff</li>
        </ul>
      </section>
      <section class="space-y-2">
        <h3 class="text-[19pt] leading-tight font-bold">8.3 Project Closure &amp; Handover</h3>
        <ul class="space-y-2 text-[18pt] leading-tight">
          <li>8.3.1 Source code escrow deposit and final asset sign-off</li>
        </ul>
      </section>
    </Card.Content>
  </Card.Root>
</div>
