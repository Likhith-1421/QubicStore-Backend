import bcrypt  from "bcrypt"
import jwt from "jsonwebtoken"
import  redis from "./RedisConnection";
export class TokenBlockList {
    static addBlocktoken = async(Token:any) =>{
        //    step-1 hash the token don't pass the entire token directly
        try{
              const hashedToken = await bcrypt.hash(Token, 10);
            //   decode the token to get the exp time
              const decoded = jwt.decode(Token)
              if(!decoded || typeof decoded === "string" || !decoded.exp){
                 await redis.set(`hashedBlockedlisttoken:${hashedToken}`, 7 * 24 * 60 * 60)
                }
              
                // calculate the TTL [TIME TO LIVE]
              const currentTime = Math.floor(Date.now() / 1000)
             
              const ttl = decoded.exp - currentTime
             

        }
        catch(err:any)
        {

        }
       
    }
}