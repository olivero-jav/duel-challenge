import fs from 'fs';
import path from 'path';
import mongoose from 'mongoose';
import User from '../../schemas/User.js';

const CLEAN_DIR = path.resolve('../../cleanedData/cleaned');
const MONGO_URI = 'mongodb://localhost:27017/duel-challenge';

async function loadUsers() {
  try {
    await mongoose.connect(MONGO_URI);

    if (!fs.existsSync(CLEAN_DIR)) {
      console.error(`Cleaned data directory not found: ${CLEAN_DIR}`);
      return;
    }

    const files = fs.readdirSync(CLEAN_DIR).filter((f) => /^user_\d+\.json$/.test(f));
    let loadedCount = 0;

    for (const file of files) {
      const filePath = path.join(CLEAN_DIR, file);
      try {
        const raw = fs.readFileSync(filePath, 'utf-8');
        const user = JSON.parse(raw);

        if (!user.user_id) {
          continue;
        }

        await User.updateOne(
          { user_id: user.user_id },
          { $set: user },
          { upsert: true }
        );

        loadedCount++;
      } catch (err) {
        console.error(`Error parsing file ${file}:`, err);
      }
    }

    console.log(`Loaded ${loadedCount} users into duel-challenge.users`);
  } catch (err) {
    console.error('Error loading users:', err);
  } finally {
    await mongoose.disconnect();
  }
}

loadUsers();
