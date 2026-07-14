
from fastapi import FastAPI,Body
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware


class Node(BaseModel):
    id: str
    type: str

class Edge(BaseModel):
    id: str
    source: str
    sourceHandle: str
    target: str
    targetHandle: str


class Workflow(BaseModel):
    nodes: list[Node]
    edges: list[Edge]


app = FastAPI()
origins = [
    "http://localhost",
    "http://localhost:3000",
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}



def _check_is_dag(pipeline: Workflow):
    adjacency_list = {}
    for node in pipeline.nodes:
        adjacency_list[node.id] = []
    for edge in pipeline.edges:
        adjacency_list[edge.source].append(edge.target)

    visited = set()

    def has_cycle(node_id, in_progress):
        in_progress.add(node_id)
        for neighbor in adjacency_list[node_id]:
            if neighbor in in_progress:
                return True
            if neighbor not in visited:
                if has_cycle(neighbor, in_progress):
                    return True
        in_progress.remove(node_id)
        visited.add(node_id)
        return False

    for node in pipeline.nodes:
        if node.id not in visited:
            if has_cycle(node.id, set()):
                return False
    return True

@app.post('/pipelines/parse')
def parse_pipeline(pipeline: Workflow):
    return {"num_nodes": len(pipeline.nodes), "num_edges": len(pipeline.edges), "is_dag": _check_is_dag(pipeline=pipeline)}
