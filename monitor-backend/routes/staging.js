const express = require('express');
const router = express.Router();



/**
 * @swagger
 * tags:
 *   name: Staging V2
 *   description: Get Excel download count of user
 */

/**
 * @swagger
 * /api/staging/excel/convert:
 *   post:
 *     tags:
 *       - Staging V2
 *     summary: Convert data to Excel format (v2)
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *                 description: File to convert to Excel
 *             example:
 *               file: (binary file)
 *     responses:
 *       200:
 *         description: Excel conversion result
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Excel conversion jobs initiated
 *                 jobs:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       jobId:
 *                         type: string
 *                         example: job20001
 *                       status:
 *                         type: string
 *                         example: started
 *                       fileName:
 *                         type: string
 *                         example: finance_q1.xlsx
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                         example: 2025-05-23T10:15:00Z
 *                       error:
 *                         type: string
 *                         example: Corrupted file
 */

router.post('/excel/convert', (req, res) => {
  res.json({
    message: "Excel conversion jobs initiated",
    jobs: [
      { jobId: "job20001", status: "started", fileName: "finance_q1.xlsx", createdAt: "2025-05-23T10:15:00Z" },
      { jobId: "job20002", status: "failed", fileName: "hr_records.xlsx", createdAt: "2025-05-23T10:14:00Z", error: "Corrupted file" },
      { jobId: "job20003", status: "started", fileName: "marketing_plan.xlsx", createdAt: "2025-05-23T10:13:00Z" },
      { jobId: "job20004", status: "failed", fileName: "product_list.xlsx", createdAt: "2025-05-23T10:12:00Z", error: "Sheet format mismatch" },
      { jobId: "job20005", status: "started", fileName: "team_targets.xlsx", createdAt: "2025-05-23T10:11:00Z" }
    ]
  });
});

/**
 * @swagger
 * /api/staging/excel/status/{jobId}:
 *   get:
 *     tags:
 *       - Staging V2
 *     summary: Get status of Excel conversion job by Job ID
 *     parameters:
 *       - name: jobId
 *         in: path
 *         required: true
 *         description: Job ID to check status for
 *         schema:
 *           type: string
 *           example: job20001
 *     responses:
 *       200:
 *         description: Job status response
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 jobId:
 *                   type: string
 *                   example: job20001
 *                 status:
 *                   type: string
 *                   example: completed
 *                 progress:
 *                   type: integer
 *                   example: 100
 *                 error:
 *                   type: string
 *                   example: Corrupted file
 *       404:
 *         description: Job not found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: Job not found
 *                 jobId:
 *                   type: string
 *                   example: job99999
 */
router.get('/excel/status/:jobId', (req, res) => {
  const { jobId } = req.params;

  const statusMap = {
    job20001: { status: "completed", progress: 100 },
    job20002: { status: "failed", progress: 0, error: "Corrupted file" },
    job20003: { status: "processing", progress: 65 },
    job20004: { status: "failed", progress: 0, error: "Sheet format mismatch" },
    job20005: { status: "started", progress: 10 }
  };

  const result = statusMap[jobId];

  if (result) {
    res.json({ jobId, ...result });
  } else {
    res.status(404).json({ message: "Job not found", jobId });
  }
});

/**
 * @swagger
 * /api/staging/users/getexcelcount:
 *   get:
 *     tags:
 *       - Staging V2
 *     summary: Get Excel download count of user
 *     responses:
 *       200:
 *         description: Excel download count returned
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   userId:
 *                     type: string
 *                     example: user123
 *                   downloadCount:
 *                     type: integer
 *                     example: 42
 */

router.get('/users/getexcelcount', (req, res) => {
  const userExcelCounts = [
    { userId: "user123", downloadCount: 42 },
    { userId: "user456", downloadCount: 17 },
    { userId: "user789", downloadCount: 0 },
    { userId: "user321", downloadCount: 105 },
    { userId: "user654", downloadCount: 8 }
  ];

  res.json(userExcelCounts);
});

