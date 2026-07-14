// draggableNode.js

import {getNodeConfig} from './nodes/nodeConfig';

export const DraggableNode = ({type}) => {
  const {label, icon: Icon, accent} = getNodeConfig(type);

  const onDragStart = (event, nodeType) => {
    const appData = {nodeType}
    event.target.style.cursor = 'grabbing';
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className={`${type} flex cursor-grab items-center gap-2.5 rounded-lg border border-line bg-surface px-2.5 py-2 shadow-chip transition-colors hover:border-slate-500 hover:bg-surface-raised active:cursor-grabbing`}
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = 'grab')}
      draggable
    >
      <span
        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md"
        style={{backgroundColor: `${accent}1F`, color: accent}}
      >
        <Icon size={15} />
      </span>
      <span className="text-xs font-medium text-slate-200">{label}</span>
    </div>
  );
};
