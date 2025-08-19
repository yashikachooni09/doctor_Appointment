const jwt = require("jsonwebtoken");
const key = process.env.SECRET_KEY;

module.exports = (req,res,next)=>
{
  const token = req.headers.authorization?.split(" ")[1];
  if(!token)
  {
    return res.status(404).json({message:"No token provided"});
  }
  try{
  const decode = jwt.verify(token , key);
  req.user = decode;
  next();
  }
  catch(e)
  {
res.status(401).json({ message: "Invalid token" });
  }
}