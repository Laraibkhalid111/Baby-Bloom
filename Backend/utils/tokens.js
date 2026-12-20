// Import JWT so the backend can create and check login tokens.
import jwt from "jsonwebtoken";

// Export this function so login controllers can create a token.
export const signAccessToken = (user) => { // Receive the logged-in user's data.
  // Create the token and return it to the login controller.
  return jwt.sign(
    { role: user.role }, // Put the user's role inside the token.
    process.env.ACCESS_TOKEN_SECRET, // Use the private secret from the .env file.
    { algorithm: "HS256", subject: String(user._id) } // Use HS256 and save the user ID.
  ); // Finish creating the token and send it back to the caller.
}; // End of the token-creation function.

// Export this function so auth.js can check a received token.
export const verifyAccessToken = (token) => { // Receive the token from auth.js.
  // Check the token and return its decoded data to auth.js.
  // If the token is invalid, jwt.verify sends control to auth.js's catch block.
  return jwt.verify(token, process.env.ACCESS_TOKEN_SECRET, {
    algorithms: ["HS256"] 
    //Agar valid hai toh decoded information payload mein aa jayegi.
  }); 
}; 
