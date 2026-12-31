import { Redis } from 'ioredis';

export const redis = new Redis(
    {
        host: '127.0.0.1',
        port: 51842
    }
);

// product data
const products = [
    {
        id: 101,
        name: "iphone 17",
        price: 80000,
        category: "Electronics"
    },

    {
        id: 102,
        name: "Samsung Galaxy S23",
        price: 70000,
        category: "Electronics"
    }

];
const getProduct = async (id: number) => {
    const cacheKey = `product:${id}`;

    const product = products.find((item) => item.id === id);

    await redis.set(cacheKey, JSON.stringify(product), "EX", 60);

    const cachedProduct = await redis.get(cacheKey);

    return cachedProduct ? JSON.parse(cachedProduct) : null;

}

const productlists: number[] = [104, 105];

for (const productId of productlists) {
    const product = await getProduct(productId);
    console.log(product);
}


// Redis connection events
redis.on("connect", () => {
    console.log("Redis connected successfully");
})

redis.on("error", (error) => {
    console.error("Redis connection error:", error);
})