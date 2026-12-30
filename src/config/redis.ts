import { Redis } from 'ioredis';

export const redis = new Redis(
    {
        host:'127.0.0.1',
        port: 51842
    }
);

redis.on("connect",()=>{
    console.log("Redis connected successfully");
})

redis.on("error",(error)=>{
    console.error("Redis connection error:", error);
})