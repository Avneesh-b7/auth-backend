import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config({ path: "../.env" }); // we can call this in any file

async function connectDb() {
  try {
    const conn_obj = await mongoose.connect(process.env.MONGO_DB_URI);
    console.log(`db connected sucessfully`);
    console.log(`connection variable :-->`);
    console.log(conn_obj.connection.readyState);
    // console.log(conn_obj.connection.host);
  } catch (error) {
    console.log(`error connecting with db --> ${error}`);
    process.exit(1);
  }
}

export { connectDb };