/**
 * @swagger
 * /api/staging/users/get-company-excel:
 *   get:
 *     tags:
 *       - Staging V2
 *     summary: Download Staging V2 of companies
 *     parameters:
 *       - in: query
 *         name: data
 *         required: true
 *         description: Filter for active or inactive users
 *         schema:
 *           type: string
 *           enum: [active, inactive]
 *           example: active
 *     responses:
 *       200:
 *         description: List of company data for Excel download
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   companyId:
 *                     type: string
 *                     example: comp1
 *                   status:
 *                     type: string
 *                     example: active
 *                   name:
 *                     type: string
 *                     example: Company One
 */
router.get('/users/get-company-excel', (req, res) => {
    const { data } = req.query; // active or inactive
    res.json([
      { companyId: "comp1", status: data || "active", name: "Company One" },
      { companyId: "comp2", status: data || "active", name: "Company Two" },
      { companyId: "comp3", status: data || "active", name: "Company three" },
      { companyId: "comp4", status: data || "active", name: "Company four" },
      { companyId: "comp5", status: data || "active", name: "Company five" }
    ]);
  });

/**
 * @swagger
 * /api/staging/elastic/raw-search:
 *   post:
 *     tags:
 *       - Staging V2
 *     summary: Perform raw Elasticsearch search
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             description: Search query body
 *             example:
 *               query:
 *                 match:
 *                   category: Metals
 *     responses:
 *       200:
 *         description: Elasticsearch raw search result
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 hits:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _index:
 *                         type: string
 *                         example: products
 *                       _type:
 *                         type: string
 *                         example: _doc
 *                       _id:
 *                         type: string
 *                         example: "1"
 *                       _score:
 *                         type: number
 *                         example: 1.0
 *                       _source:
 *                         type: object
 *                         properties:
 *                           name:
 *                             type: string
 *                             example: Aluminum Sheets
 *                           category:
 *                             type: string
 *                             example: Metals
 *                           price:
 *                             type: number
 *                             example: 1200
 *                           availability:
 *                             type: string
 *                             example: In Stock
 *                 total:
 *                   type: integer
 *                   example: 5
 *                 message:
 *                   type: string
 *                   example: Raw Elasticsearch search simulated
 */
router.post('/elastic/raw-search', (req, res) => {
  const response = {
    hits: [
      {
        _index: "products",
        _type: "_doc",
        _id: "1",
        _score: 1.0,
        _source: {
          name: "Aluminum Sheets",
          category: "Metals",
          price: 1200,
          availability: "In Stock"
        }
      },
      {
        _index: "products",
        _type: "_doc",
        _id: "2",
        _score: 0.9,
        _source: {
          name: "Copper Wire",
          category: "Metals",
          price: 850,
          availability: "Out of Stock"
        }
      },
      {
        _index: "products",
        _type: "_doc",
        _id: "3",
        _score: 0.95,
        _source: {
          name: "Plastic Granules",
          category: "Polymers",
          price: 450,
          availability: "In Stock"
        }
      },
      {
        _index: "products",
        _type: "_doc",
        _id: "4",
        _score: 0.92,
        _source: {
          name: "Rubber Sheets",
          category: "Elastomers",
          price: 680,
          availability: "Limited"
        }
      },
      {
        _index: "products",
        _type: "_doc",
        _id: "5",
        _score: 0.87,
        _source: {
          name: "Steel Rods",
          category: "Metals",
          price: 1500,
          availability: "In Stock"
        }
      }
    ],
    total: 5,
    message: "Raw Elasticsearch search simulated"
  };

  res.json(response);
});

/**
 * @swagger
 * /api/staging/v3-search:
 *   post:
 *     tags:
 *       - Staging V2
 *     summary: Search with v3 index in Elasticsearch
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             description: Elasticsearch query payload
 *             example:
 *               query:
 *                 bool:
 *                   must:
 *                     - match:
 *                         productName: Steel
 *                   filter:
 *                     - term:
 *                         country: India
 *     responses:
 *       200:
 *         description: Search results
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 results:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         example: v301
 *                       hsCode:
 *                         type: string
 *                         example: 7208.51.00
 *                       productName:
 *                         type: string
 *                         example: Hot Rolled Steel Coils
 *                       country:
 *                         type: string
 *                         example: India
 *                       value:
 *                         type: integer
 *                         example: 1020000
 *                       quantity:
 *                         type: string
 *                         example: 500 MT
 *                       year:
 *                         type: integer
 *                         example: 2024
 *                       month:
 *                         type: string
 *                         example: March
 *                 count:
 *                   type: integer
 *                   example: 5
 *                 message:
 *                   type: string
 *                   example: v3 Elasticsearch search results
 */

