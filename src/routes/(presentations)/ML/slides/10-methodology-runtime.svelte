<script lang="ts">
  import FlowDiagram from '#lib/components/presentation/flow-diagram.svelte';
  import type { FlowEdge, FlowNode } from '#lib/components/presentation/flow-diagram.types.js';
  import * as Card from '#lib/components/ui/card/index.js';

  const nodes: FlowNode[] = [
    { id: 'A', label: 'Binary', color: 'cyan' },
    { id: 'B', label: 'Ghidra MCP: current pseudocode', color: 'yellow' },
    { id: 'H', label: 'Master: form hypotheses from current pseudocode', color: 'blue' },
    { id: 'S1', label: 'Slave 1: validate and propose', color: 'magenta' },
    { id: 'S2', label: 'Slave 2: validate and propose', color: 'magenta' },
    { id: 'S3', label: 'Slave 3: validate and propose', color: 'magenta' },
    { id: 'D', label: 'Master: decide and apply justified edits in Ghidra', color: 'blue' },
    { id: 'C', label: 'Still improving?', decision: true },
    { id: 'F', label: 'Readable pseudocode', color: 'green' },
  ];
  const edges: FlowEdge[] = [
    { from: 'A', to: 'B' },
    { from: 'B', to: 'H' },
    { from: 'H', to: 'S1', label: 'Hypothesis A' },
    { from: 'H', to: 'S2', label: 'Hypothesis B' },
    { from: 'H', to: 'S3', label: 'Question C' },
    { from: 'S1', to: 'B' },
    { from: 'S2', to: 'B' },
    { from: 'S3', to: 'B' },
    { from: 'S1', to: 'D', label: 'Findings' },
    { from: 'S2', to: 'D', label: 'Findings' },
    { from: 'S3', to: 'D', label: 'Findings' },
    { from: 'D', to: 'C' },
    { from: 'C', to: 'H', label: 'Yes: next round' },
    { from: 'C', to: 'F', label: 'No' },
  ];
</script>

<Card.Root color="white" class="h-full min-h-0 overflow-hidden p-0">
  <FlowDiagram {nodes} {edges} />
</Card.Root>
