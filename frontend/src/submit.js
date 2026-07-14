// submit.js
import {useStore} from './store'
export const SubmitButton = () => {
    const nodes = useStore((state) => state.nodes);
    const edges = useStore((state) => state.edges);
    const url = "http://localhost:8000/pipelines/parse"
    const handleSubmit = async (e) => {
        e.preventDefault();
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
        const res = await fetch(url, {
            method: "POST",
            body: JSON.stringify(data),
            headers: {
                'Content-Type': 'application/json',
            }
        })
        if (!res.ok) {
            window.alert(`Something went wrong. ${await res.text()}`)
        }
        const response_data = await res.json();
        window.alert(`Number of nodes: ${response_data.num_nodes}, Number of edges: ${response_data.num_edges}, Is DAF: ${response_data.is_dag}`)

    }

    return (
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <button onClick={handleSubmit} type='button'>Submit</button>
        </div>
    );
}
