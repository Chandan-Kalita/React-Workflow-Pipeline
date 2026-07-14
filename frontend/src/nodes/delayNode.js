// delayNode.js

import {useEffect} from 'react';
import {Position} from 'reactflow';
import {BaseNode} from './baseNode';
import {NumberField} from '../components/fields';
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
    <BaseNode type="delay" handles={[
      {type: "target", position: Position.Left, id: `${id}-input`},
      {type: "source", position: Position.Right, id: `${id}-output`},
    ]}>
      <NumberField
        label="Delay (ms)"
        min={0}
        value={data.delayMs ?? 0}
        onChange={handleDelayChange}
      />
    </BaseNode>
  );
}
