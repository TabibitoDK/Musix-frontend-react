import React, { memo } from "react";
import { Handle, Position } from "@xyflow/react";

// A simple memoized component for the InputNode.
const InputNode = memo(() => {
  return (
    // The main container for the custom node.
    <div className="custom-node">
      {/* The content of the node. */}
      <div className="custom-node-content">
        <div className="custom-node-label">Input</div>
      </div>
      {/* Handle for outgoing connections, positioned on the bottom. */}
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
});

export default InputNode;