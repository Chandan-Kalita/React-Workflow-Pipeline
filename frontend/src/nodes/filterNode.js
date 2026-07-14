// filterNode.js

import {useEffect} from 'react';
import {Position} from 'reactflow';
import {BaseNode} from './baseNode';
import {SelectField, TextField} from '../components/fields';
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
    <BaseNode type="filter" handles={[
      {type: "target", position: Position.Left, id: `${id}-input`},
      {type: "source", position: Position.Right, id: `${id}-output`},
    ]}>
      <TextField
        label="Condition"
        placeholder="> 10"
        value={data.condition ?? ''}
        onChange={handleConditionChange}
      />
      <SelectField
        label="Data Type"
        value={data.dataType ?? 'Number'}
        onChange={handleDataTypeChange}
        options={['Number', 'Text']}
      />
    </BaseNode>
  );
}
