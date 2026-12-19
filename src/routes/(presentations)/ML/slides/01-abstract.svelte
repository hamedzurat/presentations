<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
</script>

<div class="grid h-full min-h-0 grid-cols-1 gap-4 sm:grid-cols-12 sm:grid-rows-6">
  <Card.Root color="white" class="h-full min-h-0 justify-center p-4 sm:col-span-12 sm:row-span-6 sm:p-10">
    <Card.Header class="space-y-6">
      <Card.Title class="text-3xl font-black tracking-tight sm:text-6xl">Esperware</Card.Title>
      <Card.Description class="text-xl leading-snug font-semibold sm:text-4xl">
        Can an LLM make Ghidra pseudocode readable without losing correctness?
      </Card.Description>
    </Card.Header>
    <Card.Content>
      <p class="text-base sm:text-2xl">
        Esperware uses a multi-agent pipeline to generate training data. The data is used to LoRA fine-tune Qwen3.8-27B.
        The fine-tuned model runs a master–slave loop at inference.
      </p>
    </Card.Content>
  </Card.Root>
</div>
