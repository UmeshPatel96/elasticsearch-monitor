const express = require("express");
const router = express.Router();


/**
 * @swagger
 * tags:
 *   name: Excel Data
 *   description: Get Excel download count of user
 */

/**
 * @swagger
 * /api/users/getexcelcount:
 *   get:
 *     summary: Get Excel download count of user
 *     tags: [Excel Data]
 *     responses:
 *       200:
 *         description: Excel download count returned
 */
router.get("/getexcelcount", (req, res) => {
  res.status(200).json({
    response: true,
    result: [
      {
        "_id": "68108d34baefcf21ae4e738c",
        "activeStatus": true,
        "permissions": [
          {
            "undefined": true
          }
        ],
        "globalChapterPermission": [
          {
            "chapter1": true
          }
        ],
        "globalDownloadAccess": false,
        "downloadAccess": false,
        "globalDataAccess": true,
        "searchLimit": 500,
        "searchCount": 0,
        "excelCount": 0,
        "pdfCount": 0,
        "curatedCount": 0,
        "mainCount": 0,
        "globalCount": 0,
        "advaceglobalCount": 0,
        "subscribeUser": true,
        "invoiceDate": null,
        "leadsDate": null,
        "demoDate": null,
        "personalMeetingDate": null,
        "price": 0,
        "industry": [
          "Pharmaceuticals",
          "Medical-devices",
          "Chemical"
        ],
        "name": "test",
        "companyName": "pyt",
        "companyType": "New",
        "mobile": null,
        "linkedIn": "",
        "countryCode": "+358",
        "email": "admin1@apisatlas.com",
        "designation": "SALES",
        "country": "Åland Islands",
        "password": "$2b$10$B5P0oC0BzIPgf6tLveM2/ODCpRG5jWHRI50lrFTEXr499ZuvoBcTe",
        "userPassBackup": "xyz",
        "role": "customer",
        "subStartDate": "2025-04-29T00:00:00.000Z",
        "subEndDate": "2026-04-29T00:00:00.000Z",
        "userCreatedBy": "KS",
        "industryAccess": [],
        "chapterSearchCount": [],
        "lastSearchDate": "2025-04-29T08:26:28.041Z",
        "createdAt": "2025-04-29T08:26:28.042Z",
        "updatedAt": "2025-05-08T07:03:36.732Z",
        "__v": 0,
        "searchCounts": {
          "oneWeekCount": 0,
          "oneMonthCount": 0,
          "threeMonthCount": 0,
          "sixMonthCount": 0,
          "twelveMonthCount": 0
        }
      }
    ]
  });
});


/**
 * @swagger
 * /api/users/get-company-excel:
 *   get:
 *     summary: Download Excel data of companies
 *     description: Returns a list of company data for Excel export. Can filter by active or inactive users using the `data` query parameter.
 *     tags: [Excel Data]
 *     parameters:
 *       - in: query
 *         name: data
 *         schema:
 *           type: string
 *           enum: [active, inactive]
 *         required: true
 *         description: Filter for active or inactive users
 *     responses:
 *       200:
 *         description: List of company data for Excel download
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 totalCount:
 *                   type: integer
 *                   example: 1299
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: suraj laboratories pvt. ltd.
 *                       totalActiveUsers:
 *                         type: integer
 *                         example: 0
 *                       totalUsers:
 *                         type: integer
 *                         example: 1
 *                       totalCuratedCount:
 *                         type: integer
 *                         example: 50
 *                       price:
 *                         type: number
 *                         example: 0
 *                       subEndDate:
 *                         type: string
 *                         format: date-time
 *                         example: 2025-01-26T00:00:00.000Z
 *                       oneWeekTotal:
 *                         type: integer
 *                         example: 0
 *                       oneMonthTotal:
 *                         type: integer
 *                         example: 0
 *                       threeMonthTotal:
 *                         type: integer
 *                         example: 0
 *                       sixMonthTotal:
 *                         type: integer
 *                         example: 56
 *                       twelveMonthTotal:
 *                         type: integer
 *                         example: 56
 *                       overall:
 *                         type: integer
 *                         example: 56
 *                       companyType:
 *                         type: string
 *                         nullable: true
 *                         example: null
 *                       paymentStatus:
 *                         type: string
 *                         nullable: true
 *                         example: null
 *                       demo:
 *                         type: string
 *                         nullable: true
 *                         example: null
 *                       personalMeeting:
 *                         type: string
 *                         nullable: true
 *                         example: null
 *                       invoiceDate:
 *                         type: string
 *                         nullable: true
 *                         example: null
 *                       leadsDate:
 *                         type: string
 *                         nullable: true
 *                         example: null
 *                       demoDate:
 *                         type: string
 *                         nullable: true
 *                         example: null
 *                       personalMeetingDate:
 *                         type: string
 *                         nullable: true
 *                         example: null
 *                       country:
 *                         type: string
 *                         example: India
 *                       expiryDate:
 *                         type: string
 *                         example: 2025-1
 *                       pricePerOverall:
 *                         type: string
 *                         nullable: true
 *                         example: null
 *                       userCreatedBy:
 *                         type: string
 *                         example: KS
 *                       companyStatus:
 *                         type: string
 *                         example: inactive
 */

router.get("/get-company-excel", (req, res) => {
  const filter = req.query.data;
  if (!filter || (filter !== "active" && filter !== "inactive")) {
    return res.status(400).json({
      success: false,
      message: "Invalid or missing 'data' query parameter. Allowed values: 'active', 'inactive'."
    });
  }
  if (filter === "inactive") {
    return res.status(403).json({
      success: false,
      message: "Access denied for inactive company data."
    });
  }
  res.status(200).json({
    success: true,
    totalCount: 1299,
    data: [
      {
        "_id": "suraj laboratories pvt. ltd.",
        "totalActiveUsers": 0,
        "totalUsers": 1,
        "totalCuratedCount": 50,
        "price": 0,
        "subEndDate": "2025-01-26T00:00:00.000Z",
        "oneWeekTotal": 0,
        "oneMonthTotal": 0,
        "threeMonthTotal": 0,
        "sixMonthTotal": 56,
        "twelveMonthTotal": 56,
        "overall": 56,
        "companyType": null,
        "paymentStatus": null,
        "demo": null,
        "personalMeeting": null,
        "invoiceDate": null,
        "leadsDate": null,
        "demoDate": null,
        "personalMeetingDate": null,
        "country": "India",
        "expiryDate": "2025-1",
        "pricePerOverall": null,
        "userCreatedBy": "KS",
        "companyStatus": "inactive"
      }
    ]
  });
});


module.exports = router;
