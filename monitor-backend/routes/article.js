//Article CRUD and fetch endpoints
const express = require('express');
const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Articles
 *   description: APIs related to articles
 */

/**
 * @swagger
 * /api/article:
 *   get:
 *     summary: Get all articles
 *     tags: [Articles]
 *     responses:
 *       200:
 *         description: List of articles
 */
router.get('/', (req, res) => {
  res.json([
    {
      _id: "1",
      Title: "Introduction to PharmaTrade",
      slug: "introduction-to-pharmatrade",
      shortDesc: "Overview of PharmaTrade platform",
      Description: "<p>This article introduces the PharmaTrade data platform and its key features.</p>",
      Image: "pharmatrade_intro.png",
      category: "Platform",
    },
    {
      _id: "681c5a047eda240f3fa7c941",
      Title: "ElasticSearch Indexing Guide",
      slug: "elasticsearch-indexing-guide",
      shortDesc: "How to efficiently index data",
      Description: "<p>This article explains how to configure and optimize indexing in ElasticSearch for better performance.</p>",
      Image: "elasticsearch_guide.png",
      category: "Search Engine",
      createdAt: "2025-05-15T09:00:00.000Z",
      updatedAt: "2025-05-15T09:15:00.000Z",
      __v: 0
    }
  ]);
});



/**
 * @swagger
 * /api/article/add:
 *   post:
 *     summary: Add a new article
 *     tags: [Articles]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               Description:
 *                 type: string
 *                 example: "<p>This is the Description</p>\r\n"
 *               Title:
 *                 type: string
 *                 example: "Testing"
 *               Image:
 *                 type: string
 *                 example: "Testing.jpeg"
 *               category:
 *                 type: string
 *                 example: "FDF"
 *               slug:
 *                 type: string
 *                 example: "testing"
 *               shortDesc:
 *                 type: string
 *                 example: "This is the Short Description"
 *     responses:
 *       201:
 *         description: Article added
 */

router.post('/add', (req, res) => {
  res.status(201).json({
    "_id": "682b12431d9c46541a6466ac",
    "Description": "<p>This is the Descritption</p>\r\n",
    "Title": "Testing",
    "Image": "Testing.jpeg",
    "category": "FDF",
    "slug": "testing",
    "shortDesc": "This is the Short Descritption",
    "createdAt": "2025-05-19T11:13:07.941Z",
    "updatedAt": "2025-05-19T11:13:07.941Z",
    "__v": 0
  });
});

/**
 * @swagger
 * /api/article/{id}:
 *   put:
 *     summary: Update article by ID
 *     tags: [Articles]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: The ID of the article to update
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               Description:
 *                 type: string
 *                 example: "<p>This is the Description</p>"
 *               Title:
 *                 type: string
 *                 example: "Testing"
 *               Image:
 *                 type: string
 *                 example: "Testing.jpeg"
 *               category:
 *                 type: string
 *                 example: "FDF"
 *               slug:
 *                 type: string
 *                 example: "testing"
 *               shortDesc:
 *                 type: string
 *                 example: "This is the Short Description"
 *     responses:
 *       200:
 *         description: Article updated
 *         content:
 *           application/json:
 *             example:
 *               message: Article updated successfully
 *               data:
 *                 id: "123456"
 *                 Description: "<p>This is the Description</p>"
 *                 Title: "Testing"
 *                 Image: "Testing.jpeg"
 *                 category: "FDF"
 *                 slug: "testing"
 *                 shortDesc: "This is the Short Description"
 */

router.put('/:id', (req, res) => {
  const articleId = req.params.id;
  const updatedData = req.body;

  const updatedArticle = {
    id: articleId,
    ...updatedData
  };

  res.status(200).json({
    message: 'Article updated successfully',
    data: updatedArticle,
    deletedId : articleId
  });
});


/**
 * @swagger
 * /api/article/{id}:
 *   delete:
 *     summary: Delete article by ID
 *     tags: [Articles]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: The ID of the article to delete
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Article deleted successfully
 *         content:
 *           application/json:
 *             example:
 *               message: Article deleted successfully
 *               deletedId: "Id"
 *       404:
 *         description: Article not found
 *         content:
 *           application/json:
 *             example:
 *               message: Article not found
 */

router.delete('/:id', (req, res) => {
  const articleId = req.params.id;
  const articleFound = true;

  if (articleFound) {
    res.status(200).json({
      message: 'Article deleted successfully',
      deletedId: articleId
    });
  } else {
    res.status(404).json({
      message: 'Article not found'
    });
  }
});


module.exports = router;
