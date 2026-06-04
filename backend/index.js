import express from "express";
import { connection, collectionName } from "./dbconfig.js";
import cors from "cors";
import { ObjectId } from "mongodb";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";

const app = express();

app.use(express.json());
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))
app.use(cookieParser());
app.post("/signup", async (req, resp) => {
    const userData = req.body;
const { name, email, password } = userData;
     const nameRegex = /^[a-zA-Z\s]+$/;

 
    if (!name) {
    return resp.send({
        success: false,
        msg: "Name is required"
    });
}
if (!email) {
    return resp.send({
        success: false,
        msg: "Email is required"
    });
}
if (!password) {
    return resp.send({
        success: false,
        msg: "Password is required"
    });
}
    if (!nameRegex.test(userData.name)) {
        return resp.send({
            success: false,
            msg: "Name should not contain special characters or numbers"
        });
    }
    if (name.length < 2) {
    return resp.send({
        success: false,
        msg: "Name must be at least 2 characters long"
    });
}

const allowedDomains = ["gmail.com", "yahoo.com", "outlook.com"];

const domain =  email.split("@")[1];

if (!allowedDomains.includes(domain)) {
    return resp.send({
        success: false,
        msg: "Please use a valid email provider"
    });
    
}

    const db = await connection()
    const collection = await db.collection("users")
        const existingUser = await collection.findOne({
        email: userData.email
    });

    if (existingUser) {
        return resp.send({
            success: false,
            msg: "Email already exists"
        });
    }
const strongPassword = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

if (!strongPassword.test(password)) {
    return resp.send({
        success: false,
        msg: "Password must be at least 8 characters and include 1 letter, 1 number, and 1 special character"
    });
}
    const result = await collection.insertOne(userData);
    if (result) {


        jwt.sign(userData, "Google", { expiresIn: "5d" }, (error, token) => {
            console.log(token);
            resp.send({
                success: true,
                msg: "Signup done",
                token

            })
        })
    }
    else {
        resp.send({
            success: false,
            msg: "Signup not done",

        })
    }

})
app.post("/login", async (req, resp) => {
    const userData = req.body;
    
    if ( userData.email && userData.password ) {
        const db = await connection();
        const collection = await db.collection("users")
        const result = await collection.findOne({ 
            email: userData.email, 
            password: userData.password 
        });
        if (result) {
           jwt.sign({id: result._id}, "Google", { expiresIn: "5d" }, (error, token) => {
            resp.cookie("token", token,{
httpOnly:true,
maxAge: 5*24*60*60*1000
            });
                resp.send({
                    success: true,
                    msg: "Login done",
                    token

                })
            })
        } else {
            resp.send({
                success: false,
                msg: "Incorrect Password or Username"
            })
        }
    } else {
        resp.send({
            success: false,
            msg: "Enter email and password",

        })
    }
    

})
app.post("/add-task", verifyJWTToken, async (req, resp) => {
    try {
         console.log("User ID:", req.userId)
        console.log("Request body:", req.body);
        const db = await connection();
        const collection = db.collection(collectionName);
        const taskData={
            ...req.body,
            userId: req.userId
        };
        const result = await collection.insertOne(taskData);
        if (result.insertedId) {
            resp.send({
                message: "New task added",
                success: true,
                result
            });
        }
        else {
            resp.send({
                message: "Task not added",
                success: false,
            });
        }
    }
    catch (error) {
        console.log("Backend Error:", error);
        resp.status(500).send({
            success: false,
            message: error.message
        });
    }
});
app.get("/tasks", verifyJWTToken,  async (req, resp) => {
    const db = await connection();
    console.log("cookies test", req.cookies["token"])
    const collection = await db.collection(collectionName);
    const result = await collection.find({userId: req.userId}).toArray();
    if (result) {
        resp.send({
            message: "Task list fetched",
            success: true,
            result
        })
    }
    else {
        resp.send({
            message: "Error try after sometime",
            success: false,
        })

    }
})

app.get("/task/:id", verifyJWTToken, async (req, resp) => {
    const db = await connection();
    const collection = await db.collection(collectionName);
    const id = req.params.id
    const result = await collection.findOne({ _id: new ObjectId(id) });
    if (result) {
        resp.send({
            message: "Task fetched",
            success: true,
            result
        })
    }
    else {
        resp.send({
            message: "Error try after sometime",
            success: false,
        })

    }
})

app.put("/update-task", verifyJWTToken,  async (req, resp) => {
    const db = await connection();
    const collection = await db.collection(collectionName);
    const { _id, ...fields } = req.body;
    const update = { $set: fields }
    console.log(fields)

    const result = await collection.updateOne({ _id: new ObjectId(_id) , userId: req.userId}, update);

    if (result.modifiedCount > 0) {
        resp.send({
            message: "Task list updated",
            success: true,
            result
        })
    }
    else {
        resp.send({
            message: "No task updated",
            success: false,
        })

    }
})

app.delete("/delete/:id", verifyJWTToken, async (req, resp) => {
    const db = await connection();
    const id = req.params.id
    const collection = await db.collection(collectionName);
    const result = await collection.deleteOne({ _id: new ObjectId(id),userId:req.userId });
    if (result) {
        resp.send({
            message: "Task deleted",
            success: true,
            result
        })
    }
    else {
        resp.send({
            message: "Error try after sometime",
            success: false,
        })

    }
})

app.delete("/delete-multiple", verifyJWTToken, async (req, resp) => {
    const db = await connection();
    const Ids = req.body;
    const deleteTaskIds = Ids.map((item) => new ObjectId(item))
    console.log(Ids);
    const collection = await db.collection(collectionName);
    const result = await collection.deleteMany({ _id: { $in: deleteTaskIds },userId:req.userId });
    if (result) {
        resp.send({
            message: "Task deleted",
            success: result,

        })
    }
    else {
        resp.send({
            message: "Error try after sometime",
            success: false,
        })

    }
})


app.get("/", (req, resp) => {
    resp.send({
        message: "Basic API done",
        success: true

    })
})
function verifyJWTToken(req,resp,next){
    //console.log("verifyJWTToken", req.cookies["token"]);
    const token=req.cookies["token"];
    jwt.verify(token,"Google",(error,decoded)=>{
        if(error){
            return resp.send({
                msg:"Invalid token",
            })
        }
    

       req.userId=decoded.id;
       next();
    })
}
app.listen(3200, () => {
    console.log("server is listening on http://localhost:3200");
});
