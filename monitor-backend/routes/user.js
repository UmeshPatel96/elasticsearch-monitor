const express = require('express');
const routes = express.Router();

/**
 * @swagger
 * tags:
 *   name: Users
 *   description: APIs for managing users and leads
 */


/**
 * @swagger
 * /api/users/get-api-users:
 *   get:
 *     summary: Get leads enrolled through API calculator
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: Successfully fetched leads enrolled via API calculator
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 response:
 *                   type: boolean
 *                 result:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                       fullName:
 *                         type: string
 *                       email:
 *                         type: string
 *                       ksmData:
 *                         type: string
 *                       avgPriceValue:
 *                         type: string
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                       updatedAt:
 *                         type: string
 *                         format: date-time
 *                       __v:
 *                         type: integer
 */
routes.get('/get-api-users', (req, res) => {
  res.status(200).json({
    response: true,
    result: [
      {
        _id: "682456d1fb68622fbcb3d42c",
        fullName: "Mitesh Patel",
        email: "purchase@infiniumcare.com",
        ksmData: "5-Chlorobenzooxazole-2-Thiol",
        avgPriceValue: "$ 397.69/Kg",
        createdAt: "2025-05-14T08:39:45.049Z",
        updatedAt: "2025-05-14T08:39:45.049Z",
        __v: 0
      }
    ]
  });
});

/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Get all users with chunking support and total count
 *     tags: [Users]
 *     parameters:
 *       - in: header
 *         name: count
 *         required: false
 *         schema:
 *           type: integer
 *         description: Number of users to return
 *     responses:
 *       200:
 *         description: List of users and total count
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 response:
 *                   type: boolean
 *                 result:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/User'
 *                 count:
 *                   type: integer
 */
routes.get('/', (req, res) => {
  const chunkSize = parseInt(req.headers.count, 10) || 100;

  const result = Array.from({ length: chunkSize }, (_, i) => ({
    _id: `user-${i + 1}`,
    name: "test",
    email: `user${i + 1}@apisatlas.com`,
    companyName: "pyt",
    role: "customer",
    country: "Åland Islands",
    subStartDate: "2025-04-29T00:00:00.000Z",
    subEndDate: "2026-04-29T00:00:00.000Z",
    searchCounts: {
      oneWeekCount: 0,
      oneMonthCount: 0,
      threeMonthCount: 0,
      sixMonthCount: 0,
      twelveMonthCount: 0,
    },
  }));

  res.status(200).json({
    response: true,
    result,
    count: 2625,
  });
});

/**
 * @swagger
 * /api/users/{id}:
 *   get:
 *     summary: Get user details by ID
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: User ID
 *     responses:
 *       200:
 *         description: User data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 response:
 *                   type: boolean
 *                 result:
 *                   $ref: '#/components/schemas/User'
 */
routes.get('/:id', (req, res) => {
  const { id } = req?.params;

  const mockUser = {
    _id: id,
    name: "Admin",
    companyName: "IFI",
    email: "admin@apisatlas.com",
    role: "admin",
    country: "Afghanistan",
    subStartDate: "2015-01-01T00:00:00.000Z",
    subEndDate: "2025-12-31T00:00:00.000Z",
    searchCounts: {
      oneWeekCount: 0,
      oneMonthCount: 0,
      threeMonthCount: 0,
      sixMonthCount: 0,
      twelveMonthCount: 0,
    },
    status: true,
  };

  res.status(200).json({
    response: true,
    result: mockUser,
  });
});
/**
 * @swagger
 * /api/users/activity:
 *   post:
 *     summary: Get activity of a user such as login and last updated
 *     tags: [Users]
 *     requestBody:
 *       description: Empty body
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             example: {}
 *     responses:
 *       200:
 *         description: User activity details
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 response:
 *                   type: boolean
 *                 result:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                     userId:
 *                       type: object
 *                       properties:
 *                         _id:
 *                           type: string
 *                         name:
 *                           type: string
 *                         companyName:
 *                           type: string
 *                         mobile:
 *                           type: string
 *                           nullable: true
 *                         email:
 *                           type: string
 *                         designation:
 *                           type: string
 *                         role:
 *                           type: string
 *                     tokenId:
 *                       type: string
 *                     createdAt:
 *                       type: string
 *                       format: date-time
 *                     updatedAt:
 *                       type: string
 *                       format: date-time
 *                     __v:
 *                       type: integer
 */

