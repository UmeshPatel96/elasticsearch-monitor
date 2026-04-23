import React from "react";
import "../style/ShardsPanel.css";

const ShardsPanel = ({ shards }) => {
  return (
    <div className="shards-panel">
      <div className="shard-box">
        <div>Active Shards</div>
        <div>{shards?.active_shards}</div>
      </div>
      <div className="shard-box">
        <div>Unassigned Shards</div>
        <div>{shards?.unassigned_shards}</div>
      </div>
      <div className="shard-box">
        <div>Initializing Shards</div>
        <div>{shards?.initializing_shards}</div>
      </div>
      <div className="shard-box">
        <div>Relocating Shards</div>
        <div>{shards?.relocating_shards}</div>
      </div>
    </div>
  );
};

export default ShardsPanel;
