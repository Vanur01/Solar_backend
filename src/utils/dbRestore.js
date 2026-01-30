import { exec } from "child_process";
import fs from "fs";
import dotenv from "dotenv";
dotenv.config();

const backupDir = "./backup";

export const restoreLatestBackup = () => {
  const backups = fs.readdirSync(backupDir)
    .filter(f => f.startsWith("mongodb-backup"))
    .sort();

  if (!backups.length) {
    console.log("⚠️ No backups found to restore");
    return;
  }

  const latestBackup = backups.at(-1);
  const backupPath = `${backupDir}/${latestBackup}`;

  const restoreCommand = `mongorestore --drop --uri="${process.env.MONGO_URL}" "${backupPath}"`;

  exec(restoreCommand, (error, stdout, stderr) => {
    if (error) {
      console.error("❌ Restore Failed:", error.message);
      return;
    }
    console.log(`✅ Database Restored Successfully from ${backupPath}`);
  });
};
