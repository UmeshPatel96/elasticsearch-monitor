import service from "../config";
import CryptoJS from "crypto-js";
const API_URL = service.API_URL
const token = localStorage.getItem('token');
const encryptToken = (token) => {
  const passphrase = "Give me some sunshine give me some rain";
  const encryptedToken = CryptoJS.AES.encrypt(token, passphrase);
  return encryptedToken;
};
export const handleSwagger = async () => {
  try {
    if (!token) {
      throw new Error('No token found');
    }

    // Encrypt the token before sending it in the request
    const encryptedToken = encryptToken(token);

    const response = await fetch(`${API_URL.replace(/\/api$/, '')}/api-docs`, {
      method: 'GET',
      headers: {
        'token': encryptedToken,  // Use the encrypted token in the headers
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch Swagger documentation');
    }
    console.log("encryptedToken",encryptedToken)
    // If Swagger documentation fetch is successful, you can automatically open the Swagger UI
    window.location.href = `${API_URL.replace(/\/api$/, '')}/api-docs?token=${encryptedToken}`;
  } catch (error) {
    console.error('Error fetching Swagger documentation:', error);
  }
};
// curl -H "token: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VyTmFtZSI6IkFkbWluIFVzZXIiLCJlbWFpbCI6ImFkbWluQGV4aW0uY29tIiwiaWF0IjoxNzQ4NTAyMDI1LCJleHAiOjE3NTEwOTQwMjV9.XaN1DnPHvWqAkxr4tsQ47KtW3geu4Tjca6l8F03LCbU" http://localhost:9000/api-docs
