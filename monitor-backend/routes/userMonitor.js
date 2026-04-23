const express = require('express');
const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: User Monitor
 *     description: API to monitor user activity counts from Elasticsearch
 */

/**
 * @swagger
 * /api/user-monitor/get-elastic-users:
 *   get:
 *     summary: Get user activity counts from Elasticsearch (last 24 hours and last hour)
 *     tags:
 *       - User Monitor
 *     responses:
 *       200:
 *         description: A list of users with their activity counts
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 response:
 *                   type: boolean
 *                   example: true
 *                 result:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: 6825d74a51a17c86726b07cb
 *                       email:
 *                         type: string
 *                         example: admin@apiatlas.com
 *                       userId:
 *                         type: string
 *                         example: 61c75b8a84b4caaeae87a085
 *                       count:
 *                         type: integer
 *                         example: 148
 *                       role:
 *                         type: string
 *                         example: admin
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                         example: 2025-05-15T12:00:10.444Z
 */
router.get('/get-elastic-users', (req, res) => {
  const userActivityData = [
    {
      _id: "6825d74a51a17c86726b07cb",
      email: "admin@apiatlas.com",
      userId: "61c75b8a84b4caaeae87a085",
      count: 148,
      role: "admin",
      createdAt: "2025-05-15T12:00:10.444Z"
    },
    {
      _id: "6825d74a51a17c86726b07dd",
      email: "user@apiatlas.com",
      userId: "61c75b8a84b4caaeae87a086",
      count: 45,
      role: "user",
      createdAt: "2025-05-15T13:00:10.444Z"
    }
  ];

  res.json({
    response: true,
    result: userActivityData
  });
});

/**
 * @swagger
 * /api/user-monitor/monitoring-cluster:
 *   get:
 *     summary: Get Elasticsearch cluster health
 *     tags: 
 *       - User Monitor
 *     responses:
 *       200:
 *         description: Cluster health details
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: "green"
 *                 number_of_nodes:
 *                   type: integer
 *                   example: 5
 */ 
router.get('/monitoring-cluster', (req, res) => {
  res.status(200).json({
    status: "green",
    number_of_nodes: 5
  });
});

/**
 * @swagger
 * /api/user-monitor/monitoring-nodes:
 *   get:
 *     summary: Get Elasticsearch cluster nodes info
 *     tags: 
 *        - User Monitor
 *     responses:
 *       200:
 *         description: Nodes information
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   nodeId:
 *                     type: string
 *                     example: "node01"
 *                   ip:
 *                     type: string
 *                     example: "192.168.1.10"
 *                   cpuUsage:
 *                     type: number
 *                     example: 35.5
 */
router.get('/monitoring-nodes', (req, res) => {
  res.status(200).json([
    {
      nodeId: "node01",
      ip: "192.168.1.10",
      cpuUsage: 35.5
    }
  ]);
});
module.exports = router;
