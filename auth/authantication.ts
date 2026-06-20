import jwt from "jsonwebtoken";

const authentication = (req: any, res: any, next: any) => {
  try {
    let token: string | undefined;

    const authHeader = req.headers.authorization;

    console.log("HEADER:", authHeader);
    console.log("COOKIE:", req.cookies?.token);

    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.split(" ")[1];
    }


    if (!token && req.cookies?.token) {
      token = req.cookies.token;
    }


    if (!token) {
      return res.status(401).json({
        error: "please login to access this resource",
      });
    }

    // ✅ 4. Verify
    const decoded = jwt.verify(token, "Likhith@1421");

    req.user = decoded;

    next();
  } catch (err: any) {
    console.log("JWT ERROR:", err.message);
    res.status(401).json({ error: err.message });
  }
};

export default authentication;



// import jwt from "jsonwebtoken"
// import { error } from "node:console"
// const authentication = (req:any, res:any, next:any) =>
// {
// try{
// let token = req.headers.authorization
//     console.log(token)
//     // if(token)
//     // {
//     //     throw new Error("please login to access this resource")
//     // }
//        if (!token && req.cookies?.token) {
//         token = req.cookies.token;
//     }

//      const tokens = token.split(" ")[1];

    

//     if (!token) {
//       return res.status(401).json({
//         error: "please login to access this resource",
//       });
//     }
//     const decoded = jwt.verify(tokens, "Likhith@1421")
//     console.log(decoded)
//     req.user = decoded
//     next()
// }
// catch(err:any)
// {
//     res.status(401).json({error:err.message})
// }
    
// }

// export default authentication;
