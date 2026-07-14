// noteNode.js

import {useState} from 'react';
import {BaseNode} from './baseNode';

export const NoteNode = ({id, data}) => {
  const [note, setNote] = useState(data?.note || '');

  const handleNoteChange = (e) => {
    setNote(e.target.value);
  };

  return (
    <BaseNode title={"Note"} handles={[]}>
      <div>
        <label>
          Note:
          <textarea value={note} onChange={handleNoteChange} />
        </label>
      </div>
    </BaseNode>
  );
}
