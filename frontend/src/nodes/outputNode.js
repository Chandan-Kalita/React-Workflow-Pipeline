// outputNode.js

import {useEffect} from 'react';
import {Position} from 'reactflow';
import {BaseNode} from './baseNode';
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
    <BaseNode title={"Output"} handles={[{type: "target", position: Position.Left, id: `${id}-value`}]}>
      <div>
        <label>
          Name:
          <input
            type="text"
            value={data.name ?? id.replace('customOutput-', 'output_')}
            onChange={handleNameChange}
          />
        </label>
        <label>
          Type:
           <select value={data.outputType ?? 'Text'} onChange={handleTypeChange}>
            <option value="Text">Text</option>
            <option value="File">Image</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
}
