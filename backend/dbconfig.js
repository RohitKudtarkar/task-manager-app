//const { MongoClient } = require("mongodb");
 {/*import {MongoClient} from "mongodb";


 const url ="mongodb+srv://mern:F9dgKim7Nk0QsBLg@cluster0.cnwljwi.mongodb.net/mern-project?appName=Cluster0";
 export const dbName="mern-project";
 export const collectionName="todo";
 const client = new MongoClient(url);
 export const connection=async()=>{
     const connect=await client.connect();
      return  connect.db(dbName)
} */}
// db.js
 {/*import { MongoClient } from "mongodb";

 const url ="mongodb+srv://mern:mern@cluster0.cnwljwi.mongodb.net/?retryWrites=true&w=majority";

 export const dbName = "mern-project";
 export const collectionName = "todo";

 const client = new MongoClient(url);

 export const connection = async () => {
   await client.connect();
  console.log("MongoDB Connected");
  return client.db(dbName);
 };*/}


// // db.js
import { MongoClient } from "mongodb";

const url = "mongodb://127.0.0.1:27017";

export const dbName = "mern-project";
export const collectionName = "tasks";

const client = new MongoClient(url);

let isConnected=false;

export const connection = async () => {
  try {
    if(!isConnected){
    await client.connect();
    console.log("MongoDB Connected Successfully");
    }
    return client.db(dbName);
  } catch (err) {
    console.log("DB Connection Error:", err);
  }
};