//ye tokens.js se token verify karne wala function import karti hai.
import { verifyAccessToken } from "../utils/tokens.js";

// Ye middleware function hai. Express isay protected route par request aane par chalata hai.
export const authenticate = (req, res, next) => {
  // Read the Authorization header and split it into "Bearer" and the token.
  const [scheme, token] = (req.headers.authorization || "").trim().split(/\s+/);
//Ye request ke Authorization header se Bearer aur actual token alag karta hai.
  // Stop here and send 401 if the header is missing or has the wrong format.
  if (scheme !== "Bearer" || !token) {
    return res.status(401).json({ message: "Token required" });
  }

  try {
    // .Is line se control Backend/utils/tokens.js mein jayega:
    const payload = verifyAccessToken(token);
 // Stop here if the valid token does not contain user ID and role.
 // ab verify token.js sy wapis aye ga controll payload mein 
    if (!payload.sub || !payload.role) {
      return res.status(401).json({ message: "Invalid token" });
    }

    // Save trusted user data for the controller that runs next.
    req.user = { id: payload.sub, role: payload.role };
    //Ab backend ko pata chal gaya ke request kis user ki hai aur uska role kya hai.
    
    next();
// authenticate middleware ka kaam complete. Ab aglay middleware par jao.
  } catch (error) {
    // Invalid tokens come here and receive a 401 response.
    return res.status(401).json({ message: "Invalid token" });
  }
};

// Create middleware that allows only the listed roles.
export const authorize = (...roles) => {
  // Return the middleware that Express will run for the route.
  return (req, res, next) => {
    // Stop here when the user's role is not allowed.
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Access denied" });
    }
    //req.user.role check hoga.



//roles mein "admin" hai.
//Agar user ka role admin hai toh next() chalega.
//Agar admin nahi hai toh 403 Access denied milega.

    // Move control to the route controller when the role is allowed.
    next();
  };
};
//Ye Backend/controllers/admin/productController.js mein defined hai.
//  Ab product add karne ka actual kaam controller karega.