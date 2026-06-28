import { MongoClient } from 'mongodb';

const url = "mongodb://localhost:27017";

const client = new MongoClient(url);

async function connectToDatabase(){
    await client.connect();
    console.log("MongoDB is Connected");

    const db = client.db("moodTrackerDB");
    return db;
}
export {connectToDatabase}
connectToDatabase()