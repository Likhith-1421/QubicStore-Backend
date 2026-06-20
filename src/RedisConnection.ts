import {createClient} from "redis"
import { AnyFunc } from "zod/v4/core/util.cjs"
const redis = createClient({
    url : "redis://localhost:6379"
})
export const redisConnection = async()=>{
     await redis.connect()
     console.log("redis connected")
}
export default redis;

