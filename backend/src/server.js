import dotenv from "dotenv";
import connectDB from "./config/database.js";
import app from "./app.js"

dotenv.config({
    path: './.env'
});

const startServer = async ()=> {
    try {
        await connectDB();

        app.on("error", (error)=> {
            console.log("ERROR", error);   //to check if there are any errors
            throw error;
        })

        app.listen(process.env.PORT || 8000, ()=> {
            console.log(`Server listening on port: ${process.env.PORT}`);
        });
    } catch (err) {
        console.log('MongoDB connection failed!!', err);
    }
}


startServer();