router.post('/v3-search', (req, res) => {
  const response = {
    results: [
      {
        id: "v301",
        hsCode: "7208.51.00",
        productName: "Hot Rolled Steel Coils",
        country: "India",
        value: 1020000,
        quantity: "500 MT",
        year: 2024,
        month: "March"
      },
      {
        id: "v302",
        hsCode: "3901.10.10",
        productName: "Polyethylene Granules",
        country: "China",
        value: 760000,
        quantity: "200 MT",
        year: 2024,
        month: "February"
      },
      {
        id: "v303",
        hsCode: "7403.21.00",
        productName: "Refined Copper Cathodes",
        country: "Chile",
        value: 1290000,
        quantity: "300 MT",
        year: 2023,
        month: "December"
      },
      {
        id: "v304",
        hsCode: "2711.11.00",
        productName: "Liquefied Natural Gas",
        country: "Qatar",
        value: 3150000,
        quantity: "1000 MT",
        year: 2024,
        month: "January"
      },
      {
        id: "v305",
        hsCode: "8544.49.99",
        productName: "Insulated Electrical Cables",
        country: "Germany",
        value: 470000,
        quantity: "150 MT",
        year: 2024,
        month: "April"
      }
    ],
    count: 5,
    message: "v3 Elasticsearch search results"
  };

  res.json(response);
});

/**
* @swagger
* /api/staging/globaldata02-search:
*   post:
*     tags:
*       - Staging V2
*     summary: Search global data version 2
*     requestBody:
*       required: true
*       content:
*         application/json:
*           schema:
*             type: object
*             description: Search filters and parameters
*     responses:
*       200:
*         description: Search results
*         content:
*           application/json:
*             schema:
*               type: object
*/
router.post('/globaldata02-search', (req, res) => {
 const results = [
   {
     recordId: "gd2001",
     hsCode: "2710.19",
     productName: "Petroleum oils, other than crude",
     exporterCountry: "Saudi Arabia",
     importerCountry: "India",
     tradeValueUSD: 1200000,
     tradeQuantity: "1500 barrels",
     shipmentDate: "2024-04-10"
   },
   {
     recordId: "gd2002",
     hsCode: "8528.72",
     productName: "Monitors and projectors",
     exporterCountry: "China",
     importerCountry: "USA",
     tradeValueUSD: 350000,
     tradeQuantity: "1200 units",
     shipmentDate: "2024-03-28"
   },
   {
     recordId: "gd2003",
     hsCode: "8471.30",
     productName: "Portable digital automatic data processing machines",
     exporterCountry: "South Korea",
     importerCountry: "Germany",
     tradeValueUSD: 850000,
     tradeQuantity: "450 units",
     shipmentDate: "2024-02-15"
   },
   {
     recordId: "gd2004",
     hsCode: "6403.99",
     productName: "Footwear with outer soles of rubber",
     exporterCountry: "Vietnam",
     importerCountry: "UK",
     tradeValueUSD: 220000,
     tradeQuantity: "4000 pairs",
     shipmentDate: "2024-05-03"
   },
   {
     recordId: "gd2005",
     hsCode: "0303.49",
     productName: "Frozen Pacific salmon",
     exporterCountry: "Norway",
     importerCountry: "France",
     tradeValueUSD: 180000,
     tradeQuantity: "2500 kg",
     shipmentDate: "2024-01-25"
   }
 ];

 res.json({ results, count: results.length, message: "Global data v2 search results" });
});

