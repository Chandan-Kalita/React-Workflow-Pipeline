// nodeConfig.js
// One registry per node type: label, icon and accent colour.
// Consumed by the toolbar chips, the node headers and the minimap so a chip
// always looks like the node it drops.

import {
  Brain,
  Filter,
  Globe,
  LogIn,
  LogOut,
  Sigma,
  StickyNote,
  Timer,
  Type,
} from 'lucide-react';

// Accents are hex rather than Tailwind classes so they can be applied to
// dynamic surfaces (ReactFlow's minimap, handle rings) without a safelist.
export const NODE_CONFIG = {
  customInput: {label: 'Input', icon: LogIn, accent: '#22D3EE'},
  customOutput: {label: 'Output', icon: LogOut, accent: '#34D399'},
  llm: {label: 'LLM', icon: Brain, accent: '#A78BFA'},
  text: {label: 'Text', icon: Type, accent: '#6366F1'},
  math: {label: 'Math', icon: Sigma, accent: '#F472B6'},
  filter: {label: 'Filter', icon: Filter, accent: '#FBBF24'},
  delay: {label: 'Delay', icon: Timer, accent: '#FB923C'},
  apiRequest: {label: 'API Request', icon: Globe, accent: '#38BDF8'},
  note: {label: 'Note', icon: StickyNote, accent: '#FDE047'},
};

export const TOOLBAR_GROUPS = [
  {title: 'Input / Output', types: ['customInput', 'customOutput']},
  {title: 'AI & Text', types: ['llm', 'text']},
  {title: 'Logic', types: ['math', 'filter', 'delay']},
  {title: 'Utilities', types: ['apiRequest', 'note']},
];

export const getNodeConfig = (type) =>
  NODE_CONFIG[type] ?? {label: type, icon: Type, accent: '#6366F1'};
