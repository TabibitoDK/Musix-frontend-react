import React, { memo } from "react";
import { Handle, Position, NodeProps } from "@xyflow/react";

// This defines the structure of the data object for the AmplifierNode.
// It includes the gain value and a function to handle changes to the gain.
interface AmplifierNodeData {
  gain: number;
  onChange: (gain: number) => void;
}

// The AmplifierNode component is a memoized functional component to optimize performance.
// It receives props from React Flow, including the node's data.
const AmplifierNode = memo(({ data }: NodeProps<AmplifierNodeData>) => {
  return (
    // The main container for the custom node.
    <div className="custom-node">
      {/* Handle for incoming connections, positioned on the top. */}
      <Handle type="target" position={Position.Top} />

      {/* The main content of the node. */}
      <div className="custom-node-content">
        <div className="custom-node-label">Amplifier</div>
        {/* A range slider to control the gain. */}
        <input
          type="range"
          min="0"
          max="2"
          step="0.1"
          // The slider's value is bound to the gain value from the node's data.
          value={data.gain}
          // The onChange event triggers the callback function from the node's data.
          onChange={(e) => data.onChange(parseFloat(e.target.value))}
          className="nodrag" // Prevents the node from being dragged when interacting with the slider.
        />
      </div>

      {/* Handle for outgoing connections, positioned on the bottom. */}
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
});

export default AmplifierNode;