/**
* @swagger
* /api/staging/excel-global:
*   post:
*     tags:
*       - Staging V2
*     summary: Download global data Excel
*     requestBody:
*       required: true
*       content:
*         application/json:
*           schema:
*             type: object
*             description: Filters for global Excel export
*     responses:
*       200:
*         description: Excel download response
*         content:
*           application/json:
*             schema:
*               type: object
*/
const excelGlobalResponses = [
 { status: "success", message: "Global Excel export started", jobId: "jobA001" },
 { status: "success", message: "Global Excel export started", jobId: "jobA002" },
 { status: "failed", message: "Global Excel export failed due to server error", jobId: "jobA003" },
 { status: "success", message: "Global Excel export started", jobId: "jobA004" },
 { status: "pending", message: "Global Excel export is pending", jobId: "jobA005" }
];

let callCount = 0;

router.post('/excel-global', (req, res) => {
 const response = excelGlobalResponses[callCount % excelGlobalResponses.length];
 callCount++;
 res.json(response);
});

/**
* @swagger
* /api/staging/v3-search-cosmitrade-new:
*   post:
*     tags:
*       - Staging V2
*     summary: Search Cosmitrade new version in Elasticsearch
*     requestBody:
*       required: true
*       content:
*         application/json:
*           schema:
*             type: object
*             description: Search query for Cosmitrade
*     responses:
*       200:
*         description: Search results for Cosmitrade
*         content:
*           application/json:
*             schema:
*               type: object
*/
router.post('/v3-search-cosmitrade-new', (req, res) => {
  res.status(200).json({
    response: true,
    results: [
      {
        "took": 46,
        "hits": {
            "total": {
                "value": 12925,
                "relation": "eq"
            },
            "max_score": null,
            "hits": []
        },
        "aggregations": {
            "product_groupCount": {
                "doc_count_error_upper_bound": 0,
                "sum_other_doc_count": 0,
                "buckets": []
            }
        }
    }]
  });
});

/**
* @swagger
* /api/staging/v3-search-cosmitrade:
*   post:
*     tags:
*       - Staging V2
*     summary: Search Cosmitrade data
*     requestBody:
*       required: true
*       content:
*         application/json:
*           schema:
*             type: object
*             description: Search payload for Cosmitrade data
*     responses:
*       200:
*         description: Cosmitrade search results
*         content:
*           application/json:
*             schema:
*               type: object
*/
const cosmitradeResponsess = [
 { results: [], count: 0, message: "Cosmitrade search results - no results found" },
 { results: [{ id: 101, product: "Item X", price: 120 }], count: 1, message: "Cosmitrade search results - 1 item found" },
 { results: [
     { id: 102, product: "Item Y", price: 150 },
     { id: 103, product: "Item Z", price: 180 }
   ], count: 2, message: "Cosmitrade search results - 2 items found" },
 { results: [
     { id: 104, product: "Item A", price: 200 },
     { id: 105, product: "Item B", price: 220 },
     { id: 106, product: "Item C", price: 250 }
   ], count: 3, message: "Cosmitrade search results - 3 items found" },
 { results: [], count: 0, message: "Cosmitrade search error - please try again later" }
];

let cosmitradeCallCountss = 0;

router.post('/v3-search-cosmitrade', (req, res) => {
 // Note: fixing variable usage from 'callCount' to 'cosmitradeCallCounts'
 const response = cosmitradeResponsess[cosmitradeCallCounts % cosmitradeResponsess.length];
 cosmitradeCallCountss++;
 res.json(response);
});

/**
* @swagger
* /api/staging/v3-search-all:
*   post:
*     tags:
*       - Staging V2
*     summary: Search all data indices
*     requestBody:
*       required: true
*       content:
*         application/json:
*           schema:
*             type: object
*             description: Search parameters
*     responses:
*       200:
*         description: Search results from all indices
*         content:
*           application/json:
*             schema:
*               type: object
*/
const allSearchResponses = [
 { results: [], count: 0, message: "Search results from all indices - no results found" },
 { results: [{ id: 201, title: "Report A", category: "Finance" }], count: 1, message: "Search results from all indices - 1 item found" },
 { results: [
     { id: 202, title: "Report B", category: "Health" },
     { id: 203, title: "Report C", category: "Technology" }
   ], count: 2, message: "Search results from all indices - 2 items found" },
 { results: [
     { id: 204, title: "Report D", category: "Education" },
     { id: 205, title: "Report E", category: "Finance" },
     { id: 206, title: "Report F", category: "Energy" }
   ], count: 3, message: "Search results from all indices - 3 items found" },
 { results: [], count: 0, message: "Search all error - try again later" }
];

