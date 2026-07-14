// llmNode.js

import {Position} from 'reactflow';
import {BaseNode} from './baseNode';

export const LLMNode = ({id, data}) => {

  return (
    <BaseNode type="llm" handles={[
      {type: "target", position: Position.Left, id: `${id}-system`, style: {top: `${100 / 3}%`}},
      {type: "target", position: Position.Left, id: `${id}-prompt`, style: {top: `${200 / 3}%`}},
      {type: "source", position: Position.Right, id: `${id}-response`},
    ]}>
      <div className="flex items-center justify-between text-[11px]">
        <div className="space-y-1 text-muted">
          <div>system</div>
          <div>prompt</div>
        </div>
        <div className="text-slate-300">response</div>
      </div>
    </BaseNode>
  );
}
