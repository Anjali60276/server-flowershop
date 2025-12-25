const jwt = require("jsonwebtoken");
const SECRET_KEY = "mernstack";

const authuser = async (req, res, next) => {
  try {
    const userToken = req.header("auth-token");
    
    if (!userToken) {
      return res.status(401).json({ success: false, message: "Unauthorized Token" });
    }

    const userdata = jwt.verify(userToken, SECRET_KEY);
    req.userId = userdata.id; // Store just the ID
    
    next();
  } catch (error) {
    console.log(error);
    return res.status(401).json({ success: false, message: "Invalid Token" });
  }
};

module.exports = authuser;