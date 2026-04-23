const express =  require('express');
const routes = express.Router();
const multer = require('multer');
const upload = multer();


/**
 * @swagger
 * tags:
 *   name: Global
 *   description: API's for Global .
 */

/**
 * @swagger
 * /global/delete-data:
 *   post:
 *     summary: Delete documents in live2apr index by query
 *     tags: [Global]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             example:
 *               query:
 *                 term:
 *                   fieldname: "value"
 *     responses:
 *       200:
 *         description: Documents deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 acknowledged:
 *                   type: boolean
 *                   example: true
 *       401:
 *         description: Unauthorized access
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 msg:
 *                   type: string
 *                   example: "You don't have access"
 */
routes.post('/delete-data', (req, res) => {
    res.status(200).json({ acknowledged: true });
  });
  
  /**
   * @swagger
   * /global/delete-data:
   *   post:
   *     summary: Delete documents in stagingindex by query
   *     tags: [Global]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             example:
   *               query:
   *                 term:
   *                   fieldname: "value"
   *     responses:
   *       200:
   *         description: Documents deleted successfully in staging index
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 acknowledged:
   *                   type: boolean
   *                   example: true
   *       401:
   *         description: Unauthorized access
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 msg:
   *                   type: string
   *                   example: "You don't have access"
   */
  routes.post('/staging/delete-data', (req, res) => {
    res.status(200).json({ acknowledged: true });
  });
  
  /**
   * @swagger
   * /global/update-data:
   *   post:
   *     summary: Update documents in stagingindex
   *     tags: [Global]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               searchQuery:
   *                 type: object
   *                 example:
   *                   match:
   *                     field: "value"
   *               updateEntryObj:
   *                 type: object
   *                 example:
   *                   fieldToUpdate: "newValue"
   *     responses:
   *       200:
   *         description: Documents updated successfully
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 result:
   *                   type: string
   *                   example: "updated"
   *       401:
   *         description: Unauthorized access
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 msg:
   *                   type: string
   *                   example: "You don't have access"
   */
  routes.post('/update-data', (req, res) => {
    res.status(200).json({ result: "updated" });
  });
  
  /**
   * @swagger
   * /global/v3-search:
   *   post:
   *     summary: Search curated data
   *     tags: [Global]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               keyword:
   *                 type: string
   *                 example: "pharmaceuticals"
   *     responses:
   *       200:
   *         description: Successfully fetched search results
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
   *                       id:
   *                         type: string
   *                         example: "abc123"
   *                       title:
   *                         type: string
   *                         example: "Global Pharma Trends"
   *                       industry:
   *                         type: string
   *                         example: "Healthcare"
   */
  routes.post('/v3-search', (req, res) => {
    res.status(200).json({
      response: true,
      result: [
        {
          "took": 64,
          "hits": {
              "total": {
                  "value": 12925,
                  "relation": "eq"
              },
              "max_score": null,
              "hits": []
          },
          "aggregations": {
              "hscodeCount": {
                  "doc_count_error_upper_bound": 0,
                  "sum_other_doc_count": 0,
                  "buckets": []
              }
          }
      }
      ]
    });
  });
  
  /**
   * @swagger
   *  /global/v3-search-cosmitrade:
   *   post:
   *     summary: Search with Cosmitrade curated data
   *     tags: [Global]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               keyword:
   *                 type: string
   *                 example: "cosmetics"
   *     responses:
   *       200:
   *         description: Successfully fetched Cosmitrade search results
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
   *                       id:
   *                         type: string
   *                         example: "cos123"
   *                       title:
   *                         type: string
   *                         example: "Cosmitrade Market Report"
   *                       industry:
   *                         type: string
   *                         example: "Cosmetics"
   */
  routes.post('/v3-search-cosmitrade', (req, res) => {
    res.status(200).json({
      response: true,
      result: [
        {
          "took": 64,
          "hits": {
              "total": {
                  "value": 12925,
                  "relation": "eq"
              },
              "max_score": null,
              "hits": []
          },
          "aggregations": {
              "hscodeCount": {
                  "doc_count_error_upper_bound": 0,
                  "sum_other_doc_count": 0,
                  "buckets": []
              }
          }
      }
      ]
    });
  });
  
  /**
   * @swagger
   *  /global/get-v2-excel:
   *   post:
   *     summary: Generate Excel export for search results
   *     tags: [Global]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               keyword:
   *                 type: string
   *                 example: "export"
   *     responses:
   *       200:
   *         description: Excel export job started successfully
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 jobId:
   *                   type: string
   *                   example: "job_12345"
   */
  routes.post('/get-v2-excel-cosmitrade', (req, res) => {
    res.status(200).json({
      "took": 2051,
      "hits": {
          "total": {
              "value": 12925,
              "relation": "eq"
          },
          "hits": []
      }
  });
  });
  /**
   * @swagger
   *  /global/globaldata02-search:
   *   post:
   *     summary: Search global data v2
   *     tags: [Global]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               keyword:
   *                 type: string
   *                 example: "global trade"
   *     responses:
   *       200:
   *         description: Successfully fetched global data search results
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
   *                       id:
   *                         type: string
   *                         example: "glob123"
   *                       title:
   *                         type: string
   *                         example: "Global Trade Report"
   *                       industry:
   *                         type: string
   *                         example: "Trade"
   */
  routes.post('/globaldata02-search', (req, res) => {
    res.status(200).json({
      response: true,
      result: [
        {
          id: "glob123",
          title: "Global Trade Report",
          industry: "Trade"
        }
      ]
    });
  });
  
  /**
   * @swagger
   *  /global/excel-global:
   *   post:
   *     summary: Generate Excel export for global data
   *     tags: [Global]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               keyword:
   *                 type: string
   *                 example: "global export"
   *     responses:
   *       200:
   *         description: Excel export job started successfully
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 jobId:
   *                   type: string
   *                   example: "job_67890"
   */
  routes.post('/globaldata02-search', (req, res) => {
    res.status(200).json({
      results: [
        {
          "took": 138,
          "hits": {
              "total": {
                  "value": 20332,
                  "relation": "eq"
              },
              "hits": []
          }
      }
      ]
    });
  });
  
  /**
   * @swagger
   *  /global/v3-search-cosmitrade-new:
   *   post:
   *     summary: New Cosmitrade search
   *     tags: [Global]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               keyword:
   *                 type: string
   *                 example: "cosmetics new"
   *     responses:
   *       200:
   *         description: Successfully fetched new Cosmitrade search results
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
   *                       id:
   *                         type: string
   *                         example: "cosnew123"
   *                       title:
   *                         type: string
   *                         example: "Cosmitrade New Report"
   *                       industry:
   *                         type: string
   *                         example: "Cosmetics"
   */
  routes.post('/v3-search-cosmitrade-new', (req, res) => {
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
   *  /global/v3-search-all:
   *   post:
   *     summary: Search all curated data combined
   *     tags: [Global]
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             type: object
   *             properties:
   *               keyword:
   *                 type: string
   *                 example: "all data"
   *     responses:
   *       200:
   *         description: Successfully fetched all combined search results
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
   *                       id:
   *                         type: string
   *                         example: "all123"
   *                       title:
   *                         type: string
   *                         example: "All Data Report"
   *                       industry:
   *                         type: string
   *                         example: "Various"
   */
  routes.post('/v3-search-all', (req, res) => {
    res.status(200).json({
      response: true,
      result: [
        {
          id: "all123",
          title: "All Data Report",
          industry: "Various"
        }
      ]
    });
  });


/**
 * @swagger
 *  /global/global-records-update:
 *   post:
 *     summary: Update global records with query and propagate changes to selected indices
 *     tags: [Global]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               query:
 *                 type: object
 *                 description: Elasticsearch update query with script
 *               countryList:
 *                 type: array
 *                 items:
 *                   type: string
 *                 description: List of countries to get indices for
 *             required:
 *               - query
 *               - countryList
 *     responses:
 *       200:
 *         description: Update success response
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               example:
 *                 message: Updated and propagated to selected indices, with new indices created if necessary
 *                 results:
 *                   took: 50
 *                   timed_out: false
 *                   total: 1234
 *                   updated: 56
 */
routes.post('/global-records-update', (req, res) => {
  res.json({
    message: "Updated and propagated to selected indices, with new indices created if necessary",
    results: {
      took: 50,
      timed_out: false,
      total: 1234,
      updated: 56
    }
  });
});


/**
 * @swagger
 *  /global/convert:
 *   post:
 *     summary: Upload Excel file for background processing conversion
 *     tags: [Global]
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
 *                 description: Excel file to upload
 *               data:
 *                 type: string
 *                 description: JSON string with chapter details
 *     responses:
 *       200:
 *         description: Job created successfully
 *         content:
 *           application/json:
 *             schema:
 *               example:
 *                 msg: Excel Sheet Uploaded, processing in background
 *                 jobId: "12345abcde"
 */

routes.post('/convert', upload.single('file'), (req, res) => {
  res.json({
    msg: 'Excel Sheet Uploaded, processing in background',
    jobId: '12345abcde'
  });
});

module.exports = routes;

/**
 * @swagger
 *  /global/status/{jobId}:
 *   get:
 *     summary: Get status and result of a file processing job
 *     tags: [Global]
 *     parameters:
 *       - name: jobId
 *         in: path
 *         required: true
 *         description: Job ID to check status
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Job status returned
 *         content:
 *           application/json:
 *             schema:
 *               example:
 *                 state: completed
 *                 progress: 100
 *                 result: "https://search-api-v2.apisatlas.com/convertedExcel/filename.xlsx"
 */
routes.get('/status/:jobId', (req, res) => {
    res.json({
      state: 'completed',
      progress: 100,
      result: 'https://search-api-v2.apisatlas.com/convertedExcel/filename.xlsx'
    });
  });
  

 /**
 * @swagger
 *  /global/search-index-v2:
 *   post:
 *     summary: Search documents in specified indices with optional aggregations
 *     tags: [Global]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               query:
 *                 type: object
 *                 description: Elasticsearch search query body
 *               indices:
 *                 oneOf:
 *                   - type: string
 *                   - type: array
 *                     items:
 *                       type: string
 *                 description: Index or indices to search in
 *     responses:
 *       200:
 *         description: Search results returned
 *         content:
 *           application/json:
 *             schema:
 *               example:
 *                 took: 15
 *                 hits:
 *                   total: 10
 *                   hits:
 *                     - _id: "abc123"
 *                       _score: 1.2
 *                       _source:
 *                         PRODUCT: "Example Product"
 *                         DATE: "2023-01-01"
 */
 routes.post('/search-index-v2', (req, res) => {
    res.json({
      took: 15,
      hits: {
        total: 10,
        hits: [
          {
            _id: 'abc123',
            _score: 1.2,
            _source: {
              PRODUCT: 'Example Product',
              DATE: '2023-01-01'
            }
          }
        ]
      }
    });
  });
  
/**
 * @swagger
 *  /global/search:
 *   post:
 *     summary: Search documents in default 'live2apr' index with optional aggregations
 *     tags: [Global]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             description: Elasticsearch search query body
 *     responses:
 *       200:
 *         description: Search results returned
 *         content:
 *           application/json:
 *             schema:
 *               example:
 *                 took: 20
 *                 hits:
 *                   total: 5
 *                   hits:
 *                     - _id: "xyz789"
 *                       _score: 1.0
 *                       _source:
 *                         PRODUCT: "Sample Product"
 *                         DATE: "2023-03-15"
 */
routes.post('/search', (req, res) => {
    res.json({
      took: 20,
      hits: {
        total: 5,
        hits: [
          {
            _id: 'xyz789',
            _score: 1.0,
            _source: {
              PRODUCT: 'Sample Product',
              DATE: '2023-03-15'
            }
          }
        ]
      }
    });
  });
/**
 * @swagger
 *  /global/excel/download:
 *   post:
 *     summary: Download Excel export from search results with batching and filters
 *     tags: [Global]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               query:
 *                 type: object
 *               type:
 *                 type: object
 *               list:
 *                 type: array
 *               isUnique:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Excel data generated
 *         content:
 *           application/json:
 *             schema:
 *               example:
 *                 filename: exported-data.xlsx
 *                 downloadUrl: "https://example.com/download/exported-data.xlsx"
 */
routes.post('/excel/download', (req, res) => {
    res.json({
      filename: 'exported-data.xlsx',
      downloadUrl: 'https://example.com/download/exported-data.xlsx'
    });
  });
  
/**
 * @swagger
 *  /global/search-update-entries:
 *   post:
 *     summary: Get aggregated search and update counts by user and chapter
 *     tags: [Global]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               id:
 *                 type: string
 *                 description: User ID or "ALL"
 *               chapter:
 *                 type: string
 *                 description: Chapter or "ALL"
 *               startDate:
 *                 type: string
 *                 format: date
 *               endDate:
 *                 type: string
 *                 format: date
 *     responses:
 *       200:
 *         description: Aggregated user search and update data
 *         content:
 *           application/json:
 *             schema:
 *               example:
 *                 userId: "user123"
 *                 chapter: "Chapter 29"
 *                 users:
 *                   "John Doe":
 *                     "Chapter 29":
 *                       searchCount: 25
 *                       updatedFields:
 *                         field1: 5
 *                         field2: 10
 */
routes.post('/search-update-entries', (req, res) => {
    res.json({
      userId: 'user123',
      chapter: 'Chapter 29',
      users: {
        'John Doe': {
          'Chapter 29': {
            searchCount: 25,
            updatedFields: {
              field1: 5,
              field2: 10
            }
          }
        }
      }
    });
  });
 /**
 * @swagger
 *  /global/v2-analytics:
 *   post:
 *     summary: Get analytics data filtered by chapter, user, date range, and search value
 *     tags: [Global]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               chapter:
 *                 type: string
 *               chaptype:
 *                 type: string
 *               user:
 *                 type: object
 *                 properties:
 *                   _id:
 *                     type: string
 *               startDate:
 *                 type: string
 *                 format: date
 *               endDate:
 *                 type: string
 *                 format: date
 *               searchValue:
 *                 type: string
 *     responses:
 *       200:
 *         description: Analytics data returned
 *         content:
 *           application/json:
 *             schema:
 *               example:
 *                 totalConsignment: 100
 *                 totalItems: 500
 *                 totalValue: 150000
 */
routes.post('/v2-analytics', (req, res) => {
    res.json({
      totalConsignment: 100,
      totalItems: 500,
      totalValue: 150000
    });
});
  


module.exports = routes;