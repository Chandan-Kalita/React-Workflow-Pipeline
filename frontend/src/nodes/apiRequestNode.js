// apiRequestNode.js

import {useEffect} from 'react';
import {Position} from 'reactflow';
import {BaseNode} from './baseNode';
import {useStore} from '../store'

export const ApiRequestNode = ({id, data}) => {
  const updateNodeField = useStore((state) => state.updateNodeField);

  useEffect(() => {
    if (data.url === undefined) {
      updateNodeField(id, "url", '')
    }
    if (data.method === undefined) {
      updateNodeField(id, "method", 'GET')
    }
  }, [])


  const handleUrlChange = (e) => {
    updateNodeField(id, "url", e.target.value);
  };

  const handleMethodChange = (e) => {
    updateNodeField(id, "method", e.target.value);
  };

  return (
    <BaseNode title={"API Request"} handles={[
      {type: "target", position: Position.Left, id: `${id}-trigger`},
      {type: "source", position: Position.Right, id: `${id}-response`},
    ]}>
      <div>
        <label>
          URL:
           <input type="text" value={data.url ?? ''} onChange={handleUrlChange} />
        </label>
        <label>
          Method:
           <select value={data.method ?? 'GET'} onChange={handleMethodChange}>
            <option value="GET">GET</option>
            <option value="POST">POST</option>
            <option value="PUT">PUT</option>
            <option value="DELETE">DELETE</option>
          </select>
        </label>
      </div>
    </BaseNode>
  );
}
