// fields.js
// Shared form primitives for node bodies. `nodrag` keeps ReactFlow from
// dragging the node while the user is selecting text inside a control.

import {forwardRef} from 'react';

const controlClass =
  'nodrag w-full rounded-md border border-line bg-canvas px-2 py-1.5 text-xs text-slate-100 ' +
  'placeholder:text-muted/70 outline-none transition-colors focus:border-accent ' +
  'focus:ring-1 focus:ring-accent';

const Label = ({children}) => (
  <span className="mb-1 block text-[10px] font-medium uppercase tracking-wide text-muted">
    {children}
  </span>
);

export const TextField = ({label, className = '', ...props}) => (
  <label className="block">
    <Label>{label}</Label>
    <input type="text" className={`${controlClass} ${className}`} {...props} />
  </label>
);

export const NumberField = ({label, className = '', ...props}) => (
  <label className="block">
    <Label>{label}</Label>
    <input type="number" className={`${controlClass} ${className}`} {...props} />
  </label>
);

// `options` accepts plain strings or `{value, label}` pairs for the cases where
// the stored value differs from what's shown (e.g. `File` -> "Image").
export const SelectField = ({label, options = [], className = '', ...props}) => (
  <label className="block">
    <Label>{label}</Label>
    <select className={`${controlClass} cursor-pointer ${className}`} {...props}>
      {options
        .map((option) =>
          typeof option === 'string' ? {value: option, label: option} : option
        )
        .map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
    </select>
  </label>
);

// Ref is forwarded so TextNode can measure the textarea to autogrow it.
export const TextAreaField = forwardRef(({label, className = '', ...props}, ref) => (
  <label className="block">
    <Label>{label}</Label>
    <textarea
      ref={ref}
      className={`${controlClass} resize-none leading-relaxed ${className}`}
      {...props}
    />
  </label>
));
