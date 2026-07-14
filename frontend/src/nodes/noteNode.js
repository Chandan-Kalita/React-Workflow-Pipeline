// noteNode.js

import {useEffect} from 'react';
import {BaseNode} from './baseNode';
import {TextAreaField} from '../components/fields';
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
    <BaseNode type="note" handles={[]} className="border-amber-300/30 bg-amber-300/[0.06]">
      <TextAreaField
        label="Note"
        rows={4}
        placeholder="Jot something down…"
        className="border-amber-300/20 bg-amber-300/[0.04] text-amber-50 focus:border-amber-300 focus:ring-amber-300"
        value={data.note ?? ''}
        onChange={handleNoteChange}
      />
    </BaseNode>
  );
}
