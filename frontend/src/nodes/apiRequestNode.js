// apiRequestNode.js

import {useState} from 'react';
import {Position} from 'reactflow';
import {BaseNode} from './baseNode';

export const ApiRequestNode = ({id, data}) => {
  const [url, setUrl] = useState(data?.url || '');
  const [method, setMethod] = useState(data?.method || 'GET');

  const handleUrlChange = (e) => {
    setUrl(e.target.value);
  };

  const handleMethodChange = (e) => {
    setMethod(e.target.value);
  };

  return (
    <BaseNode title={"API Request"} handles={[
      {type: "target", position: Position.Left, id: `${id}-trigger`},
      {type: "source", position: Position.Right, id: `${id}-response`},
    ]}>
      <div>
        <label>
          URL:
          <input type="text" value={url} onChange={handleUrlChange} />
        </label>
        <label>
          Method:
          <select value={method} onChange={handleMethodChange}>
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
