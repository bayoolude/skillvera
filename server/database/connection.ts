import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error("MONGODB_URI is not set");

type MongoGlobal = typeof globalThis & {
  skillveraMongoClient?: MongoClient;
};

const mongoGlobal = globalThis as MongoGlobal;

export const mongoClient =
  mongoGlobal.skillveraMongoClient ?? new MongoClient(uri);
export const mongoDatabase = mongoClient.db();

mongoGlobal.skillveraMongoClient = mongoClient;
