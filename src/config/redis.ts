import { Redis } from 'ioredis';

export const redis = new Redis(
    {
        host:'127.0.0.1',
        port: 51842
    }
);

await redis.set("name", "Kartik");
const value = await redis.get("name");
console.log(value);

// product data
const product ={
    id: 101,
    name: "iphone 17",
    price: 80000,
    category: "Electronics"
};

// setting product data in redis
await redis.set("product:101", JSON.stringify(product));

// getting product data from redis
const data = await redis.get("product:101");

// parsing the data to JSON object
const productData = data ? JSON.parse(data) : null;

// printing the product data
console.log(productData);

//
const product2 ={
    id: 102,
    name: "Samsung Galaxy S23",
    price: 70000,
    category: "Electronics"
};

await redis.set("product:102", JSON.stringify(product2), "EX", 60);
const product102 = await redis.ttl("product:102");
console.log("Remaining seconds:", product102);
//

redis.on("connect",()=>{
    console.log("Redis connected successfully");
})

redis.on("error",(error)=>{
    console.error("Redis connection error:", error);
})