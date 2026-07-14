// delayNode.js

import {useEffect} from 'react';
import {Position} from 'reactflow';
import {BaseNode} from './baseNode';
import {useStore} from '../store'

export const DelayNode = ({id, data}) => {
  const updateNodeField = useStore((state) => state.updateNodeField);

  useEffect(() => {
    if (data.delayMs === undefined) {
      updateNodeField(id, "delayMs", 0)
    }
  }, [])


  const handleDelayChange = (e) => {
    updateNodeField(id, "delayMs", e.target.value);
  };

  return (
    <BaseNode title={"Delay"} handles={[
      {type: "target", position: Position.Left, id: `${id}-input`},
      {type: "source", position: Position.Right, id: `${id}-output`},
    ]}>
      <div>
        <label>
          Delay (ms):
           <input type="number" value={data.delayMs ?? 0} onChange={handleDelayChange} />
        </label>
      </div>
    </BaseNode>
  );
}
