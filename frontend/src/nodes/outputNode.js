// outputNode.js

import {useEffect} from 'react';
import {Position} from 'reactflow';
import {BaseNode} from './baseNode';
import {SelectField, TextField} from '../components/fields';
import {useStore} from '../store'

export const OutputNode = ({id, data}) => {
  const updateNodeField = useStore((state) => state.updateNodeField);

  useEffect(() => {
    if (data.name === undefined) {
      updateNodeField(id, "name", id.replace('customOutput-', 'output_'))
    }
    if (data.outputType === undefined) {
      updateNodeField(id, "outputType", 'Text')
    }
  }, [])


  const handleNameChange = (e) => {
    updateNodeField(id, "name", e.target.value)
  };

  const handleTypeChange = (e) => {
    updateNodeField(id, "outputType", e.target.value)
  };

  return (
    <BaseNode type="customOutput" handles={[{type: "target", position: Position.Left, id: `${id}-value`}]}>
      <TextField
        label="Name"
        value={data.name ?? id.replace('customOutput-', 'output_')}
        onChange={handleNameChange}
      />
      <SelectField
        label="Type"
        value={data.outputType ?? 'Text'}
        onChange={handleTypeChange}
        options={[{value: 'Text', label: 'Text'}, {value: 'File', label: 'Image'}]}
      />
    </BaseNode>
  );
}
