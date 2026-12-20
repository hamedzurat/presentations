<script lang="ts">
  import FlowDiagram from '#lib/components/presentation/flow-diagram.svelte';
  import type { FlowEdge, FlowNode } from '#lib/components/presentation/flow-diagram.types.js';
  import * as Card from '#lib/components/ui/card/index.js';

  const nodes: FlowNode[] = [
    { id: 'SRC', label: 'Original source code', color: 'cyan' },
    { id: 'COMP', label: 'Compile once' },
    { id: 'U', label: 'Unstripped binary and DWARF' },
    { id: 'S', label: 'Stripped copy' },
    { id: 'P', label: 'Partial Ghidra state' },
    { id: 'A1', label: 'Agent 1: Hypothesis generator', color: 'blue' },
    { id: 'Q', label: 'Questions and hypotheses' },
    { id: 'A2', label: 'Agent 2: Blind investigator', color: 'magenta' },
    { id: 'MCP', label: 'Ghidra MCP', color: 'yellow' },
    { id: 'DEC', label: 'Investigation successful?', decision: true },
    { id: 'H', label: 'Progressive hints', color: 'yellow' },
    { id: 'HUMAN', label: 'Human guidance', color: 'red' },
    { id: 'A3', label: 'Agent 3: Trajectory validator', color: 'green' },
    { id: 'V', label: 'Valid?', decision: true },
    { id: 'R', label: 'Reject or repair', color: 'red' },
    { id: 'A4', label: 'Agent 4: Dataset formatter', color: 'yellow' },
    { id: 'DS', label: 'Verified Qwen training conversations', color: 'green' },
  ];
  const edges: FlowEdge[] = [
    { from: 'SRC', to: 'COMP' },
    { from: 'COMP', to: 'U' },
    { from: 'U', to: 'S' },
    { from: 'P', to: 'A1' },
    { from: 'SRC', to: 'A1' },
    { from: 'U', to: 'A1' },
    { from: 'A1', to: 'Q' },
    { from: 'Q', to: 'A2' },
    { from: 'S', to: 'MCP' },
    { from: 'MCP', to: 'A2' },
    { from: 'A2', to: 'MCP' },
    { from: 'A2', to: 'DEC' },
    { from: 'DEC', to: 'H', label: 'No' },
    { from: 'H', to: 'A2' },
    { from: 'H', to: 'HUMAN', label: 'Repeated failure' },
    { from: 'HUMAN', to: 'A2' },
    { from: 'DEC', to: 'A3', label: 'Yes' },
    { from: 'U', to: 'A3' },
    { from: 'SRC', to: 'A3' },
    { from: 'A3', to: 'V' },
    { from: 'V', to: 'R', label: 'No' },
    { from: 'V', to: 'A4', label: 'Yes' },
    { from: 'A4', to: 'DS' },
  ];
</script>

<Card.Root color="white" class="h-full min-h-0 overflow-hidden p-0">
  <FlowDiagram {nodes} {edges} />
</Card.Root>
