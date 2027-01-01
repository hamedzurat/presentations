<script lang="ts">
  import Badge from '#lib/components/ui/badge/badge.svelte';
  import * as Card from '#lib/components/ui/card/index.js';
  import { CodeBlock } from '#lib/components/ui/code-block/index.js';

  const ghidraOutput = `#include "../types.h"

/* @004016e0 */
float FUN_004016e0(long param_1,long param_2,ulong param_3)

{
  ulong uVar1;
  ulong uVar2;
  ulong uVar3;
  float fVar4;
  
  if (param_3 == 0) {
    return 0.0;
  }
  uVar1 = (ulong)((uint)param_3 & 3);
  if (param_3 < 4) {
    fVar4 = 0.0;
    uVar2 = 0;
  }
  else {
    fVar4 = 0.0;
    uVar2 = 0;
    do {
      fVar4 = fVar4 + *(float *)(param_1 + uVar2 * 4) * *(float *)(param_2 + uVar2 * 4) +
              *(float *)(param_1 + 4 + uVar2 * 4) * *(float *)(param_2 + 4 + uVar2 * 4) +
              *(float *)(param_1 + 8 + uVar2 * 4) * *(float *)(param_2 + 8 + uVar2 * 4) +
              *(float *)(param_1 + 0xc + uVar2 * 4) * *(float *)(param_2 + 0xc + uVar2 * 4);
      uVar2 = uVar2 + 4;
    } while ((param_3 & 0xfffffffffffffffc) != uVar2);
    if (uVar1 == 0) {
      return fVar4;
    }
  }
  uVar3 = 0;
  do {
    fVar4 = fVar4 + *(float *)(param_1 + uVar2 * 4 + uVar3 * 4) *
                    *(float *)(param_2 + uVar2 * 4 + uVar3 * 4);
    uVar3 = uVar3 + 1;
  } while (uVar1 != uVar3);
  return fVar4;
}`;

  const readableCode = `float dot_f32(const float *left, const float *right, size_t count) {
  float sum = 0.0f;
  for (size_t i = 0; i < count; ++i)
    sum += left[i] * right[i];
  return sum;
}`;
</script>

<div class="flex h-full min-h-0 flex-col gap-3 overflow-y-auto">
  <Card.Root color="yellow" class="flex shrink-0 flex-col gap-2 p-3 sm:p-4">
    <Card.Header><Card.Title>Human readable</Card.Title></Card.Header>
    <Card.Content>
      <CodeBlock
        color="black"
        headerColor="cyan"
        title="dot_product.c"
        lang="c"
        code={readableCode}
        theme="github-dark"
        themes={['github-dark']}
        langs={['c']}
        numbered
        class="max-w-full"
      />
    </Card.Content>
  </Card.Root>
  <Card.Root color="cyan" class="flex shrink-0 flex-col gap-2 p-3 sm:p-4">
    <Card.Header class="flex flex-row items-center gap-3">
      <Card.Title>Ghidra output</Card.Title>
      <Badge color="yellow" class="font-mono text-sm font-bold">-O2 -mavx512f -mprefer-vector-width=512</Badge>
    </Card.Header>
    <Card.Content>
      <CodeBlock
        color="black"
        headerColor="blue"
        title="FUN_004016e0.c"
        lang="c"
        code={ghidraOutput}
        theme="github-dark"
        themes={['github-dark']}
        langs={['c']}
        numbered
        class="max-w-full"
      />
    </Card.Content>
  </Card.Root>
</div>
