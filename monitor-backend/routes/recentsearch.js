const express = require('express');
const routes = express.Router();

/**
 * @swagger
 * tags:
 *   name: Recent Searches
 *   description: APIs for managing user's recent curated searches
 */

/**
 * @swagger
 * /api/recent/curated/{id}:
 *   get:
 *     summary: Get user's recent curated searches in paginated chunks
 *     tags: [Recent Searches]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: User ID
 *         schema:
 *           type: string
 *           example: "61c75b8a84b4caaeae87a085"
 *       - in: header
 *         name: from
 *         required: true
 *         description: Count to paginate recent searches (10 per chunk)
 *         schema:
 *           type: integer
 *           example: 0
 *     responses:
 *       200:
 *         description: Successfully fetched recent curated searches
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
 *                       isFavourite:
 *                         type: boolean
 *                         example: false
 *                       isRecent:
 *                         type: boolean
 *                         example: true
 *                       _id:
 *                         type: string
 *                         example: "682591fdc9d54195a0729e6d"
 *                       advancedSearchList:
 *                         type: string
 *                         example: "[{\"chapter\":\"EXPORT\",\"field\":\"PRODUCT\",\"text\":\"\"}]"
 *                       operatorList:
 *                         type: string
 *                         example: "[]"
 *                       selectedChapter:
 *                         type: string
 *                         example: "\"SPICES\""
 *                       selectedType:
 *                         type: string
 *                         example: "EXPORT"
 *                       multipleSearchList:
 *                         type: string
 *                         example: "[{\"field\":\"PRODUCT\",\"text\":[\"CHILI PEPPER\"]}]"
 *                       isData:
 *                         type: string
 *                         example: "curated"
 *                       graphData:
 *                         type: string
 *                         example: "[6.79,2.93,1.98,1.86,3.4,5.9,3.75,3.54,4.79,1.92,2.28,0]"
 *                       averageData:
 *                         type: string
 *                         example: "[{\"label\":\"Exporters\",\"value\":\"1,101\"},{\"label\":\"Average Price\",\"value\":\"$ 84.29/Kgs\"},{\"label\":\"Volume\",\"value\":\"2,729.89MT\"},{\"label\":\"Value\",\"value\":\"$334.24Mn\"}]"
 *                       userId:
 *                         type: string
 *                         example: "61c75b8a84b4caaeae87a085"
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                         example: "2025-05-15T07:04:29.915Z"
 *                       updatedAt:
 *                         type: string
 *                         format: date-time
 *                         example: "2025-05-15T07:04:29.915Z"
 *                       __v:
 *                         type: integer
 *                         example: 0
 */

routes.get('/curated/:id', (req, res) => {
  res.status(200).json({
    response: true,
    result: [
      {
        isFavourite: false,
        isRecent: true,
        _id: "682591fdc9d54195a0729e6d",
        advancedSearchList: '[{"chapter":"EXPORT","field":"PRODUCT","text":""}]',
        operatorList: "[]",
        selectedChapter: '"SPICES"',
        selectedType: "EXPORT",
        multipleSearchList: '[{"field":"PRODUCT","text":["CHILI PEPPER"]}]',
        isData: "curated",
        graphData: "[6.79,2.93,1.98,1.86,3.4,5.9,3.75,3.54,4.79,1.92,2.28,0]",
        averageData: '[{"label":"Exporters","value":"1,101"},{"label":"Average Price","value":"$ 84.29/Kgs"},{"label":"Volume","value":"2,729.89MT"},{"label":"Value","value":"$334.24Mn"}]',
        userId: "61c75b8a84b4caaeae87a085",
        createdAt: "2025-05-15T07:04:29.915Z",
        updatedAt: "2025-05-15T07:04:29.915Z",
        __v: 0
      }
    ]
  });
});

