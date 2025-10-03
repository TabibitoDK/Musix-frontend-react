import React, { useState, useCallback, useMemo } from "react";
import {
  ReactFlow,
  useNodesState,
  useEdgesState,
  addEdge,
  Node,
  Edge,
  OnConnect,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";

import { useAudioGraph } from "./hooks/use-audio-graph";
import InputNode from "./nodes/InputNode";
import AmplifierNode from "./nodes/AmplifierNode";
import OutputNode from "./nodes/OutputNode";

// Define the custom node types available in the React Flow canvas.
const nodeTypes = {
  input: InputNode,
  amplifier: AmplifierNode,
  output: OutputNode,
};

// The main App component.
export default function App() {
  // Use the custom hook to manage the audio graph.
  const { isReady, connect, setGain } = useAudioGraph();
  // State for the gain value of the amplifier.
  const [gain, setGainState] = useState(1);

  // The callback function to handle gain changes from the AmplifierNode.
  const onGainChange = useCallback(
    (newGain: number) => {
      setGainState(newGain); // Update the local state.
      setGain(newGain); // Update the gain in the audio graph.
    },
    [setGain]
  );

  // Define the initial nodes for the React Flow canvas.
  // useMemo is used to prevent re-creation of the nodes on every render.
  const initialNodes = useMemo<Node[]>(
    () => [
      {
        id: "input",
        type: "input",
        position: { x: 250, y: 50 },
        data: {},
      },
      {
        id: "amplifier",
        type: "amplifier",
        position: { x: 250, y: 200 },
        data: { gain, onChange: onGainChange },
      },
      {
        id: "output",
        type: "output",
        position: { x: 250, y: 350 },
        data: {},
      },
    ],
    [gain, onGainChange]
  );

  // Define the initial edges connecting the nodes.
  const initialEdges: Edge[] = [
    { id: "input-amplifier", source: "input", target: "amplifier" },
    { id: "amplifier-output", source: "amplifier", target: "output" },
  ];

  // Use the React Flow hooks to manage nodes and edges state.
  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  // The callback function for when a new connection is made.
  const onConnect: OnConnect = useCallback(
    (params) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView // Automatically fit the view to the nodes.
      >
        {/* The control panel with the connect button. */}
        <div className="panel">
          <button onClick={connect} disabled={isReady}>
            {isReady ? "Connected" : "Connect"}
          </button>
        </div>
      </ReactFlow>
    </div>
  );
}