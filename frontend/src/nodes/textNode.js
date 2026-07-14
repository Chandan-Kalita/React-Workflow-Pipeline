// textNode.js

import {useRef, useMemo, useEffect} from 'react';
import {Position, useUpdateNodeInternals} from 'reactflow';
import {BaseNode} from './baseNode';
import {TextAreaField} from '../components/fields';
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
      type="text"
      handles={[
        {type: "source", position: Position.Right, id: `${id}-output`},
        ...variables.map((variable, i) => {return {type: "target", position: Position.Left, id: `${id}-${variable}`, style: {top: `${(100 * (i + 1)) / (variables.length + 1)}%`}}})
      ]}
    >
      <TextAreaField
        label="Text"
        ref={textareaRef}
        rows={1}
        className="min-h-[52px] overflow-hidden font-mono text-[11px]"
        value={data?.text ?? '{{input}}'}
        onChange={handleTextChange}
      />

      {variables.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {variables.map((variable) => (
            <span
              key={variable}
              className="rounded border border-accent/40 bg-accent/10 px-1.5 py-0.5 font-mono text-[10px] text-indigo-300"
            >
              {variable}
            </span>
          ))}
        </div>
      )}
    </BaseNode>
  );
}
