// toolbar.js

import { DraggableNode } from './draggableNode';
import { TOOLBAR_GROUPS } from './nodes/nodeConfig';

export const PipelineToolbar = () => {
    return (
        <aside className="flex w-56 shrink-0 flex-col overflow-y-auto border-r border-line bg-canvas p-3">
            <p className="mb-3 px-1 text-[10px] font-semibold uppercase tracking-widest text-muted">
                Nodes
            </p>

            <div className="space-y-5">
                {TOOLBAR_GROUPS.map((group) => (
                    <div key={group.title}>
                        <p className="mb-2 px-1 text-[10px] font-medium uppercase tracking-wide text-muted/70">
                            {group.title}
                        </p>
                        <div className="space-y-1.5">
                            {group.types.map((type) => (
                                <DraggableNode key={type} type={type} />
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            <p className="mt-6 px-1 text-[10px] leading-relaxed text-muted/60">
                Drag a node onto the canvas to add it.
            </p>
        </aside>
    );
};
