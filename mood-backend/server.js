import express from "express";
import cors from "cors";
import { connectToDatabase } from "./database.js";
import { ObjectId } from "mongodb";

const app = express();
app.use(cors());
app.use(express.json());

//create
app.post("/moods", async(req, res)=>{
    const db = await connectToDatabase();
    const collection = db.collection("moods");

    await collection.insertOne(req.body);
    res.json({message: "Mood Saved"});
})

//get
app.get("/moods", async (req, res)=>{
   try{
     const db = await connectToDatabase();
    const collection = db.collection("moods");

    const mood = await collection.find().toArray();
    res.json(mood)
   } catch(error){
    res.status(500).json({
        message: error.message
    })
   }
})

//edit/update
app.put("/moods/:id", async(req, res)=>{
    try{
        const db = await connectToDatabase();
        const collection = db.collection("moods");

        await collection.updateOne(
            {
                _id: new ObjectId(req.params.id)
            },
        {
            $set: req.body
        })
        res.json({
            message: "Mood Updated"
        })
    } catch(error){
        res.status(500).json({
            message: error.message
        })
    }
})

//delete
app.delete("/moods/:id", async(req, res)=>{
    try{
        const db = await connectToDatabase();
        const collection = db.collection("moods");

        const result = await collection.deleteOne({
            _id: new ObjectId(req.params.id)
        })
        if(result.deletedCount ===0){
            return res.status(404).json({
                message: "Mood not found"
            })
        }
         res.json({
            message: "Mood deleted successfully"
         })
    }
    catch(error){
        res.status(500).json({
            message: error.message
        })
    }
})

app.listen(5000, ()=>{
    console.log("Server running on port 5000");
    
})