'use client';

import { Hand, Layers, SlidersHorizontal } from 'lucide-react';
import { useState, type JSX } from 'react';
import type {
  MicroInteractionSandboxSpec,
  SandboxNode,
  SandboxNodeId,
} from '../domain/projectsTypes';

interface MicroInteractionSandboxProps {
  readonly spec: MicroInteractionSandboxSpec;
}

function getNodeIcon(id: SandboxNodeId): JSX.Element {
  if (id === 'elastic-spring') return <Hand className="w-6 h-6" aria-hidden="true" />;
  if (id === 'damped-motion') return <Layers className="w-6 h-6" aria-hidden="true" />;
  return <SlidersHorizontal className="w-6 h-6" aria-hidden="true" />;
}

function getNodeStyle(node: SandboxNode, isActive: boolean): string {
  const ring = isActive
    ? 'ring-2 ring-primary ring-offset-2 ring-offset-surface-container-lowest'
    : '';
  if (node.tone === 'primary') {
    return `w-16 h-16 rounded-xl bg-primary text-on-primary flex items-center justify-center shadow-lg transition-all duration-300 motion-reduce:transition-none cursor-pointer atelier-pressable ${ring}`;
  }
  if (node.tone === 'secondary') {
    return `w-16 h-16 rounded-xl bg-secondary-container text-on-secondary-container flex items-center justify-center shadow-md hover:rotate-3 motion-reduce:hover:rotate-0 transition-transform duration-200 motion-reduce:transition-none cursor-pointer atelier-pressable ${ring}`;
  }
  return `w-16 h-16 rounded-xl bg-surface-container-high text-primary flex items-center justify-center shadow-md hover:-translate-y-1 motion-reduce:hover:translate-y-0 transition-transform duration-200 motion-reduce:transition-none cursor-pointer atelier-pressable ${ring}`;
}

export default function MicroInteractionSandbox({
  spec,
}: MicroInteractionSandboxProps): JSX.Element {
  const [selectedNode, setSelectedNode] = useState<SandboxNode | null>(null);

  return (
    <div className="bg-surface-container-lowest rounded-xl p-6 flex flex-col justify-between min-h-56 border border-outline-variant/25">
      <div className="flex justify-between items-center gap-2 mb-3">
        <span className="font-mono text-xs text-outline uppercase tracking-wider">
          {spec.title}
        </span>
        <span className="font-mono text-xs text-secondary">{spec.badge}</span>
      </div>

      <div className="flex items-center justify-around py-4 gap-3">
        {spec.nodes.map((node) => {
          const isActive = selectedNode?.id === node.id;
          return (
            <div key={node.id} className="flex flex-col items-center gap-2">
              <button
                type="button"
                aria-pressed={isActive}
                aria-label={`Probar nodo ${node.label}`}
                onClick={() => setSelectedNode(node)}
                className={getNodeStyle(node, isActive)}
              >
                {getNodeIcon(node.id)}
              </button>
              <span className="font-mono text-xs text-outline text-center">{node.label}</span>
            </div>
          );
        })}
      </div>

      <p aria-live="polite" className="font-mono text-xs text-outline text-center leading-relaxed">
        {selectedNode ? `${selectedNode.label}: ${selectedNode.description}` : spec.caption}
      </p>
    </div>
  );
}
