import React, { useEffect, useState } from "react";
import axios from "axios";
import "../style/App.css";
import StatsPanel from "./StatsPanel";
import ClusterHealth from "./ClusterHealth";
import NodesTable from "./NodesTable";
import Header from "./Header";
import NodesChart from "./NodesChart";
import IndicesTable from "./IndicesTable";
import ShardsPanel from "./ShardPannel";
import service from "../config";

const API_URL = service?.API_URL;
const token = localStorage.getItem('token');  

function Dashboard({onLogout}) {
  const [health, setHealth] = useState(null);
  const [nodes, setNodes] = useState([]);
  const [indices, setIndices] = useState([]);
  const [selectedNode, setSelectedNode] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [offset, setOffset] = useState(0);
  const [limit, setLimit] = useState(5);
  const [total, setTotal] = useState(0);
  const [indicesData, setIndicesData] = useState()

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      try {
        const [healthRes, nodesRes, indicesRes] = await Promise.all([
          axios.get(`${API_URL}/health`, {headers: {'token': `${token}`,}}),
          axios.get(`${API_URL}/nodes`, {headers: {'token': `${token}`,}}),
          axios.get(`${API_URL}/indices?offset=${0}&limit=${1}`, {headers: {'token': `${token}`,}})
        ]);
        setHealth(healthRes?.data);
        setNodes(Object.values(nodesRes?.data?.nodes));
        setIndices(indicesRes?.data?.data || []);
        setIndicesData(indicesRes?.data?.extraData)
        setTotal(indicesRes?.data?.total || 0);
      } catch (err) {
        setError("Failed to fetch data");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [offset, limit]);

  const handleNodeClick = (node) => {
    setSelectedNode(node);
  };
  if (loading) {
    return (
      <div className="dashboard-container">
        <Header />
        <div className="skeleton-panel" />
        <div className="skeleton-panel" />
        <div className="skeleton-table" />
      </div>
    );
  }
  if (error) {
    return (
      <div className="error-page">
        <div className="error-box">
          <h3>Oops! Something went wrong.</h3>
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>Retry</button>
        </div>
      </div>
    );
  }


  return (
    <div className="dashboard-container">
      <Header onLogout={onLogout}/>
      {health && <ClusterHealth status={health.status} />}
      <StatsPanel nodes={nodes} indices={indices} indicesData={indicesData} />
      {health && <ShardsPanel shards={health} />}
      <div className="tables-wrapper">
        <div className="table-card">
          <NodesTable nodes={nodes} onSelectNode={handleNodeClick} />
        </div>
        <div className="table-card">
      <IndicesTable />
</div>


      </div>
      {selectedNode && <NodesChart nodes={selectedNode} />}
    </div>
  );
}

export default Dashboard;
