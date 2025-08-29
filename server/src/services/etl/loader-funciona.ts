import fs from 'fs';
import path from 'path';
import { MongoClient } from 'mongodb';

const CLEAN_DIR = path.resolve('../../cleanedData/cleaned');
const MONGO_URI = 'mongodb://localhost:27017/';
const DB_NAME = 'duel-challenge';
const COLLECTION_NAME = 'users';

async function loadUsers() {
    const client = new MongoClient(MONGO_URI);
    try {
        await client.connect();
        const db = client.db(DB_NAME);
        const collection = db.collection(COLLECTION_NAME);

        if (!fs.existsSync(CLEAN_DIR)) {
            console.error(`Cleaned data directory not found: ${CLEAN_DIR}`);
            return;
        }

        const files = fs.readdirSync(CLEAN_DIR).filter(f => /^user_\d+\.json$/.test(f));
        let loadedCount = 0;

        for (const file of files) {
            const filePath = path.join(CLEAN_DIR, file);
            try {
                const raw = fs.readFileSync(filePath, 'utf-8');
                const user = JSON.parse(raw);

                if (!user.user_id) continue;

                await collection.updateOne(
                    { user_id: user.user_id },
                    { $set: user },
                    { upsert: true }
                );
                loadedCount++;
            } catch (err) {
                console.error(`Error parsing file ${file}:`, err);
            }
        }

        console.log(`Loaded ${loadedCount} users into ${DB_NAME}.${COLLECTION_NAME}`);
    } catch (err) {
        console.error('Error connecting to MongoDB:', err);
    } finally {
        await client.close();
    }
}

loadUsers();
