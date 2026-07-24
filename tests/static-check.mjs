import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');
const [index, config, analyze, industry, pitchRules, vercel] = await Promise.all([
  read('index.html'), read('config.js'), read('api/analyze.js'), read('api/industry.js'), read('pitch-rules.js'), read('vercel.json'),
]);

assert.match(index, /<html lang="vi">/);
assert.match(index, /<meta name="description"/);
assert.match(index, /fetch\('\/api\/analyze'/);
assert.doesNotMatch(index, /anthropic-dangerous-direct-browser-access/);
assert.doesNotMatch(index, /localStorage\.setItem\('claude_api_key'/);
assert.match(config, /SUPA_URL\s*=\s*"https:\/\/[a-z0-9]+\.supabase\.co"/);
assert.match(config, /SUPA_ANON\s*=\s*"sb_publishable_[A-Za-z0-9_-]+"/);
assert.doesNotMatch(config, /service_role|sb_secret_/i);
assert.match(analyze, /MAX_COMPETITORS/);
assert.match(analyze, /AbortSignal\.timeout/);
assert.match(industry, /INDUSTRY_SCHEMA/);
assert.match(pitchRules, /Phòng mua \/ Thu mua/);
assert.match(index, /Bản đồ người nghe theo DMU/);
assert.match(index, /Loại hình doanh nghiệp/);
assert.match(index, /Ngành Other bắt buộc kết nối API/);
assert.match(index, /Insight ngành cần dùng khi thuyết trình/);
assert.match(index, /Tín hiệu hành vi tìm kiếm và ra quyết định/);
assert.match(index, /Câu hỏi cần khai thác trước khi chốt giải pháp/);
assert.match(index, /Cơ hội SEO đáng chú ý trong ngành/);
assert.match(index, /Bằng chứng và dữ liệu nên chuẩn bị/);
assert.match(index, /Thời gian ra quyết định/);
assert.doesNotMatch(index, /Chân trời quyết định/);
assert.match(index, /Chiến lược dành riêng cho tổ hợp đã chọn/);
assert.match(index, /Người cần thuyết phục trước/);
assert.match(index, /Người nghe và mức hiểu SEO/);
assert.match(index, /Cách mở với người này/);
assert.match(index, /Câu hỏi kiểm tra mức hiểu/);
assert.match(index, /\.config \.pbmod.*color:#fff/);
assert.match(index, /LEGACY_ADMIN_EMAIL='lbph\.work@gmail\.com'/);
assert.match(index, /app_metadata\?\.role==='admin'/);
assert.match(pitchRules, /Cơm áo gạo tiền/);
assert.match(pitchRules, /Người phê duyệt tài chính/);

const emoji = /[\u{1F300}-\u{1FAFF}]/gu;
const visibleEmoji = [...index.matchAll(emoji)].map((match) => match[0]);
assert.deepEqual(visibleEmoji, ['💕'], 'Giao diện chỉ được giữ icon trái tim đã duyệt');

const headers = JSON.parse(vercel).headers.flatMap((rule) => rule.headers);
for (const key of ['X-Content-Type-Options', 'Referrer-Policy', 'Permissions-Policy', 'X-Frame-Options']) {
  assert(headers.some((header) => header.key === key), `Thiếu header ${key}`);
}

console.log('Static checks passed.');