let allSearchCallCount = 0;

router.post('/v3-search-all', (req, res) => {
 const response = allSearchResponses[allSearchCallCount % allSearchResponses.length];
 allSearchCallCount++;
 res.json(response);
});

module.exports = router;


/**
 * @swagger
 * /api/staging/v3-cosmitrade-latest:
 *   post:
 *     tags:
 *       - Staging V2
 *     summary: Latest Cosmitrade search
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             description: Search filters for latest Cosmitrade data
 *             example:
 *               query: "cosmetics"
 *               country: "France"
 *               dateFrom: "2025-01-01"
 *               dateTo: "2025-05-01"
 *     responses:
 *       200:
 *         description: Latest Cosmitrade search results
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 */
const cosmitradeLatestResponses = [
  { results: [], count: 0, message: "Latest Cosmitrade data - no results found" },
  { results: [{ id: 301, product: "Cosmetic Cream", country: "France" }], count: 1, message: "Latest Cosmitrade data - 1 record found" },
  { results: [
      { id: 302, product: "Lipstick", country: "Italy" },
      { id: 303, product: "Perfume", country: "Spain" }
    ], count: 2, message: "Latest Cosmitrade data - 2 records found" },
  { results: [
      { id: 304, product: "Shampoo", country: "Germany" },
      { id: 305, product: "Moisturizer", country: "USA" },
      { id: 306, product: "Hair Oil", country: "India" }
    ], count: 3, message: "Latest Cosmitrade data - 3 records found" },
  { results: [], count: 0, message: "Error fetching latest Cosmitrade data" }
];

let cosmitradeCallCounts = 0;

router.post('/v3-cosmitrade-latest', (req, res) => {
  const response = cosmitradeLatestResponses[cosmitradeCallCount % cosmitradeLatestResponses.length];
  cosmitradeCallCounts++;
  res.json(response);
});

  
/**
 * @swagger
 * /api/staging/get-v2-excel-sample:
 *   post:
 *     tags:
 *       - Staging V2
 *     summary: Get sample Staging V2 for version 2 export
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             description: Sample Excel export request body
 *             example:
 *               exportType: "full"
 *               filters:
 *                 category: "cosmetics"
 *                 dateRange:
 *                   start: "2025-01-01"
 *                   end: "2025-05-01"
 *     responses:
 *       200:
 *         description: Sample Staging V2 returned
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 */
const sampleDataSets = [
  { sampleData: [{ id: 1, name: "Sample Staging V2 - Set 1" }], message: "Sample Staging V2 returned - Set 1" },
  { sampleData: [{ id: 2, name: "Sample Staging V2 - Set 2" }], message: "Sample Staging V2 returned - Set 2" },
  { sampleData: [{ id: 3, name: "Sample Staging V2 - Set 3" }], message: "Sample Staging V2 returned - Set 3" },
  { sampleData: [{ id: 4, name: "Sample Staging V2 - Set 4" }], message: "Sample Staging V2 returned - Set 4" },
  { sampleData: [{ id: 5, name: "Sample Staging V2 - Set 5" }], message: "Sample Staging V2 returned - Set 5" }
];

let sampleCallCount = 0;

router.post('/get-v2-excel-sample', (req, res) => {
  const response = sampleDataSets[sampleCallCount % sampleDataSets.length];
  sampleCallCount++;
  res.json(response);
});

