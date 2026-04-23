const express = require('express');
const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Event User
 *     description: A list of users who enrolled through the events page
 */

/**
 * @swagger
 * /api/event-user/get-event-users:
 *   get:
 *     summary: Get all leads who enrolled through the events page
 *     tags:
 *       - Event User
 *     responses:
 *       200:
 *         description: A list of users who registered via event pages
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
 *                         example: 6819a9e4503fe00b3e91f9cd
 *                       fullName:
 *                         type: string
 *                         example: xyz
 *                       email:
 *                         type: string
 *                         example: xyz.net
 *                       eventName:
 *                         type: string
 *                         example: CPHI South East Asia 2025
 *                       eventDate:
 *                         type: string
 *                         example: 16 - 18 July 2025
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                         example: 2025-05-06T06:19:16.248Z
 *                       updatedAt:
 *                         type: string
 *                         format: date-time
 *                         example: 2025-05-06T06:19:16.248Z
 *                       __v:
 *                         type: integer
 *                         example: 0
 */
router.get('/get-event-users', (req, res) => {
  const users = [
    {
      _id: "6819a9e4503fe00b3e91f9cd",
      fullName: "xyz",
      email: "xyz.net",
      eventName: "CPHI South East Asia 2025",
      eventDate: "16 - 18 July 2025",
      createdAt: "2025-05-06T06:19:16.248Z",
      updatedAt: "2025-05-06T06:19:16.248Z",
      __v: 0
    }
  ];

  res.json({
    response: true,
    result: users
  });
});

module.exports = router;
