
import passport from "passport"
import {Strategy as GoogleStrategy} from "passport-google-oauth20"

console.log(process.env.Google_ClientId);
console.log(process.env.Google_Screct);
passport.use(
    new GoogleStrategy(
        {
              clientID :  process.env.Google_ClientId!,
              clientSecret : process.env.Google_Screct!,
              callbackURL : "http://localhost:9999/auth/google/callback"
        },
        async (accessToken, refreshToken, profile, done)=>{
            console.log(profile)
            done(null, profile)
        }
    )
    
)

// passport.serializeUser((user,done)=>{
//     done(null,user)
// })
// passport.deserializeUser((user,done)=>{
//     done(null,user as Express.User)
// })
export default passport;