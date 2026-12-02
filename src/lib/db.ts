import mongoose from "mongoose";

const mongourl = process.env.MONGODB_URI

if (!mongourl) {
    throw new Error("error")
}

let cached = global.mongoose

if (!cached) {
    cached = global.mongoose = { conn: null, promise: null }
}

const connectDb = async () => {
    if (cached.conn) {
        return cached.conn
    }

if (!cached.promise) {
        cached.promise = mongoose.connect(mongourl).then((conn) => conn.connection)
    }


    try {
        cached.conn = await cached.promise
        return cached.conn
    } catch (error) {
        console.log(error)
    }

    
}

export default connectDb
