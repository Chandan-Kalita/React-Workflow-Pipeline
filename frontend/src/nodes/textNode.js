// textNode.js

import {useRef, useMemo, useEffect} from 'react';
import {Position, useUpdateNodeInternals, upda} from 'reactflow';
import {BaseNode} from './baseNode';
import {useStore} from '../store'

const extractVariables = (text) => {
  return [...new Set(
    [...text.matchAll(/\{\{\s*([A-Za-z_$][A-Za-z0-9_$]*)\s*\}\}/g)].map(m => m[1])
  )];

}

export const TextNode = ({id, data}) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const removeStaleEdges = useStore((state) => state.removeStaleEdges);
  const textareaRef = useRef(null)
  const updateNodeInternals = useUpdateNodeInternals();


  useEffect(() => {
    if (data.text === undefined) {
      updateNodeField(id, "text", '{{input}}')
    }
  }, [])

  const variables = useMemo(() => extractVariables(data?.text ?? '{{input}}'), [data?.text])

  const adjustTextareaHeight = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }

  const handleTextChange = (e) => {

    updateNodeField(id, "text", e.target.value);

    adjustTextareaHeight();

  };
  useEffect(() => {
    updateNodeInternals(id)
    const validHandleIds = [`${id}-output`, ...variables.map(v => `${id}-${v}`)];
    removeStaleEdges(id, validHandleIds);

  }, [variables])

  useEffect(() => {
    adjustTextareaHeight()
  }, [])

  return (
    <BaseNode
      title={"Text"} style={{height: `fit-content`}}
      handles={[
        {type: "source", position: Position.Right, id: `${id}-output`},
        ...variables.map((variable, i) => {return {type: "target", position: Position.Left, id: `${id}-${variable}`, style: {top: `${(100 * (i + 1)) / (variables.length + 1)}%`}}})
      ]}
    >
      <div>
        <label>
          Text:
          <textarea ref={textareaRef} value={data?.text ?? '{{input}}'} onChange={handleTextChange} />
        </label>
      </div>
    </BaseNode>
  );
}
