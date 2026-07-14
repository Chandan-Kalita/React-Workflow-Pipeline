// delayNode.js

import {useState} from 'react';
import {Position} from 'reactflow';
import {BaseNode} from './baseNode';

export const DelayNode = ({id, data}) => {
  const [delayMs, setDelayMs] = useState(data?.delayMs || 0);

  const handleDelayChange = (e) => {
    setDelayMs(e.target.value);
  };

  return (
    <BaseNode title={"Delay"} handles={[
      {type: "target", position: Position.Left, id: `${id}-input`},
      {type: "source", position: Position.Right, id: `${id}-output`},
    ]}>
      <div>
        <label>
          Delay (ms):
          <input type="number" value={delayMs} onChange={handleDelayChange} />
        </label>
      </div>
    </BaseNode>
  );
}
