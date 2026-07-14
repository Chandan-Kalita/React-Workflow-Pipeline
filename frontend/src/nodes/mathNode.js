// mathNode.js

import {useEffect} from 'react';
import {Position} from 'reactflow';
import {BaseNode} from './baseNode';
import {SelectField} from '../components/fields';
import {useStore} from '../store'

export const MathNode = ({id, data}) => {
  const updateNodeField = useStore((state) => state.updateNodeField);

  useEffect(() => {
    if (data.operator === undefined) {
      updateNodeField(id, "operator", '+')
    }
  }, [])


  const handleOperatorChange = (e) => {
    updateNodeField(id, "operator", e.target.value);
  };

  return (
    <BaseNode type="math" handles={[
      {type: "target", position: Position.Left, id: `${id}-a`, style: {top: `${100/3}%`}},
      {type: "target", position: Position.Left, id: `${id}-b`, style: {top: `${200/3}%`}},
      {type: "source", position: Position.Right, id: `${id}-result`},
    ]}>
      <SelectField
        label="Operator"
        value={data.operator ?? '+'}
        onChange={handleOperatorChange}
        options={[
          {value: '+', label: '+  Add'},
          {value: '-', label: '−  Subtract'},
          {value: '*', label: '×  Multiply'},
          {value: '/', label: '÷  Divide'},
        ]}
      />
    </BaseNode>
  );
}
