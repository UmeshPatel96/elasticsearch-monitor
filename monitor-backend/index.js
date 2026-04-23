const express = require("express");
const axios = require("axios");
const cors = require("cors");
const morgan = require("morgan");
const jwt = require("jsonwebtoken");
const connectDB = require("./db");
const NodeMetric = require("./models/NodeMetric");
const authenticateToken = require("./authenticate");
const app = express();
app.use(express.json());
app.use(cors());
app.use(morgan("dev"));
connectDB();
const setupSwaggerDocs = require('./swagger/SwaggerConfig');
const indexRouter = require('./routes').routes;
const apifdfRouter = require('./routes').routes;
const globalRouter = require('./routes').routes;
app.use(express.json());
app.use(morgan('dev'));
app.use("/api", indexRouter);
app.use('/',apifdfRouter);
app.use('/global',globalRouter);
setupSwaggerDocs(app);

const ELASTICSEARCH_URL = [
  "http://127.0.0.1:9200",
  "http://127.0.0.1:9201",
  "http://127.0.0.1:9202"
];

//------------------------------------------------------------------------
const tryElasticsearchEndpoints = async (path, options = {}) => {
  for (const baseUrl of ELASTICSEARCH_URL) {
    try {
      const response = await axios.get(`${baseUrl}${path}`, options);
      return response;
    } catch (err) {
      console.warn(`Failed to fetch from ${baseUrl}${path} - ${err.message}`);
    }
  }
  throw new Error("All Elasticsearch endpoints failed");
};

//------------------------------------------------------------------------
app.get("/api/health", authenticateToken,async (req, res) => {
  try {
    const response = await tryElasticsearchEndpoints("/_cluster/health");
    res.json(response?.data);
  } catch (error) {
    res.status(500).json({ error: "Error fetching cluster health from all endpoints." });
  }
});

//------------------------------------------------------------------------
app.get("/api/metrics",authenticateToken, async (req, res) => {
  const { nodeName } = req?.query;
  try {
    const metrics = await NodeMetric.find({ nodeName }).sort({ timestamp: 1 });
    if (metrics?.length === 0) {
      return res.status(404).json({ error: "No metrics found for the specified node." });
    }
    res.status(200).json(metrics);
  } catch (error) {
    console.error("Error fetching metrics for node:", error.message);
    res.status(500).json({ error: "Failed to fetch metrics" });
  }
});

//------------------------------------------------------------------------
app.get("/api/nodes",authenticateToken, async (req, res) => {
  try {
    const response = await tryElasticsearchEndpoints("/_nodes/stats");
    const nodesData = response?.data?.nodes;
    if (!nodesData) {
      return res.status(500).json({ error: "No node data found" });
    }
    const result = Object.values(nodesData)?.map(node => ({
      name: node?.name,
      ip: node?.ip,
      os: node?.os?.cpu,
      jvm: node?.jvm?.mem?.heap_used_percent,
      fs: node?.fs?.total?.available_in_bytes
    }));

    res.json({
      totalNodes: result?.length,
      nodes: result
    });
  } catch (error) {
    console.error("Error fetching node stats:", error.message);
    res.status(500).json({ error: "Error fetching node stats" });
  }
});

//------------------------------------------------------------------------
app.get("/api/indices",authenticateToken, async (req, res) => {
  try {
    const offset = parseInt(req?.query?.offset) || 0;
    const limit = parseInt(req?.query?.limit) || 10;
    const search = req?.query?.search?.toLowerCase() || "";

    // Fetch indices and cluster health
    const [indicesRes, healthRes] = await Promise.all([
      tryElasticsearchEndpoints("/_cat/indices?format=json"),
      tryElasticsearchEndpoints("/_cluster/health")
    ]);

    let indices = indicesRes?.data || [];
    if (search) {
      indices = indices.filter(i => i.index?.toLowerCase().includes(search));
    }

    const docCount = indices.reduce((a, i) => a + parseInt(i["docs.count"] || 0, 10), 0);
    const size = indices.reduce((a, i) => a + parseInt(i["store.size"] || 0, 10), 0);
    const paginated = indices.slice(offset, offset + limit);

    res.json({
      extraData: {
        total: indices.length,
        docCount,
        size,
        health: healthRes?.data?.status || "unknown" 
      },
      offset,
      limit,
      data: paginated
    });
  } catch (error) {
    console.error("Error fetching indices:", error.message);
    res.status(500).json({ error: "Error fetching index stats" });
  }
});


//------------------------------------------------------------------------
const generateToken = (payload) => {
  return jwt.sign(payload, "Hello Exim", { expiresIn: '30d' });
};

//------------------------------------------------------------------------
app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    if (email === "admin@exim.com" && password === "pyther@123") {
      const userObj = {
        userName: "Admin User",
        email: email
      };
      const token = generateToken(userObj);
      return res.json({ response: true, token, result: userObj });
    } else {
      return res.status(401).json({ response: false, message: "Invalid credentials" });
    }
  } catch (error) {
    console.error("Error => login", error);
    res.status(error.statusCode || 500).json({ response: false, message: error.message });
  }
});

//------------------------------------------------------------------------
const PORT = 9000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