routes.post('/activity', (req, res) => {
  res.status(200).json({
    response: true,
    result: {
      _id: "661576a9dffaec187efd38e2",
      userId: {
        _id: "6613e9cfdffaec187efcc068",
        name: "Vivek Joshi",
        companyName: "Pyther Innovations",
        mobile: null,
        email: "vivek.j@pyther.com",
        designation: "Developer",
        role: "Developer",
      },
      tokenId: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyIjp7ImVtYWlsIjoiaGVucmlxdWVAZ2xvYmVmeS5jb20uYnIiLCJyb2xlIjoidHJpYWwiLCJhY3RpdmVTdGF0dXMiOnRydWUsIl9pZCI6IjY2MTNlOWNmZGZmYWVjMTg3ZWZjYzA2OCJ9LCJpYXQiOjE3MTI2ODI2NjUsImV4cCI6MTcxMzI4NzQ2NX0.T923kcQ6ZOsqE3-Gp9fZwi3_zLcTHw4VzvXkdgFZRSY",
      createdAt: "2024-04-09T17:11:05.994Z",
      updatedAt: "2024-04-09T17:11:05.994Z",
      __v: 0,
    },
  });
});

/**
 * @swagger
 * /api/users/get-article-users:
 *   get:
 *     summary: Get leads enrolled through article pages
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: Leads enrolled through articles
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
 *                       searchCount:
 *                         type: integer
 *                         example: 1838612
 *                       curatedCount:
 *                         type: integer
 *                         example: 1186142
 *                       mainCount:
 *                         type: integer
 *                         example: 144090
 *                       globalCount:
 *                         type: integer
 *                         example: 22270
 *                       _id:
 *                         type: string
 *                         example: "67e4bf31f6f1c470837241c8"
 *                       date:
 *                         type: string
 *                         example: "27/3/2025"
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                         example: "2025-03-27T03:00:01.945Z"
 *                       updatedAt:
 *                         type: string
 *                         format: date-time
 *                         example: "2025-03-27T03:00:01.945Z"
 *                       __v:
 *                         type: integer
 *                         example: 0
 */
routes.get('/get-article-users', (req, res) => {
  const result = [
    {
      searchCount: 1838612,
      curatedCount: 1186142,
      mainCount: 144090,
      globalCount: 22270,
      _id: "67e4bf31f6f1c470837241c8",
      date: "27/3/2025",
      createdAt: "2025-03-27T03:00:01.945Z",
      updatedAt: "2025-03-27T03:00:01.945Z",
      __v: 0
    }
  ];

  res.json({
    response: true,
    result
  });
});

/**
 * @swagger
 * /api/users/get-resource-users:
 *   get:
 *     summary: Get all leads who downloaded the report from resources
 *     tags: [Users]
 *     parameters:
 *       - in: query
 *         name: reportName
 *         schema:
 *           type: string
 *         required: false
 *         description: Filter by report name (e.g., "India Formulations Market Report 2024")
 *     responses:
 *       200:
 *         description: A list of resource users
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
 *                         example: 6824d8d2c9d54195a071c6f7
 *                       fullName:
 *                         type: string
 *                         example: xyz
 *                       email:
 *                         type: string
 *                         example: xyz@domain.com
 *                       reportUrl:
 *                         type: string
 *                         example: /reports/FDF-Report.pdf
 *                       reportName:
 *                         type: string
 *                         example: India Formulations Market Report 2024
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                         example: 2025-05-14T17:54:26.798Z
 *                       updatedAt:
 *                         type: string
 *                         format: date-time
 *                         example: 2025-05-14T17:54:26.798Z
 *                       __v:
 *                         type: integer
 *                         example: 0
 */
routes.get('/get-resource-users', (req, res) => {
  const { reportName } = req.query;

  const users = [
    {
      _id: "6824d8d2c9d54195a071c6f7",
      fullName: "xyz",
      email: "xyz@domain.com",
      reportUrl: "/reports/FDF-Report.pdf",
      reportName: "India Formulations Market Report 2024",
      createdAt: "2025-05-14T17:54:26.798Z",
      updatedAt: "2025-05-14T17:54:26.798Z",
      __v: 0
    }
  ];

  const filtered = reportName
    ? users.filter(u => u?.reportName === reportName)
    : users;

  res.json({
    response: true,
    result: filtered
  });
});

/**
 * @swagger
 * /api/users/get-subscribed-users:
 *   get:
 *     summary: Get all leads who subscribed to the newsletter
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: A list of users who subscribed via the newsletter form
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
 *                         example: 6825cad5c9d54195a073a912
 *                       email:
 *                         type: string
 *                         example: Anil@chieron.com
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                         example: 2025-05-15T11:07:01.787Z
 *                       updatedAt:
 *                         type: string
 *                         format: date-time
 *                         example: 2025-05-15T11:07:01.787Z
 *                       __v:
 *                         type: integer
 *                         example: 0
 */
routes.get('/get-subscribed-users', (req, res) => {
  const subscribedUsers = [
    {
      _id: "6825cad5c9d54195a073a912",
      email: "Anil@chieron.com",
      createdAt: "2025-05-15T11:07:01.787Z",
      updatedAt: "2025-05-15T11:07:01.787Z",
      __v: 0
    },
    {
      _id: "6825cad5c9d54195a073a913",
      email: "jane.doe@example.com",
      createdAt: "2025-05-16T08:45:12.231Z",
      updatedAt: "2025-05-16T08:45:12.231Z",
      __v: 0
    }
  ];

  res.json({
    response: true,
    result: subscribedUsers
  });
});

