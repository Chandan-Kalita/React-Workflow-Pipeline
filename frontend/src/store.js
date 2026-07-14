// store.js

import {create} from "zustand";
import {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  MarkerType,
} from 'reactflow';
import {devtools} from "zustand/middleware";

export const useStore = create(devtools((set, get) => ({
  nodes: [],
  edges: [],
  getNodeID: (type) => {
    const newIDs = {...get().nodeIDs};
    if (newIDs[type] === undefined) {
      newIDs[type] = 0;
    }
    newIDs[type] += 1;
    set({nodeIDs: newIDs});
    return `${type}-${newIDs[type]}`;
  },
  addNode: (node) => {
    set({
      nodes: [...get().nodes, node]
    });
  },
  onNodesChange: (changes) => {
    set({
      nodes: applyNodeChanges(changes, get().nodes),
    });
  },
  onEdgesChange: (changes) => {
    set({
      edges: applyEdgeChanges(changes, get().edges),
    });
  },
  onConnect: (connection) => {
    set({
      edges: addEdge({...connection, type: 'smoothstep', animated: true, markerEnd: {type: MarkerType.Arrow, height: '20px', width: '20px'}}, get().edges),
    });
  },
  updateNodeField: (nodeId, fieldName, fieldValue) => {
    set({
      nodes: get().nodes.map((node) => {
        if (node.id === nodeId) {
          node.data = {...node.data, [fieldName]: fieldValue};
        }

        return node;
      }),
    });
  },
  removeStaleEdges: (nodeId, validHandleIds) => {
    set({
      edges: get().edges.filter((edge) => {
        if (edge.source === nodeId && !validHandleIds.includes(edge.sourceHandle)) return false;
        if (edge.target === nodeId && !validHandleIds.includes(edge.targetHandle)) return false;
        return true;
      }),
    });
  },
})));
