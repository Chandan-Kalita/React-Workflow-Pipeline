// apiRequestNode.js

import {useEffect} from 'react';
import {Position} from 'reactflow';
import {BaseNode} from './baseNode';
import {SelectField, TextField} from '../components/fields';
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
    <BaseNode type="apiRequest" subtitle={data.method ?? 'GET'} handles={[
      {type: "target", position: Position.Left, id: `${id}-trigger`},
      {type: "source", position: Position.Right, id: `${id}-response`},
    ]}>
      <TextField
        label="URL"
        placeholder="https://api.example.com"
        value={data.url ?? ''}
        onChange={handleUrlChange}
      />
      <SelectField
        label="Method"
        value={data.method ?? 'GET'}
        onChange={handleMethodChange}
        options={['GET', 'POST', 'PUT', 'DELETE']}
      />
    </BaseNode>
  );
}
