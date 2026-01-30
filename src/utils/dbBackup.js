import { exec } from "child_process";
import fs from "fs";
import dotenv from "dotenv";
dotenv.config();

const backupDir = "./backup";

export const takeDBBackup = () => {
  if (!fs.existsSync(backupDir)) fs.mkdirSync(backupDir);

  const timestamp = new Date().toISOString().replace(/:/g, "-");
  const folderName = `mongodb-backup-${timestamp}`;
  const backupPath = `${backupDir}/${folderName}`;

  const backupCommand = `mongodump --uri="${process.env.MONGO_URL}" --out="${backupPath}"`;

  exec(backupCommand, (error, stdout, stderr) => {
    if (error) {
      console.error("❌ Backup Failed:", error.message);
      return;
    }
    console.log(`✅ Backup Created Successfully → ${backupPath}`);
  });
};
