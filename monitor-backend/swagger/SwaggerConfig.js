  const swaggerJsdoc = require('swagger-jsdoc');
  const swaggerUi = require('swagger-ui-express');
  const authenticateToken = require("../authenticate");
  const jwt = require('jsonwebtoken');
  const CryptoJS = require("crypto-js");
  const decryption = (token) => {
    const passphrase = "Give me some sunshine give me some rain";
    const bytes = CryptoJS.AES.decrypt(token, passphrase);
    const decryptedToken = bytes.toString(CryptoJS.enc.Utf8);
    console.log("Decrypted Token:", decryptedToken);
    return decryptedToken; 
  }
  const options = {
    definition: {
      openapi: '3.0.0',
      info: {
        title: 'API Documentation',
        version: '1.0.0',
        description: 'API documentation for APIFDF platform',
      },
      components: {
        // schemas: {
        //   User: {
        //     type: 'object',
        //     properties: {
        //       _id: { type: 'string' },
        //       activeStatus: { type: 'boolean' },
        //       name: { type: 'string' },
        //       companyName: { type: 'string' },
        //       email: { type: 'string' },
        //       role: { type: 'string' },
        //       country: { type: 'string' }
        //     },
        //   },
        // },
      },
      security: [
        {
          bearerAuth: [],
        },
      ],
    },
    apis: ['./routes/*.js'],
  };

  const swaggerSpec = swaggerJsdoc(options);
  const secretKey = 'Hello Exim';

 function verifyToken(req, res, next) {
  // Ignore favicon requests
  if (req.url.includes('favicon') ||req.url.includes('.css')||req.url.includes('bundle.js')||req.url.includes('standalone-preset.js')||req.url.includes('init.js')) {
    return next();  // Skip token verification for favicon requests
  }

  // console.log("Request URL:", req.url);
  // console.log("Request Headers:", req.headers);

  // Check for token in URL
  const tokenFromUrl = new URLSearchParams(req.url.split('?')[1]).get('token');
  // console.log("Token from URL:", tokenFromUrl);

  // Check for token in Authorization header
  const tokenFromHeader = req.header('token');
  // console.log("Token from Header:", tokenFromHeader);

  const token = tokenFromUrl || tokenFromHeader;
 const sanitizedToken = token ? token.replace(/\s+/g, '+') : null;

  console.log("Sanitized Token:", sanitizedToken);  // To verify that spaces are replaced

  // Decrypt the sanitized token
  const resultToken = decryption(sanitizedToken);
  if (!resultToken) {
    return res.status(403).json({ message: 'No result provided.' });
  }

  
  if (!resultToken) {
    return res.status(403).json({ message: 'No result provided.' });
  }

  // Verify the token using JWT
  jwt.verify(resultToken, secretKey, (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: 'Invalid or expired token.' });
    }

    next();
  });
}

  const setupSwaggerDocs = (app) => {
  app.use('/api-docs', verifyToken, swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
    swaggerOptions: {
      deepLinking: true,
      displayOperationId: true,
      defaultModelsExpandDepth: 1,
      defaultModelExpandDepth: 1,
      defaultModelRendering: "example",
      displayRequestDuration: true,
      docExpansion: "none",
      filter: true,
      layout: "StandaloneLayout",
      showExtensions: true,
      persistAuthorization: true,
      onComplete: () => {
        const tokenFromUrl = new URLSearchParams(window.location.search).get('token');
        console.log("tokenFromUrl in Swagger UI:", tokenFromUrl);
        
        if (tokenFromUrl) {
          // Decrypt the token using the decryption function
          const decryptedToken = decryption(tokenFromUrl);
          console.log("Decrypted Token in Swagger UI:", decryptedToken);
          
          if (window.ui && window.ui.getConfigs && window.ui.getConfigs().authActions) {
            window.ui.getConfigs().authActions.authorize({
              'token': decryptedToken,  // Use the decrypted token here
            });
          } else {
            console.error("Swagger UI authActions not available.");
          }
        }
      },
    },
  }));

  // Serve Swagger JSON
  app.get('/api-docs/swagger.json', (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.send(swaggerSpec);
  });
};


  module.exports = setupSwaggerDocs;
