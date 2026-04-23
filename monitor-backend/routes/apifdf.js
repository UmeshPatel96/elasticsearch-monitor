const express = require('express');
const routes = express.Router();

/**
 * @swagger
 * tags:
 *   name: Apifdf
 *   description: APIs for analytics and data search
 */

/**
 * @swagger
 * /v3-search:
 *   post:
 *     summary: Search curated data
 *     tags: [Apifdf]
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
 * /v3-search-cosmitrade:
 *   post:
 *     summary: Search curated data for Cosmitrade
 *     tags: [Apifdf]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               keyword:
 *                 type: string
 *                 example: "textiles"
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
 *                         example: "cosmi001"
 *                       title:
 *                         type: string
 *                         example: "Textile Import Analysis"
 *                       sector:
 *                         type: string
 *                         example: "Apparel"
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
 * /get-v2-excel:
 *   post:
 *     summary: Get Excel export for curated data search
 *     tags: [Apifdf]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               keyword:
 *                 type: string
 *                 example: "electronics"
 *     responses:
 *       200:
 *         description: Successfully generated Excel export data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 response:
 *                   type: boolean
 *                   example: true
 *                 fileUrl:
 *                   type: string
 *                   example: "https://example.com/exports/electronics.xlsx"
 */
routes.post('/get-v2-excel', (req, res) => {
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
 * /get-v2-excel-cosmitrade:
 *   post:
 *     summary: Get Excel export for Cosmitrade curated data
 *     tags: [Apifdf]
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
 *         description: Successfully generated Excel export for Cosmitrade
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 response:
 *                   type: boolean
 *                   example: true
 *                 fileUrl:
 *                   type: string
 *                   example: "https://example.com/exports/cosmetics-cosmitrade.xlsx"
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
 * /v3-home:
 *   post:
 *     summary: Get home page analytics data
 *     tags: [Apifdf]
 *     responses:
 *       200:
 *         description: Home page analytics data fetched
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 response:
 *                   type: boolean
 *                   example: true
 *                 stats:
 *                   type: object
 *                   properties:
 *                     visitors:
 *                       type: integer
 *                       example: 1024
 *                     sales:
 *                       type: integer
 *                       example: 256
 */
routes.post('/v3-home', (req, res) => {
  res.status(200).json({
    took: 43,
    hits: {
      total: {
        value: 2154,
        relation: "eq"
      },
      max_score: null,
      hits: []
    },
    aggregations: {
      importerUniqueCount: {
        value: 415
      },
      unitCount: {
        doc_count_error_upper_bound: 0,
        sum_other_doc_count: 160,
        buckets: [
          {
            key: "KGS",
            doc_count: 1994,
            qlt_avg: {
              value: 21302003.412413627
            },
            sum_values: {
              value: 96968521.5984911
            }
          }
        ]
      },
      exporterUniqueCount: {
        value: 162
      },
      destinationCount: {
        value: 107
      }
    }
  });
});

/**
 * @swagger
 * /v3-home-search:
 *   post:
 *     summary: Search analytics data on home page
 *     tags: [Apifdf]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               query:
 *                 type: string
 *                 example: "market trends"
 *     responses:
 *       200:
 *         description: Successfully fetched home page search analytics data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 response:
 *                   type: boolean
 *                   example: true
 *                 results:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       keyword:
 *                         type: string
 *                         example: "market trends"
 *                       count:
 *                         type: integer
 *                         example: 150
 */
routes.post('/v3-home-search', (req, res) => {
  res.status(200).json({
    "took": 147,
    "hits": {
        "total": {
            "value": 18736,
            "relation": "eq"
        },
        "max_score": null,
        "hits": []
    },
    "aggregations": {
        "searchOptions": {
            "doc_count_error_upper_bound": 0,
            "sum_other_doc_count": 0,
            "buckets": []
        }
    }
});
});

/**
 * @swagger
 * /globaldata02-search:
 *   post:
 *     summary: Search curated data
 *     tags: [Apifdf]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               keyword:
 *                 type: string
 *                 example: "automobiles"
 *     responses:
 *       200:
 *         description: Successfully fetched global data v2 search results
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 response:
 *                   type: boolean
 *                   example: true
 *                 results:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         example: "global002"
 *                       title:
 *                         type: string
 *                         example: "Automobile Industry Report"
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
 * /excel-global:
 *   post:
 *     summary: Generate Excel export for global dataset
 *     tags: [Apifdf]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               keyword:
 *                 type: string
 *                 example: "furniture"
 *     responses:
 *       200:
 *         description: Successfully generated global dataset Excel export
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 response:
 *                   type: boolean
 *                   example: true
 *                 fileUrl:
 *                   type: string
 *                   example: "https://example.com/exports/furniture-global.xlsx"
 */
routes.post('/excel-global', (req, res) => {
  res.status(200).json({
    took: 132,
    hits: {
      total: {
        value: 12,
        relation: "eq"
      },
      hits: []
    }
  });
});


/**
 * @swagger
 * /v3-search-cosmitrade-new:
 *   post:
 *     summary: Search new Cosmitrade curated data
 *     tags: [Apifdf]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               keyword:
 *                 type: string
 *                 example: "beauty products"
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
 *                 results:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         example: "cosmi-new-01"
 *                       title:
 *                         type: string
 *                         example: "Beauty Products Market Analysis"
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
 * /v3-hscode-finder:
 *   post:
 *     summary: Find HS code details for given product keyword
 *     tags: [Apifdf]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               productName:
 *                 type: string
 *                 example: "mobile phone"
 *     responses:
 *       200:
 *         description: Successfully fetched HS code information
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 response:
 *                   type: boolean
 *                   example: true
 *                 hsCode:
 *                   type: string
 *                   example: "8517.12"
 *                 description:
 *                   type: string
 *                   example: "Telephones for cellular networks"
 */
routes.post('/v3-hscode-finder', (req, res) => {
  res.status(200).json({
    "took": 47,
    "hits": {
        "total": {
            "value": 2316,
            "relation": "eq"
        },
        "max_score": null,
        "hits": []
    },
    "aggregations": {
        "importerUniqueCount": {
            "value": 450
        },
        "unitCount": {
            "doc_count_error_upper_bound": 0,
            "sum_other_doc_count": 210,
            "buckets": []
        },
        "originCount": {
            "doc_count_error_upper_bound": 0,
            "sum_other_doc_count": 0,
            "buckets": []
        },
        "exporterUniqueCount": {
            "value": 205
        },
        "hscodeCount": {
            "doc_count_error_upper_bound": 0,
            "sum_other_doc_count": 0,
            "buckets": []
        },
        "destinationCount": {
            "doc_count_error_upper_bound": 0,
            "sum_other_doc_count": 0,
            "buckets": []
        }
    }
});
});


module.exports = routes;
