// filterNode.js

import {useEffect} from 'react';
import {Position} from 'reactflow';
import {BaseNode} from './baseNode';
import {useStore} from '../store'

export const FilterNode = ({id, data}) => {
  const updateNodeField = useStore((state) => state.updateNodeField);

  useEffect(() => {
    if (data.condition === undefined) {
      updateNodeField(id, "condition", '')
    }
    if (data.dataType === undefined) {
      updateNodeField(id, "dataType", 'Number')
    }
  }, [])


  const handleConditionChange = (e) => {
    updateNodeField(id, "condition", e.target.value);
  };

  const handleDataTypeChange = (e) => {
    updateNodeField(id, "dataType", e.target.value);
  };

  return (
    <BaseNode title={"Filter"} handles={[
      {type: "target", position: Position.Left, id: `${id}-input`},
      {type: "source", position: Position.Right, id: `${id}-output`},
    ]}>
      <div>
        <label>
          Condition:
           <input type="text" value={data.condition ?? ''} onChange={handleConditionChange} />
        </label>
        <label>
          Data Type:
           <select value={data.dataType ?? 'Number'} onChange={handleDataTypeChange}>
            <option value="Number">Number</option>
            <option value="Text">Text</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
}
