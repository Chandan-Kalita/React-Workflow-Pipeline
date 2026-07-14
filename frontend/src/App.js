import { Workflow } from 'lucide-react';
import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { SubmitButton } from './submit';

function App() {
  return (
    <div className="flex h-screen flex-col bg-canvas">
      <header className="flex shrink-0 items-center justify-between border-b border-line px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/15 text-accent">
            <Workflow size={17} />
          </span>
          <div>
            <h1 className="text-sm font-semibold text-slate-100">Pipeline Builder</h1>
            <p className="text-[11px] text-muted">Compose, connect and validate your flow</p>
          </div>
        </div>

        <SubmitButton />
      </header>

      <div className="flex min-h-0 flex-1">
        <PipelineToolbar />
        <main className="min-w-0 flex-1">
          <PipelineUI />
        </main>
      </div>
    </div>
  );
}

export default App;
