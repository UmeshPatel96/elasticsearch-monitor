import React, { useState, useEffect } from "react";
import axios from "axios";
import service from "../config";
import '@fortawesome/fontawesome-free/css/all.min.css';


const API_URL = service?.API_URL;
const token = localStorage.getItem('token');  
const NodesTable = ({ onSelectNode }) => {
  const [nodes, setNodes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const fetchNodes = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get(`${API_URL}/nodes`, {headers: {'token': `${token}`,}});
      setNodes(Object.values(data?.nodes || {}));
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Failed to load nodes data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNodes();
  }, []);
  const handleNodeClick = (node) => {
    onSelectNode(node.name);
  };
  const handleRefresh = () => {
    fetchNodes();
  };

  if (loading) return <p>Loading nodes...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" , marginTop : "10px" }}>
      <h1 className="title" style={{margin: 0}}>Nodes Overview</h1>
        <i
          className="fas fa-sync-alt"
          style={{ cursor: "pointer", fontSize: "1.5rem" }}
          onClick={handleRefresh}
          title="Refresh"
        ></i>
      </div>
      <div className="table-responsive">
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>IP</th>
              <th>CPU%</th>
              <th>Heap%</th>
              <th>Space</th>
              <th>Load</th>
            </tr>
          </thead>
          <tbody>
            {nodes?.map((node) => (
              <tr
                key={node?.name}
                onClick={() => handleNodeClick(node)}
                style={{ cursor: "pointer" }}
              >
                <td>{node?.name}</td>
                <td>{node?.ip}</td>
                <td>{node?.os?.percent}%</td>
                <td>{node?.jvm}%</td>
                <td>
                  {node?.fs
                    ? (node.fs / 1e9).toFixed(2) + " GB"
                    : "-"}
                </td>
                <td>
                  1m: {node?.os?.load_average?.["1m"] ?? "N/A"},
                  5m: {node?.os?.load_average?.["5m"] ?? "N/A"},
                  15m: {node?.os?.load_average?.["15m"] ?? "N/A"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default NodesTable;
