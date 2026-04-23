# 🔍 Elasticsearch Cluster Monitor

A comprehensive monitoring dashboard for **Elasticsearch** clusters. This project provides real-time insights into cluster health, node performance, index statistics, and shard distribution through a modern web interface.

---

## 🚀 Features

- 📈 **Real-time Metrics**: Monitor CPU, memory usage, and JVM heap across all nodes.
- 📂 **Index Management**: View index sizes, document counts, and health status at a glance.
- 🔗 **Cluster Health**: Instant visualization of Green/Yellow/Red status and shard allocation.
- 🛡️ **Authentication**: Secure access to the monitoring dashboard.
- 📑 **Swagger API**: Fully documented backend endpoints for integration.

---

## 📂 Project Structure

- `monitor-backend/`: Node.js/Express server providing the monitoring API.
- `monitor-frontend/`: React/Vue frontend for the dashboard visualization.
- `db.js`: Database configuration for persistent monitoring data.
- `authenticate.js`: Middleware for secure user access.

---

## ⚙️ Installation & Setup

### 1. Backend Setup
```bash
cd monitor-backend
npm install
# Configure your Elasticsearch connection in index.js or .env
node index.js
```

### 2. Frontend Setup
```bash
cd monitor-frontend
npm install
npm start
```

---

## 🛠️ Tech Stack
- **Frontend**: React / Modern CSS
- **Backend**: Node.js, Express
- **Search Engine**: Elasticsearch (Target)
- **API Documentation**: Swagger
