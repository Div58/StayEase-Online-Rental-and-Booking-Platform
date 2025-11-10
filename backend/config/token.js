// import jwt from "jsonwebtoken"

// const genToken = async (userId) => {
//     try {
//         let token = await jwt.sign({userId},process.env.JWT_SECRET,{expiresIn:"7d"})
//         return token
//     } catch (error) {
//         console.log("token error")
//     }
// }

// export default genToken

import jwt from "jsonwebtoken";

const genToken = (userId) => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is not defined");
  }

  return jwt.sign({ userId }, process.env.JWT_SECRET, {
    expiresIn: "7d",
  });
};

export default genToken;
