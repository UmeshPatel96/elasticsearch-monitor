import React from "react";
import "../style/ClusterHealth.css";

const ClusterHealth = ({ status }) => {
  const getStatusClass = (status) => {
    switch (status) {
      case "green":
        return "status-green";
      case "yellow":
        return "status-yellow";
      case "red":
        return "status-red";
      default:
        return "status-unknown";
    }
  };

  return (
    <div className="cluster-health-container">
      <div className={`cluster-health-badge ${getStatusClass(status)}`}>
        {status}
      </div>
    </div>
  );
};

export default ClusterHealth;
