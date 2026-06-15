import dotenv from "dotenv";

dotenv.config();

import mongoose from "mongoose";
import app from "./app.js";
import connectDB from "./config/db.js";

await connectDB();

// Drop the problematic unique applicationId index if it exists
// This prevents E11000 duplicate key errors when creating loans
try {
  const db = mongoose.connection.db;
  if (db) {
    const collections = await db.listCollections({ name: "loans" }).toArray();
    if (collections.length > 0) {
      const indexes = await db.collection("loans").indexes();
      const appIdIndex = indexes.find(i => i.key?.applicationId !== undefined && i.unique === true);
      if (appIdIndex) {
        await db.collection("loans").dropIndex(appIdIndex.name as string);
        console.log(`✓ Dropped problematic unique index: ${appIdIndex.name as string}`);
      } else {
        console.log("✓ No unique applicationId index found - clean");
      }
    } else {
      console.log("✓ Loans collection does not exist yet - no cleanup needed");
    }
  }
} catch (err) {
  console.warn("⚠ Could not check/clean indexes (non-fatal):", (err as Error).message);
}

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(
    `Server Running on Port ${PORT}`
  );
});