/**
 * @swagger
 * /api/recent/favourite/curated/{id}:
 *   get:
 *     summary: Get user's favourite recent search curated cards
 *     tags:
 *       - Recent Searches
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         description: User ID
 *         schema:
 *           type: string
 *       - name: from
 *         in: header
 *         required: true
 *         description: Pagination count (offset) for fetching results in chunks of 10
 *         schema:
 *           type: integer
 *           example: 0
 *     responses:
 *       200:
 *         description: A list of favourite curated recent searches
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
 *                       isFavourite:
 *                         type: boolean
 *                         example: true
 *                       isRecent:
 *                         type: boolean
 *                         example: true
 *                       _id:
 *                         type: string
 *                         example: "682591fdc9d54195a0729e6d"
 *                       advancedSearchList:
 *                         type: string
 *                       operatorList:
 *                         type: string
 *                       selectedChapter:
 *                         type: string
 *                         example: "SPICES"
 *                       selectedType:
 *                         type: string
 *                         example: "EXPORT"
 *                       multipleSearchList:
 *                         type: string
 *                       isData:
 *                         type: string
 *                         example: "curated"
 *                       graphData:
 *                         type: string
 *                       averageData:
 *                         type: string
 *                       userId:
 *                         type: string
 *                         example: "61c75b8a84b4caaeae87a085"
 *                       createdAt:
 *                         type: string
 *                         format: date-time
 *                       updatedAt:
 *                         type: string
 *                         format: date-time
 */

routes.get('/favourite/curated/:id', (req, res) => {
  res.status(200).json({
    response: true,
    result: [
      {
        isFavourite: true,
        isRecent: true,
        _id: "682591fdc9d54195a0729e6d",
        advancedSearchList: '[{"chapter":"EXPORT","field":"PRODUCT","text":""}]',
        operatorList: "[]",
        selectedChapter: '"SPICES"',
        selectedType: "EXPORT",
        multipleSearchList: '[{"field":"PRODUCT","text":["CHILI PEPPER"]}]',
        isData: "curated",
        graphData: "[6.79,2.93,1.98,1.86,3.4,5.9,3.75,3.54,4.79,1.92,2.28,0]",
        averageData: '[{"label":"Exporters","value":"1,101"},{"label":"Average Price","value":"$ 84.29/Kgs"},{"label":"Volume","value":"2,729.89MT"},{"label":"Value","value":"$334.24Mn"}]',
        userId: "61c75b8a84b4caaeae87a085",
        createdAt: "2025-05-15T07:04:29.915Z",
        updatedAt: "2025-05-15T07:04:29.915Z",
        __v: 0
      }
    ]
  });
});
/**
 * @swagger
 * /api/recent/{type}/{id}:
 *   get:
 *     summary: Get all saved search folders by type and user ID
 *     tags: [Recent Searches]
 *     parameters:
 *       - in: path
 *         name: type
 *         schema:
 *           type: string
 *         required: true
 *         description: Type of search row (e.g. row, global, curated)
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: User ID or identifier for saved searches
 *     responses:
 *       200:
 *         description: Saved search folders data returned successfully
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
 *                     folder:
 *                       type: array
 *                       items:
 *                         type: object
 *                     search:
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
 */

routes.get("/:type/:id", (req, res) => {
  const { type, id } = req.params;
  res.status(200).json({
    response: true,
    result: {
      folder: [],
      search: [
        {
          operatorList: [],
          saveSearchFieldData: [],
          _id: "6825b9e40606ef1b86de0a8d",
          advancedSearchList: '[{"chapter":"EXPORT","field":"UNIQUE_PRODUCT_NAME","text":""}]',
          chapter: "29",
          selectedType: "EXPORT",
          query: '{"query":{"bool":{"must":[{"query_string":{"query":"((UNIQUE_PRODUCT_NAME.keyword: (DOWTHERM\\\\ A)))","default_operator":"and"}},{"match":{"CHAPTER":29}},{"match":{"CHAPTYPE":"EXPORT"}}],"must_not":[],"filter":[{"bool":{"should":[]}}]}},"sort":[{"DATE":{"order":"desc"}}],"size":100,"from":0,"track_total_hits":true}',
          aggsQuery: '{"query":{"bool":......',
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
          __v: 0,
        },
      ],
    },
  });
});

module.exports = routes;
