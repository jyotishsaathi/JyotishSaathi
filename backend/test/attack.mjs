import crypto from 'node:crypto';
const B = 'http://localhost:8790';
const post = async (p, body, headers = {}) => { const r = await fetch(B + p, { method: 'POST', headers: { 'content-type': 'application/json', ...headers }, body: typeof body === 'string' ? body : JSON.stringify(body) }); let t = await r.text(); try { t = JSON.parse(t); } catch {} return [r.status, t]; };
const get = async (p, headers = {}) => { const r = await fetch(B + p, { headers }); return [r.status, (await r.text()).slice(0, 80)]; };
let pass = 0, fail = 0;
const check = (name, ok, info) => { ok ? pass++ : fail++; console.log((ok ? 'BLOCKED/OK ' : '!! FAIL    ') + name + (info ? '  → ' + JSON.stringify(info).slice(0, 110) : '')); };
const hmac = (k, s) => crypto.createHmac('sha256', k).update(s).digest('hex');

// 1. login: guessing codes without the secret claim
const [, st] = await post('/api/login/start', { lang: 'en', name: 'Victim' });
check('login/start gives code + secret claim', st.ok && st.code && st.claim && st.claim.length === 48, { code: st.code });
check('status with code only (old attack)', (await post('/api/login/status', { code: st.code }))[1].error === 'bad_code');
check('status with wrong claim', (await post('/api/login/status', { code: st.code, claim: 'x'.repeat(48) }))[1].error === 'bad_code');
check('status with SQL-injection code', (await post('/api/login/status', { code: "' OR 1=1 --", claim: "' OR '1'='1" }))[1].error === 'bad_code');
// 2. forged WhatsApp webhook (pretend to be the victim's phone)
const wb = JSON.stringify({ entry: [{ changes: [{ value: { messages: [{ from: '919812345678', text: { body: 'Login ' + st.code } }] } }] }] });
check('webhook with no signature', (await post('/api/whatsapp/webhook', wb))[0] === 401);
check('webhook with fake signature', (await post('/api/whatsapp/webhook', wb, { 'x-hub-signature-256': 'sha256=' + hmac('guess', wb) }))[0] === 401);
check('login still not completed', (await post('/api/login/status', { code: st.code, claim: st.claim }))[1].verified === false);
// genuine Meta-signed message works
const [ws] = await post('/api/whatsapp/webhook', wb, { 'x-hub-signature-256': 'sha256=' + hmac('test-app-secret', wb) });
const [, ok1] = await post('/api/login/status', { code: st.code, claim: st.claim });
check('real signed login works, token issued', ws === 200 && ok1.verified && ok1.token, { verified: ok1.verified });
const tok = ok1.token;
check('token handed out only once', (await post('/api/login/status', { code: st.code, claim: st.claim }))[1].error === 'bad_code');
check('webhook verify with wrong token', (await get('/api/whatsapp/webhook?hub.mode=subscribe&hub.verify_token=nope&hub.challenge=x'))[0] === 403);
// 3. admin
check('admin CSV with no key', (await get('/api/admin/users.csv'))[0] === 401);
check('admin CSV with wrong key', (await get('/api/admin/users.csv', { authorization: 'Bearer wrong' }))[0] === 401);
check('grant self Premium without key', (await post('/api/admin/premium', { phone: '919812345678', days: 3000 }))[0] === 401);
check('admin stats wrong key', (await get('/api/admin/stats?key=abc'))[0] === 401);
check('admin CSV with real key works', (await get('/api/admin/users.csv', { authorization: 'Bearer this-is-a-long-admin-key-123456' }))[0] === 200);
let lastA; for (let i = 0; i < 30; i++) lastA = (await get('/api/admin/users.csv?key=guess' + i))[0];
check('admin key guessing gets locked out', lastA === 429);
// 4. payments
check('pay/verify forged signature', [400].includes((await post('/api/pay/verify', { token: tok, orderId: 'order_ABCDEF123', paymentId: 'pay_ABCDEF123', signature: 'deadbeef' }))[0]));
check('pay/verify junk ids', (await post('/api/pay/verify', { token: tok, orderId: '../../x', paymentId: 'p', signature: 'x' }))[1].error === 'bad_request');
check('pay/verify dev-order trick', (await post('/api/pay/verify', { token: tok, orderId: 'order_dev_1', paymentId: 'x', product: 'prem_y' }))[1].ok !== true);
const pw = JSON.stringify({ event: 'payment.captured', payload: { payment: { entity: { id: 'pay_X', amount: 49900, currency: 'INR', notes: { phone: '919812345678', product: 'prem_y' } } } } });
check('forged Razorpay webhook', (await post('/api/pay/webhook', pw, { 'x-razorpay-signature': hmac('guess', pw) }))[0] === 401);
const cheap = JSON.stringify({ event: 'payment.captured', payload: { payment: { entity: { id: 'pay_Y', amount: 100, currency: 'INR', notes: { phone: '919812345678', product: 'prem_y' } } } } });
await post('/api/pay/webhook', cheap, { 'x-razorpay-signature': hmac('whsecret', cheap) });
const [, me1] = await post('/api/me', { token: tok });
check('₹1 payment does not unlock ₹499 plan', !(me1.ent && me1.ent.premium) && !me1.premium, { premium: me1.premium });
check('play/verify fake purchase', (await post('/api/play/verify', { token: tok, product: 'premium_yearly', purchaseToken: 'fakefakefake' }))[1].ok !== true);
// 5. Premium-only AI without paying
check('AI Jyotishi without login', (await post('/api/ask', { question: 'hi' }))[0] === 401);
check('AI Jyotishi logged-in but free', (await post('/api/ask', { token: tok, question: 'hi' }))[0] === 402);
check('AI Jyotishi with forged token', (await post('/api/ask', { token: 'a'.repeat(48), question: 'hi' }))[0] === 401);
check('family add without family plan', (await post('/api/family/add', { token: tok, phone: '919800000001' }))[1].error === 'family_plan_required');
check('daily WhatsApp without Premium', (await post('/api/wa/daily', { token: tok, on: true, items: [] }))[0] === 402);
let g; for (let i = 0; i < 22; i++) g = (await post('/api/gift/redeem', { token: tok, code: 'GIFT' + i }))[0];
check('gift-code guessing gets locked out', g === 429);
// 6. junk / oversized input
check('palm with non-image data', (await post('/api/palm', { left: '<script>alert(1)</script>'.repeat(100), right: 'x' }))[1].error === 'bad_images');
check('compat oversized body', (await post('/api/compat', { data: { x: 'a'.repeat(30000) } }))[0] === 400);
check('broken JSON body', [400, 404, 200].includes((await post('/api/login/status', '{not json'))[0]));
check('ev with bad names ignored', (await post('/api/ev', { ev: { "x'; DROP TABLE users;--": 5 } }))[0] === 200);
check('unknown route', (await get('/api/../../etc/passwd'))[0] === 404);
check('server still healthy (no crash, users table intact)', (await post('/api/me', { token: tok }))[1].ok === true);
console.log(`\n${pass} attacks blocked / checks passed, ${fail} failed`);
