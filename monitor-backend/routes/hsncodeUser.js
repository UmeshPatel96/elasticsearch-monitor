const express = require('express');
const routes = express.Router();

/**
 * @swagger
 * tags:
 *   - name: HSN Code User
 *     description: A list of users who searched by HSN code
 */

/**
 * @swagger
 * /api/hsncode-user/get-hscode-users:
 *   get:
 *     summary: Get all leads who searched HS Code reports
 *     tags:
 *       - HSN Code User
 *     parameters:
 *       - in: query
 *         name: hsnCode
 *         schema:
 *           type: string
 *         required: false
 *         description: Filter by HSN code (optional)
 *     responses:
 *       200:
 *         description: A list of users who searched by HSN code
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
 *                         example: 68189571503fe00b3e90b1c4
 *                       fullName:
 *                         type: string
 *                         example: xyz
 *                       email:
 *                         type: string
 *                         example: xyz@apifdf.com
 *                       hsnCode:
 *                         type: string
 *                         example: 1010101
 *                       avgPriceValue:
 *                         type: string
 *                         example: "$ 4.71/Kg"
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                         example: 2025-05-05T10:39:45.052Z
 *                       updatedAt:
 *                         type: string
 *                         format: date-time
 *                         example: 2025-05-05T10:39:45.052Z
 *                       __v:
 *                         type: integer
 *                         example: 0
 */
routes.get('/get-hscode-users', (req, res) => {
  const { hsnCode } = req.query;

  const users = [
    {
      _id: "68189571503fe00b3e90b1c4",
      fullName: "xyz",
      email: "santosh@xyz.com",
      hsnCode: "1010101",
      avgPriceValue: "$ 4.71/Kg",
      createdAt: "2025-05-05T10:39:45.052Z",
      updatedAt: "2025-05-05T10:39:45.052Z",
      __v: 0
    }
  ];

  const filtered = hsnCode
    ? users.filter(u => u.hsnCode === hsnCode)
    : users;

  res.json({
    response: true,
    result: filtered
  });
});

module.exports = routes;
