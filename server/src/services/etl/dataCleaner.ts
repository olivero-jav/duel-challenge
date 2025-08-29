import fs from 'fs';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';

const DATA_DIR = path.resolve('../../data/mixed');
const CLEAN_DIR = path.resolve('../../cleanedData/cleaned');
const ERROR_DIR = path.resolve('../../cleanedData');
const ERROR_LOG = path.join(ERROR_DIR, 'error.log');

function ensureDirectories() {
    if (!fs.existsSync(CLEAN_DIR)) fs.mkdirSync(CLEAN_DIR, { recursive: true });
    if (!fs.existsSync(ERROR_DIR)) fs.mkdirSync(ERROR_DIR, { recursive: true });
}

function cleanEmail(email: any): string {
    if (!email || typeof email !== 'string') return 'unknown@example.com';
    email = email.trim().toLowerCase();
    return email.includes('@') ? email : 'unknown@example.com';
}

function cleanHandle(handle: any): string {
    if (!handle || typeof handle !== 'string') return 'unknown';
    handle = handle.replace(/^(https?:\/\/\S+\/|@|#)/, '').trim();
    if (!handle || handle.toLowerCase() === 'error_handle') return 'unknown';
    return handle;
}

function cleanName(name: any): string {
    if (!name || typeof name !== 'string') return 'Unknown User';
    const trimmed = name.trim();
    return trimmed === '???' ? 'Unknown User' : trimmed;
}

function cleanNumber(value: any): number {
    const n = Number(value);
    return isNaN(n) ? 0 : n;
}

function cleanDate(dateStr: any): string {
    const date = new Date(dateStr);
    return isNaN(date.getTime()) ? new Date().toISOString() : date.toISOString();
}

function cleanPostUrl(url: any): string {
    if (!url || typeof url !== 'string') return 'https://example.com';
    if (url === 'broken_link') return 'https://example.com';
    return url;
}

function processUser(filePath: string) {
    try {
        const raw = fs.readFileSync(filePath, 'utf-8');
        const user = JSON.parse(raw);

        if (!user.user_id) {
            fs.appendFileSync(ERROR_LOG, `No user_id: ${filePath}\n`);
            return;
        }

        user.name = cleanName(user.name);
        user.email = cleanEmail(user.email);
        user.instagram_handle = cleanHandle(user.instagram_handle);
        user.tiktok_handle = cleanHandle(user.tiktok_handle);
        user.joined_at = cleanDate(user.joined_at);

        if (!Array.isArray(user.advocacy_programs)) user.advocacy_programs = [];

        user.advocacy_programs.forEach((program: any) => {
            program.program_id = program.program_id || uuidv4();
            program.brand = String(program.brand || 'Unknown Brand');
            program.total_sales_attributed = Math.round(cleanNumber(program.total_sales_attributed) * 100) / 100;

            if (!Array.isArray(program.tasks_completed)) program.tasks_completed = [];

            program.tasks_completed.forEach((task: any) => {
                task.task_id = task.task_id || uuidv4();
                task.platform = typeof task.platform === 'string' ? task.platform : 'Unknown Platform';
                task.post_url = cleanPostUrl(task.post_url);
                task.likes = cleanNumber(task.likes);
                task.comments = cleanNumber(task.comments);
                task.shares = cleanNumber(task.shares);
                task.reach = cleanNumber(task.reach);
            });
        });

        fs.writeFileSync(path.join(CLEAN_DIR, path.basename(filePath)), JSON.stringify(user, null, 2));
    } catch (err) {
        fs.appendFileSync(ERROR_LOG, `Error parsing ${filePath}: ${err}\n`);
    }
}

function runCleaner() {
    ensureDirectories();
    const files = fs.readdirSync(DATA_DIR)
        .filter(f => /^user_\d+\.json$/.test(f))
        .sort(() => 0.5 - Math.random())
        .slice(0, 500);

    files.forEach(file => processUser(path.join(DATA_DIR, file)));
}

runCleaner();
