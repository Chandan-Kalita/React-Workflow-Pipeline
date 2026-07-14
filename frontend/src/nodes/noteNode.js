// noteNode.js

import {useEffect} from 'react';
import {BaseNode} from './baseNode';
import {useStore} from '../store'

export const NoteNode = ({id, data}) => {
  const updateNodeField = useStore((state) => state.updateNodeField);

  useEffect(() => {
    if (data.note === undefined) {
      updateNodeField(id, "note", '')
    }
  }, [])


  const handleNoteChange = (e) => {
    updateNodeField(id, "note", e.target.value);
  };

  return (
    <BaseNode title={"Note"} handles={[]}>
      <div>
        <label>
          Note:
           <textarea value={data.note ?? ''} onChange={handleNoteChange} />
        </label>
      </div>
    </BaseNode>
  );
}
