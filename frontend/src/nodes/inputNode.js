// inputNode.js

import {useEffect} from 'react';
import {Position} from 'reactflow';
import {BaseNode} from './baseNode';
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
    <BaseNode title={"Input"} handles={[{type: "source", position: Position.Right, id: `${id}-value`}]}>
      <div>
        <label>
          Name:
          <input
            type="text"
            value={data.name ?? id.replace('customInput-', 'input_')}
            onChange={handleNameChange}
          />
        </label>
        <label>
          Type:
          <select value={data.inputType ?? 'Text'} onChange={handleTypeChange}>
            <option value="Text">Text</option>
            <option value="File">File</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
}
