const express = require('express');
const routes = express.Router();


/**
 * @swagger
 * tags:
 *   name: Notification
 *   description: APIs for managing user notifications
 */

/**
 * @swagger
 * /api/notification/user-viewed:
 *   get:
 *     summary: Get user's viewed notifications and all notifications
 *     tags: [Notification]
 *     responses:
 *       200:
 *         description: Successfully fetched user notifications
 *         content: 
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 response:
 *                   type: boolean
 *                   example: true
 *                 result:
 *                   type: object
 *                   properties:
 *                     totalNotifications:
 *                       type: array
 *                       description: All available notifications
 *                       items:
 *                         type: object
 *                         properties:
 *                           _id:
 *                             type: string
 *                             example: "682b1e791d9c46541a64672b"
 *                           title:
 *                             type: string
 *                             example: "Testing"
 *                           notificationCreatedBy:
 *                             type: string
 *                             example: "PSB"
 *                           details:
 *                             type: string
 *                             example: "Testing Purpose"
 *                           createdAt:
 *                             type: string
 *                             format: date-time
 *                             example: "2025-05-19T12:05:13.157Z"
 *                           updatedAt:
 *                             type: string
 *                             format: date-time
 *                             example: "2025-05-19T12:05:13.157Z"
 *                           __v:
 *                             type: integer
 *                             example: 0
 *                     viewedNotifications:
 *                       type: array
 *                       description: Notifications viewed by the user
 *                       items:
 *                         type: object
 *                         properties:
 *                           _id:
 *                             type: string
 *                             example: "682b20f71d9c46541a646756"
 *                           notificationId:
 *                             type: string
 *                             example: "682b1e791d9c46541a64672b"
 *                           userId:
 *                             type: string
 *                             example: "669a570f747c5d17273ef966"
 *                           createdAt:
 *                             type: string
 *                             format: date-time
 *                             example: "2025-05-19T12:15:51.597Z"
 *                           updatedAt:
 *                             type: string
 *                             format: date-time
 *                             example: "2025-05-19T12:15:51.597Z"
 *                           __v:
 *                             type: integer
 *                             example: 0
 */

routes.get('/user-viewed', (req, res) => {
    res.status(200).json({
      response: true,
      result: {
        totalNotifications: [
          {
            _id: "682b1e791d9c46541a64672b",
            title: "Testing",
            notificationCreatedBy: "PSB",
            details: "Testing Purpose",
            createdAt: "2025-05-19T12:05:13.157Z",
            updatedAt: "2025-05-19T12:05:13.157Z",
            __v: 0
          }
        ],
        viewedNotifications: [
          {
            _id: "682b20f71d9c46541a646756",
            notificationId: "682b1e791d9c46541a64672b",
            userId: "669a570f747c5d17273ef966",
            createdAt: "2025-05-19T12:15:51.597Z",
            updatedAt: "2025-05-19T12:15:51.597Z",
            __v: 0
          }
        ]
      }
    });
});

  

/**
 * @swagger
 * /api/notification/user-viewed:
 *   post:
 *     summary: Create a new notification (mark as viewed or log it)
 *     tags: [Notification]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - notificationCreatedBy
 *               - details
 *             properties:
 *               title:
 *                 type: string
 *                 example: "Testing"
 *               notificationCreatedBy:
 *                 type: string
 *                 example: "PSB"
 *               details:
 *                 type: string
 *                 example: "Testing Purpose"
 *     responses:
 *       200:
 *         description: Notification successfully created
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 response:
 *                   type: boolean
 *                   example: true
 *                 result:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       example: "682b1e791d9c46541a64672b"
 *                     title:
 *                       type: string
 *                       example: "Testing"
 *                     notificationCreatedBy:
 *                       type: string
 *                       example: "PSB"
 *                     details:
 *                       type: string
 *                       example: "Testing Purpose"
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *                       example: "2025-05-19T12:05:13.157Z"
 *                     updatedAt:
 *                       type: string
 *                       format: date-time
 *                       example: "2025-05-19T12:05:13.157Z"
 *                     __v:
 *                       type: integer
 *                       example: 0
 *       400:
 *         description: Invalid input
 *       401:
 *         description: Unauthorized
 */

routes.post('/user-viewed', (req, res) => {
    const { title, notificationCreatedBy, details } = req.body;
    res.status(200).json({
      response: true,
      result: {
        _id: "682b1e791d9c46541a64672b",
        title,
        notificationCreatedBy,
        details,    
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        __v: 0
      }
    });
  });
  

module.exports = routes;
