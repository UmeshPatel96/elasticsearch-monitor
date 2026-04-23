const express = require('express');
const routes = express.Router();

/**
 * @swagger
 * tags:
 *   name: Upload
 *   description: APIs for managing file uploads
 */

/**
 * @swagger
 * /api/upload/file:
 *   post:
 *     summary: Upload a single file
 *     tags: [Upload]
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
 *                 description: The file to upload
 *     responses:
 *       200:
 *         description: File uploaded successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 fileUrl:
 *                   type: string
 *                   example: "https://yourdomain.com/uploads/samplefile.pdf"
 */
routes.post('/file', (req, res) => {
  res.status(200).json({
    success: true,
    fileUrl: "https://yourdomain.com/uploads/samplefile.pdf"
  });
});

/**
 * @swagger
 * /api/upload/multiple-files:
 *   post:
 *     summary: Upload multiple files
 *     tags: [Upload]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               files:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *                 description: Array of files to upload
 *     responses:
 *       200:
 *         description: Multiple files uploaded successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 fileUrls:
 *                   type: array
 *                   items:
 *                     type: string
 *                   example:
 *                     - "https://yourdomain.com/uploads/file1.pdf"
 *                     - "https://yourdomain.com/uploads/file2.jpg"
 */
routes.post('/multiple-files', (req, res) => {
  res.status(200).json({
    success: true,
    fileUrls: [
      "https://yourdomain.com/uploads/file1.pdf",
      "https://yourdomain.com/uploads/file2.jpg"
    ]
  });
});

/**
 * @swagger
 * /api/upload/excel-data:
 *   post:
 *     summary: Upload an Excel file and parse its data
 *     tags: [Upload]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               excelFile:
 *                 type: string
 *                 format: binary
 *                 description: Excel file to upload and parse
 *     responses:
 *       200:
 *         description: Excel data parsed successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: array
 *                   description: Parsed data from the excel file
 *                   items:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                         example: "12345"
 *                       name:
 *                         type: string
 *                         example: "Sample Entry"
 *                       value:
 *                         type: number
 *                         example: 100
 */
routes.post('/excel-data', (req, res) => {
  res.status(200).json({
    success: true,
    data: [
      { id: "12345", name: "Sample Entry", value: 100 },
      { id: "48502", name: "Another Entry", value: 200 },
      { id: "27190", name: "Another Entry", value: 300 },
      { id: "22902", name: "Another Entry", value: 400 },
      { id: "37892", name: "Another Entry", value: 500 },
      { id: "33893", name: "Another Entry", value: 600 }
    ]
  });
});

module.exports = routes;
