const express = require("express");
const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Search
 *   description: APIs related to saved searches history
 */

/**
 * @swagger
 * /api/search/search/{type}/{id}:
 *   get:
 *     summary: Get saved searches by type and user ID
 *     tags: [Search]
 *     parameters:
 *       - in: path
 *         name: type
 *         schema:
 *           type: string
 *         required: true
 *         description: Type of search (e.g. COMPANY, PRODUCT, GEOGRAPHY)
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: User ID or identifier for saved searches
 *     responses:
 *       200:
 *         description: Saved search data returned successfully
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
 *                     COMPANY:
 *                       type: array
 *                       items:
 *                         type: object
 *                     PRODUCT:
 *                       type: array
 *                       items:
 *                         type: object
 *                         properties:
 *                           operatorList:
 *                             type: array
 *                             items: {}
 *                           saveSearchFieldData:
 *                             type: array
 *                             items: {}
 *                           _id:
 *                             type: string
 *                             example: "6825b9e40606ef1b86de0a8d"
 *                           advancedSearchList:
 *                             type: string
 *                             example: '[{"chapter":"EXPORT","field":"UNIQUE_PRODUCT_NAME","text":""}]'
 *                           chapter:
 *                             type: string
 *                             example: "29"
 *                           selectedType:
 *                             type: string
 *                             example: "EXPORT"
 *                           query:
 *                             type: string
 *                           aggsQuery:
 *                             type: string
 *                           isData:
 *                             type: string
 *                             example: "curated"
 *                           name:
 *                             type: string
 *                             example: "save"
 *                           applyFilter:
 *                             type: boolean
 *                             example: false
 *                           metaUpdatedFields:
 *                             type: string
 *                           metaSelectedBackButton:
 *                             type: string
 *                           saveSearchRegionVal:
 *                             type: string
 *                           multiImpExpVal:
 *                             type: string
 *                           multipleSearchList:
 *                             type: string
 *                           checkImpExpValue:
 *                             type: string
 *                           saveSearchMoreInfoVal:
 *                             type: boolean
 *                             example: false
 *                           magicButton:
 *                             type: boolean
 *                             example: false
 *                           buttonColor:
 *                             type: object
 *                             properties:
 *                               Year:
 *                                 type: string
 *                               custom:
 *                                 type: boolean
 *                           kgsItem:
 *                             type: string
 *                           userId:
 *                             type: string
 *                             example: "669a570f747c5d17273ef966"
 *                           createdAt:
 *                             type: string
 *                             format: date-time
 *                           updatedAt:
 *                             type: string
 *                             format: date-time
 *                           __v:
 *                             type: integer
 *                             example: 0
 *                     GEOGRAPHY:
 *                       type: array
 *                       items:
 *                         type: object
 */

router.get("/search/:type/:id", (req, res) => {
  const { type, id } = req.params;
  res.status(200).json({
    response: true,
    result: {
      COMPANY: [],
      PRODUCT: [
        {
          operatorList: [],
          saveSearchFieldData: [],
          _id: "6825b9e40606ef1b86de0a8d",
          advancedSearchList: '[{"chapter":"EXPORT","field":"UNIQUE_PRODUCT_NAME","text":""}]',
          chapter: "29",
          selectedType: "EXPORT",
          query: '{"query":{"bool":{"must":[{"query_string":{"query":"((UNIQUE_PRODUCT_NAME.keyword: (DOWTHERM\\\\ A)))","default_operator":"and"}},{"match":{"CHAPTER":29}},{"match":{"CHAPTYPE":"EXPORT"}}],"must_not":[],"filter":[{"bool":{"should":[]}}]}},"sort":[{"DATE":{"order":"desc"}}],"size":100,"from":0,"track_total_hits":true}',
          aggsQuery: '{"query":{"bool":{........',
          isData: "curated",
          name: "save",
          applyFilter: false,
          metaUpdatedFields: '{"CHAPTER":{"$in":[]}, "CHAPTYPE":{"$in":[]}}',
          metaSelectedBackButton: "[]",
          saveSearchRegionVal: '""',
          multiImpExpVal: '[["DOWTHERM A"]]',
          multipleSearchList: '[{"type":"EXPORT","field":"UNIQUE_PRODUCT_NAME","text":["DOWTHERM A"],"label":"DOWTHERM A | 8004-13-5","casNumber":"8004-13-5"}]',
          checkImpExpValue: '{"exporter":false,"importer":false}',
          saveSearchMoreInfoVal: false,
          magicButton: false,
          buttonColor: { Year: "", custom: false },
          kgsItem: '{"UNIT":"","CHAPTER":29,"CHAPTYPE":"EXPORT","SEARCHFIELD":"UNIQUE_PRODUCT_NAME"}',
          userId: "669a570f747c5d17273ef966",
          createdAt: "2025-05-15T09:54:44.449Z",
          updatedAt: "2025-05-15T09:54:44.449Z",
          __v: 0
        }
      ],
      GEOGRAPHY: []
    }
  });
});

module.exports = router;
