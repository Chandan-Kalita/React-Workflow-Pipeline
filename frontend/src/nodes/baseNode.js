// baseNode.js

import {Handle} from 'reactflow';
import {getNodeConfig} from './nodeConfig';

// `customInput-1-value` -> `value`
const handleLabel = (handleId = '') => handleId.split('-').slice(2).join('-');

export const BaseNode = ({
  type,
  title,
  subtitle,
  handles = [],
  children,
  className = '',
}) => {
  const {label, icon: Icon, accent} = getNodeConfig(type);

  return (
    <div
      className={`vs-node w-[240px] rounded-xl border border-line bg-surface shadow-node ${className}`}
    >
      <div
        className="flex items-center gap-2 rounded-t-xl border-b border-line px-3 py-2"
        style={{backgroundColor: `${accent}14`}}
      >
        <span
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md"
          style={{backgroundColor: `${accent}26`, color: accent}}
        >
          <Icon size={14} />
        </span>
        <span className="text-[13px] font-semibold text-slate-100">
          {title ?? label}
        </span>
        {subtitle && (
          <span className="ml-auto truncate text-[11px] text-muted">{subtitle}</span>
        )}
      </div>

      <div className="space-y-3 px-3 py-3">{children}</div>

      {handles.map((handle) => (
        <Handle
          key={handle.id}
          {...handle}
          title={handleLabel(handle.id)}
          style={{
            ...(handle.type === 'source' ? {backgroundColor: accent} : {}),
            ...handle.style,
          }}
        />
      ))}
    </div>
  );
};
