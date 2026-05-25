const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {

  try {

    const token = req.headers.authorization;

    console.log("TOKEN =", token);

    if (!token) {
      return res.status(401).json({
        message: "No token"
      });
    }

    const decoded = jwt.verify(
      token,
      "secretkey"
    );

    console.log("DECODED =", decoded);

    req.user = decoded;

    next();

  } catch (err) {

    console.log(err);

    return res.status(500).json({
      message: "Auth Failed"
    });
  }
};