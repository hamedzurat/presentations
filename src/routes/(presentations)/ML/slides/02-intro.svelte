<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
</script>

<div class="grid h-full min-h-0 grid-cols-1 gap-4 sm:grid-cols-12 sm:grid-rows-6">
  <Card.Root color="white" class="h-full min-h-0 justify-center p-4 sm:col-span-12 sm:row-span-2 sm:p-6">
    <Card.Content>
      <p class="text-sm sm:text-lg">
        Malware analysts often get programs with no source code. Tools like Ghidra turn them into C-like code, but that
        code is hard to read. Analysts spend hours guessing what each part does. Current AI models help only in part,
        and they often get stuck. Esperware makes this code easier to read, so analysts can understand a suspicious
        program faster. We train it with a pipeline of AI agents, then test it by fine-tuning Qwen3.8-27B.
      </p>
    </Card.Content>
  </Card.Root>
  <Card.Root color="cyan" class="h-full min-h-0 justify-center p-4 sm:col-span-4 sm:row-span-4 sm:p-5">
    <Card.Header><Card.Title>What we are doing</Card.Title></Card.Header>
    <Card.Content>
      <p>
        A multi-agent pipeline generates training data with STaR-style hints. We aim to handle inlining and AVX code,
        and to improve type, name, and struct recovery.
      </p>
    </Card.Content>
  </Card.Root>
  <Card.Root color="yellow" class="h-full min-h-0 justify-center p-4 sm:col-span-4 sm:row-span-4 sm:p-5">
    <Card.Header><Card.Title>What others have done</Card.Title></Card.Header>
    <Card.Content>
      <p>
        Prior work improves readability, naming, and recompilation, but results are still modest. None handled inlining
        or AVX code.
      </p>
    </Card.Content>
  </Card.Root>
  <Card.Root color="blue" class="h-full min-h-0 justify-center p-4 sm:col-span-4 sm:row-span-4 sm:p-5">
    <Card.Header><Card.Title>What we have achieved so far</Card.Title></Card.Header>
    <Card.Content>
      <p>We analyzed where Ghidra fails and designed the pipeline. No experimental results yet.</p>
    </Card.Content>
  </Card.Root>
</div>
