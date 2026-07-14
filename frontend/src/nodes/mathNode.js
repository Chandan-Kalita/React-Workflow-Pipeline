// mathNode.js

import {useState} from 'react';
import {Position} from 'reactflow';
import {BaseNode} from './baseNode';

export const MathNode = ({id, data}) => {
  const [operator, setOperator] = useState(data?.operator || '+');

  const handleOperatorChange = (e) => {
    setOperator(e.target.value);
  };

  return (
    <BaseNode title={"Math"} handles={[
      {type: "target", position: Position.Left, id: `${id}-a`, style: {top: `${100/3}%`}},
      {type: "target", position: Position.Left, id: `${id}-b`, style: {top: `${200/3}%`}},
      {type: "source", position: Position.Right, id: `${id}-result`},
    ]}>
      <div>
        <label>
          Operator:
          <select value={operator} onChange={handleOperatorChange}>
            <option value="+">+</option>
            <option value="-">−</option>
            <option value="*">×</option>
            <option value="/">÷</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
}
