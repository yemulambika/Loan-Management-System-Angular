import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const uri = process.env.MONGO_URI;

try {
  const conn = await mongoose.connect(uri);
  const db = conn.connection.db;
  
  const indexes = await db.collection("loans").indexes();
  console.log("Current indexes on 'loans' collection:");
  indexes.forEach(idx => console.log(`  ${idx.name}:`, JSON.stringify(idx.key)));

  // Find and drop the problematic applicationId index
  const appIdIndex = indexes.find(i => i.key?.applicationId !== undefined);
  if (appIdIndex) {
    await db.collection("loans").dropIndex(appIdIndex.name);
    console.log(`\n✓ Dropped index: ${appIdIndex.name}`);
  } else {
    console.log("\n✓ No applicationId index found - already clean");
  }

  await mongoose.disconnect();
  console.log("\nDone! Restart the server for changes to take effect.");
} catch (error) {
  console.error("Error:", error.message);
  process.exit(1);
}