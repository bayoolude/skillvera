import { MongoClient } from "mongodb";
import mongoose, { type Mongoose } from "mongoose";

const configuredUri = process.env.MONGODB_URI;
if (!configuredUri) throw new Error("MONGODB_URI is not set");
const uri = configuredUri;

type MongoGlobal = typeof globalThis & {
  skillveraMongoClient?: MongoClient;
  skillveraMongooseConnection?: Promise<Mongoose>;
};

const mongoGlobal = globalThis as MongoGlobal;

export const mongoClient =
  mongoGlobal.skillveraMongoClient ?? new MongoClient(uri);
export const mongoDatabase = mongoClient.db();

mongoGlobal.skillveraMongoClient = mongoClient;

export function connectMongoose() {
  if (!mongoGlobal.skillveraMongooseConnection) {
    const connection = mongoose.connect(uri);
    mongoGlobal.skillveraMongooseConnection = connection;

    void connection.catch(() => {
      if (mongoGlobal.skillveraMongooseConnection === connection) {
        mongoGlobal.skillveraMongooseConnection = undefined;
      }
    });
  }

  return mongoGlobal.skillveraMongooseConnection;
}
