import express from "express"
import dotenv from "dotenv"
dotenv.config()
import jwt from "jsonwebtoken"
import StoreCreateController from "./src/controller/StoreCreateController"
import UpdateStoreController from "./src/controller/UpdateStoreController";
import DeleteItemController from "./src/controller/DeleteItemController";
import GetStoreDataController from "./src/controller/GetStoreDataController";
import GetDataIdController from "./src/controller/GetDataIdController";
import SignupController from "./src/controller/signupController";
import LoginController from "./src/controller/LoginController";
import GetProfileController from "./src/controller/GetProfile";
import authentication from "./auth/authantication";
import permissionRole from "./middleware/permissionRole";
import AdminController from "./src/controller/AdminController";
import GenerateOtpController from "./src/controller/GenerateOtpController";
import VerifyOtpController from "./src/controller/VerifyOtpController.ts";
import MagicLinkController from "./src/controller/MagicLinkController";
import VerifyMagicController from "./src/controller/VerifyMagicController";
import LogoutController from "./src/controller/LogoutController";
import MagicLinkControllerSignup from "./src/controller/MagicLinkSignUpController";
import VerifyMagicLinkOtpController from "./src/controller/VerifyMagicLinkOtpController";
import CreatePasswordController from "./src/controller/CreatePasswordController";
import secssion from "express-session"
import passport from "./src/Config/GoogleAuthentication";
import BookingTabelController from "./src/controller/BookingTbaleController";


import cors from "cors"
import cookieParser from "cookie-parser";

const app = express();


// app.use(cors())

const allowedOrigins = [
    "http://localhost:3002",
    "http://127.0.0.1:3002",
    "http://localhost:5173",
];

const isLocalDevOrigin = (origin: string) =>
    /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin);

app.use(cors({
    origin(origin, callback) {
        if (!origin || allowedOrigins.includes(origin) || isLocalDevOrigin(origin)) {
            callback(null, origin ?? allowedOrigins[0]);
        } else {
            callback(new Error(`Origin ${origin} not allowed by CORS`));
        }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
}))
app.use(cookieParser())
app.use(express.json())
app.use("/CreateStore", authentication, permissionRole("WRITE"), StoreCreateController)
app.use("/UpdateStore", UpdateStoreController)
app.use("/DeleteItem/:Name", authentication, permissionRole("WRITE"), DeleteItemController)
app.use("/GetData", GetStoreDataController)
app.use("/Data/:Name", GetDataIdController)
app.use("/Signup", SignupController)
app.use("/Login", LoginController)
app.use("/GetProfile", authentication, permissionRole("READ"), GetProfileController)
app.use("/admin", authentication, AdminController)
app.use("/generateOtp", GenerateOtpController)
app.use("/VerifyOtp", VerifyOtpController)
app.use("/Magiclink", MagicLinkController)
app.use("/VerifyMagic", VerifyMagicController)
app.post("/logout", LogoutController)
app.use("/MagicSignup", MagicLinkControllerSignup)
app.use("/VerifyMagicLinkOtp", VerifyMagicLinkOtpController)
app.use("/CreatePassword", CreatePasswordController)
app.use("/BookingTable", BookingTabelController)
// app.use(secssion({
//     secret: "secret",
//     resave: false,
//     saveUninitialized: false
// }))
app.use(passport.initialize());
// app.use(passport.session());
app.get("/auth/google", passport.authenticate("google", {
    scope: ["email", "profile"],
    session : false
}))
app.get("/auth/google/callback", passport.authenticate("google", {
    failureRedirect: "/login",
    session : false
}),

    (req: any, res: any) => {
        const token = jwt.sign({
            email: req.user.emails[0].value,
            name: req.user.displayName,
            photos : req.user.photos[0].value

        }, "Likhith@1421", { expiresIn: "1h" })
        // res.cookie("token", token)
        res.redirect(`http://localhost:3002/home?token=${token}`)
        
    }



)




app.listen(9999, () => {
    console.log("Server Listining at port 9999")
})