/**
 * @swagger
 * /api/staging/analytics-v3-home:
 *   post:
 *     tags:
 *       - Staging V2
 *     summary: Fetch analytics data for home page v3
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             description: Analytics query parameters
 *             example:
 *               dateFrom: "2025-05-01"
 *               dateTo: "2025-05-22"
 *               metrics: ["visits", "users"]
 *     responses:
 *       200:
 *         description: Analytics results
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 */

const analyticsData = [
  { analytics: { visits: 1234, users: 567 }, message: "Analytics data for home page - snapshot 1" },
  { analytics: { visits: 2345, users: 789 }, message: "Analytics data for home page - snapshot 2" },
  { analytics: { visits: 3456, users: 890 }, message: "Analytics data for home page - snapshot 3" },
  { analytics: { visits: 4567, users: 1234 }, message: "Analytics data for home page - snapshot 4" },
  { analytics: { visits: 5678, users: 2345 }, message: "Analytics data for home page - snapshot 5" }
];
let analyticsCallCount = 0;
router.post('/analytics-v3-home', (req, res) => {
  const response = analyticsData[analyticsCallCount % analyticsData.length];
  analyticsCallCount++;
  res.json(response);
});


/**
 * @swagger
 * /api/staging/v3-monitoring-elastic:
 *   get:
 *     tags:
 *       - Staging V2
 *     summary: Get Elasticsearch cluster monitoring data
 *     responses:
 *       200:
 *         description: Elasticsearch monitoring info
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 clusterStatus:
 *                   type: string
 *                   example: "green"
 *                 nodesCount:
 *                   type: integer
 *                   example: 5
 *                 message:
 *                   type: string
 *                   example: "Elasticsearch cluster is healthy"
 */

const monitoringData = [
  { clusterStatus: "green", nodesCount: 5, message: "Elasticsearch cluster is healthy" },
  { clusterStatus: "yellow", nodesCount: 4, message: "Elasticsearch cluster has warnings" },
  { clusterStatus: "red", nodesCount: 3, message: "Elasticsearch cluster is down" },
  { clusterStatus: "green", nodesCount: 6, message: "Elasticsearch cluster running optimally" },
  { clusterStatus: "yellow", nodesCount: 5, message: "Elasticsearch cluster experiencing issues" }
];

let monitoringCallCount = 0;

router.get('/v3-monitoring-elastic', (req, res) => {
  const response = monitoringData[monitoringCallCount % monitoringData.length];
  monitoringCallCount++;
  res.json(response);
});


/**
 * @swagger
 * /api/staging/v3-nodes-elastic:
 *   get:
 *     tags:
 *       - Staging V2
 *     summary: Get Elasticsearch nodes info
 *     responses:
 *       200:
 *         description: Elasticsearch nodes information
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 nodes:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         example: "node1"
 *                       status:
 *                         type: string
 *                         example: "active"
 *                 message:
 *                   type: string
 *                   example: "Elasticsearch nodes info - 2 active nodes"
 */
const elasticNodesData = [
  {
    nodes: [
      { id: "node1", status: "active" },
      { id: "node2", status: "active" }
    ],
    message: "Elasticsearch nodes info - 2 active nodes"
  },
  {
    nodes: [
      { id: "node1", status: "active" },
      { id: "node2", status: "inactive" },
      { id: "node3", status: "active" }
    ],
    message: "Elasticsearch nodes info - 3 nodes, 1 inactive"
  },
  {
    nodes: [
      { id: "node1", status: "inactive" },
      { id: "node2", status: "inactive" },
      { id: "node3", status: "inactive" }
    ],
    message: "Elasticsearch nodes info - All nodes inactive"
  },
  {
    nodes: [
      { id: "node1", status: "active" },
      { id: "node2", status: "active" },
      { id: "node3", status: "active" },
      { id: "node4", status: "active" }
    ],
    message: "Elasticsearch nodes info - 4 active nodes"
  },
  {
    nodes: [],
    message: "Elasticsearch nodes info - No nodes found"
  }
];

let elasticNodesCallCount = 0;

router.get('/v3-nodes-elastic', (req, res) => {
  const response = elasticNodesData[elasticNodesCallCount % elasticNodesData.length];
  elasticNodesCallCount++;
  res.json(response);
});


module.exports = router;
