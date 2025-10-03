import React, { memo } from "react";
import { Handle, Position } from "@xyflow/react";

// A simple memoized component for the OutputNode.
const OutputNode = memo(() => {
  return (
    // The main container for the custom node.
    <div className="custom-node">
      {/* Handle for incoming connections, positioned on the top. */}
      <Handle type="target" position={Position.Top} />
      {/* The content of the node. */}
      <div className="custom-node-content">
        <div className="custom-node-label">Output</div>
      </div>
    </div>
  );
});

export default OutputNode;