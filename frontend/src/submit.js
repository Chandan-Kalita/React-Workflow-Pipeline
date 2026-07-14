// submit.js
import {useState} from 'react'
import {AlertTriangle, CheckCircle2, Loader2, Play, X, XCircle} from 'lucide-react'
import {useStore} from './store'

const url = "http://localhost:8000/pipelines/parse"

const ResultToast = ({result, onDismiss}) => {
    const isError = result.status === 'error';
    const isDag = result.is_dag;

    return (
        <div className="animate-toast-in fixed bottom-6 right-6 z-50 w-80 rounded-xl border border-line bg-surface p-4 shadow-node">
            <div className="flex items-start gap-3">
                <span className={isError ? 'text-rose-400' : 'text-emerald-400'}>
                    {isError ? <AlertTriangle size={18} /> : <CheckCircle2 size={18} />}
                </span>

                <div className="flex-1">
                    <p className="text-sm font-semibold text-slate-100">
                        {isError ? 'Submission failed' : 'Pipeline parsed'}
                    </p>

                    {isError ? (
                        <p className="mt-1 break-words text-xs leading-relaxed text-muted">
                            {result.message}
                        </p>
                    ) : (
                        <>
                            <div className="mt-2 flex gap-4 text-xs text-muted">
                                <span>
                                    <span className="font-semibold text-slate-200">{result.num_nodes}</span> nodes
                                </span>
                                <span>
                                    <span className="font-semibold text-slate-200">{result.num_edges}</span> edges
                                </span>
                            </div>
                            <span
                                className={`mt-2 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${
                                    isDag
                                        ? 'bg-emerald-400/10 text-emerald-300'
                                        : 'bg-rose-400/10 text-rose-300'
                                }`}
                            >
                                {isDag ? <CheckCircle2 size={12} /> : <XCircle size={12} />}
                                {isDag ? 'Valid DAG' : 'Contains a cycle'}
                            </span>
                        </>
                    )}
                </div>

                <button
                    type="button"
                    onClick={onDismiss}
                    aria-label="Dismiss"
                    className="text-muted transition-colors hover:text-slate-200"
                >
                    <X size={15} />
                </button>
            </div>
        </div>
    );
};

export const SubmitButton = () => {
    const nodes = useStore((state) => state.nodes);
    const edges = useStore((state) => state.edges);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [result, setResult] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setResult(null);

        const data = {
            nodes: nodes.map((node) => ({
                id: node.id,
                type: node.type
            })),
            edges: edges.map((edge) => ({
                id: edge.id,
                source: edge.source,
                sourceHandle: edge.sourceHandle,
                target: edge.target,
                targetHandle: edge.targetHandle
            }))
        };

        try {
            const res = await fetch(url, {
                method: "POST",
                body: JSON.stringify(data),
                headers: {
                    'Content-Type': 'application/json',
                }
            })

            if (!res.ok) {
                setResult({status: 'error', message: await res.text()});
                return;
            }

            setResult({status: 'ok', ...(await res.json())});
        } catch (error) {
            setResult({
                status: 'error',
                message: `Could not reach the pipeline service at ${url}. ${error.message}`,
            });
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <>
            <button
                onClick={handleSubmit}
                type='button'
                disabled={isSubmitting}
                className="flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white shadow-chip transition-colors hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
                {isSubmitting ? (
                    <Loader2 size={15} className="animate-spin" />
                ) : (
                    <Play size={15} />
                )}
                {isSubmitting ? 'Submitting…' : 'Submit'}
            </button>

            {result && <ResultToast result={result} onDismiss={() => setResult(null)} />}
        </>
    );
}
