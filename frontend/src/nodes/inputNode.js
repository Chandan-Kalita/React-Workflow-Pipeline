// inputNode.js

import {useEffect} from 'react';
import {Position} from 'reactflow';
import {BaseNode} from './baseNode';
import {SelectField, TextField} from '../components/fields';
import {useStore} from '../store'


export const InputNode = ({id, data}) => {

  const updateNodeField = useStore((state) => state.updateNodeField);

  useEffect(() => {
    if (data.name === undefined) {
      updateNodeField(id, "name", id.replace('customInput-', 'input_'))
    }
    if (data.inputType === undefined) {
      updateNodeField(id, "inputType", 'Text')
    }
  }, [])


  const handleNameChange = (e) => {
    updateNodeField(id, "name", e.target.value)
  };

  const handleTypeChange = (e) => {
    updateNodeField(id, "inputType", e.target.value)
  };

  return (
    <BaseNode type="customInput" handles={[{type: "source", position: Position.Right, id: `${id}-value`}]}>
      <TextField
        label="Name"
        value={data.name ?? id.replace('customInput-', 'input_')}
        onChange={handleNameChange}
      />
      <SelectField
        label="Type"
        value={data.inputType ?? 'Text'}
        onChange={handleTypeChange}
        options={['Text', 'File']}
      />
    </BaseNode>
  );
}
