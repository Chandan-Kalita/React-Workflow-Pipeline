// filterNode.js

import {useState} from 'react';
import {Position} from 'reactflow';
import {BaseNode} from './baseNode';

export const FilterNode = ({id, data}) => {
  const [condition, setCondition] = useState(data?.condition || '');
  const [dataType, setDataType] = useState(data?.dataType || 'Number');

  const handleConditionChange = (e) => {
    setCondition(e.target.value);
  };

  const handleDataTypeChange = (e) => {
    setDataType(e.target.value);
  };

  return (
    <BaseNode title={"Filter"} handles={[
      {type: "target", position: Position.Left, id: `${id}-input`},
      {type: "source", position: Position.Right, id: `${id}-output`},
    ]}>
      <div>
        <label>
          Condition:
          <input type="text" value={condition} onChange={handleConditionChange} />
        </label>
        <label>
          Data Type:
          <select value={dataType} onChange={handleDataTypeChange}>
            <option value="Number">Number</option>
            <option value="Text">Text</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
}
