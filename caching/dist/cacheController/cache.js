import { createClient } from "redis";
import { redis } from "../config.js";
const redisURL = `redis://default:${redis.password}@${redis.host}:${redis.port}`;
console.log("Redis URL:", redisURL);
const client = createClient({ url: redisURL });
client.on("connect", () => {
    console.log("Cache is connecting");
});
client.on("ready", () => {
    console.log("Cache is ready");
});
client.on("end", () => {
    console.log("Cache connection ended");
});
client.on("reconnecting", () => {
    console.log("Cache is reconnecting");
});
client.on("error", (err) => {
    console.error("Redis Client Error", err);
});
async function connectRedis() {
    try {
        await client.connect();
    }
    catch (err) {
        console.error("Redis Client Error", err);
        setTimeout(connectRedis, 5000);
    }
}
await connectRedis();
process.on("SIGINT", async () => {
    await client.close();
});
export default client;
