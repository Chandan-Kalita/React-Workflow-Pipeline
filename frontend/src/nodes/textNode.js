// textNode.js

import {useRef, useState, useMemo, useEffect} from 'react';
import {Position} from 'reactflow';
import {BaseNode} from './baseNode';

const extractVariables = (text) => {
  return [...new Set(
    [...text.matchAll(/\{\{\s*([A-Za-z_$][A-Za-z0-9_$]*)\s*\}\}/g)].map(m => m[1])
  )];

}

export const TextNode = ({id, data}) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const textareaRef = useRef(null)
  const variables = useMemo(() => extractVariables(currText), [currText])

  const adjustTextareaHeight = () => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }

  const handleTextChange = (e) => {

    setCurrText(e.target.value);

    adjustTextareaHeight();

  };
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
          <textarea ref={textareaRef} value={currText} onChange={handleTextChange} />
        </label>
      </div>
    </BaseNode>
  );
}