/**
 * @swagger
 * /api/users/profile-data/{id}:
 *   get:
 *     summary: Get user profile data including company user count, permissions, and download history
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the user
 *     responses:
 *       200:
 *         description: Full user profile data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 companyCount:
 *                   type: integer
 *                   example: 99
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       example: 67af0be8097a56a9bcfd15d7
 *                     name:
 *                       type: string
 *                       example: test santosh
 *                     companyName:
 *                       type: string
 *                       example: APIFDF ANALYTICS LLC
 *                     mobile:
 *                       type: integer
 *                       example: 467327452998
 *                     email:
 *                       type: string
 *                       example: santosh@apifdf.com
 *                     userPassBackup:
 *                       type: string
 *                       example: 123456
 *                     subStartDate:
 *                       type: string
 *                       format: date-time
 *                       example: 2025-02-14T00:00:00.000Z
 *                     subEndDate:
 *                       type: string
 *                       format: date-time
 *                       example: 2026-02-14T00:00:00.000Z
 *                     permissions:
 *                       type: array
 *                       items:
 *                         type: object
 *                         example:
 *                           import21: true
 *                           export21: true
 *                           import28: true
 *                 dataDownload:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: 67f4ba78ab9a520ff0d69382
 *                       selectedChapter:
 *                         type: string
 *                         example: "29"
 *                       selectedType:
 *                         type: string
 *                         example: "EXPORT"
 *                       searchField:
 *                         type: string
 *                         example: ["PARACETAMOL", "NALTREXONE", "ROSUVASTATIN"]
 *                       downloadType:
 *                         type: string
 *                         example: "UNIQUE_PRODUCT_NAME"
 *                       tabType:
 *                         type: string
 *                         example: "Dashboard"
 *                       userId:
 *                         type: string
 *                         example: 67af0be8097a56a9bcfd15d7
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                         example: 2025-04-08T05:56:08.124Z
 *                       updatedAt:
 *                         type: string
 *                         format: date-time
 *                         example: 2025-04-08T05:56:08.124Z
 *                       __v:
 *                         type: integer
 *                         example: 0
 */
routes.get('/profile-data/:id', (req, res) => {
  const { id } = req.params;

  // Mock static response
  const response = {
    companyCount: 99,
    data: {
      _id: id,
      name: "test santosh",
      companyName: "APIFDF ANALYTICS LLC",
      mobile: 467327452998,
      email: "santosh@apifdf.com",
      userPassBackup: "123456",
      subStartDate: "2025-02-14T00:00:00.000Z",
      subEndDate: "2026-02-14T00:00:00.000Z",
      permissions: [
        {
          import21: true,
          export21: true,
          import28: true,
          export28: true,
          import29: true,
          export29: true,
          import30: true,
          export30: true,
          import32: true,
          export32: true,
          import33: true,
          export33: true,
          import34: true,
          export34: true,
          import38: true,
          export38: true,
          import39: true,
          export39: true,
          import31: true,
          export31: true
        }
      ]
    },
    dataDownload: [
      {
        _id: "67f4ba78ab9a520ff0d69382",
        selectedChapter: "29",
        selectedType: "EXPORT",
        searchField: ["PARACETAMOL", "NALTREXONE", "ROSUVASTATIN"],
        downloadType: "UNIQUE_PRODUCT_NAME",
        tabType: "Dashboard",
        userId: id,
        createdAt: "2025-04-08T05:56:08.124Z",
        updatedAt: "2025-04-08T05:56:08.124Z",
        __v: 0
      }
    ]
  };

  res.json(response);
});

/**
 * @swagger
 * /api/users/get-ads-users:
 *   get:
 *     summary: Get all leads from the ads page
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: List of users who submitted leads from the ads page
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
 *                         example: 68078eaf2cb7cbcc020ac70a
 *                       fullName:
 *                         type: string
 *                         example: Mehul Kumar
 *                       email:
 *                         type: string
 *                         example: kumarmehul562@gmail.com
 *                       adsName:
 *                         type: string
 *                         example: Donald Trump’s Tariff Hike on Liberation Day!
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                         example: 2025-04-22T12:42:23.555Z
 *                       updatedAt:
 *                         type: string
 *                         format: date-time
 *                         example: 2025-04-22T12:42:23.555Z
 *                       __v:
 *                         type: integer
 *                         example: 0
 */
routes.get('/get-ads-users', (req, res) => {
  const mockResponse = {
    response: true,
    result: [
      {
        _id: "68078eaf2cb7cbcc020ac70a",
        fullName: "Mehul Kumar ",
        email: "kumarmehul562@gmail.com",
        adsName: "Donald Trump’s Tariff Hike on Liberation Day!",
        createdAt: "2025-04-22T12:42:23.555Z",
        updatedAt: "2025-04-22T12:42:23.555Z",
        __v: 0
      }
    ]
  };

  res.json(mockResponse);
});


module.exports = routes;
