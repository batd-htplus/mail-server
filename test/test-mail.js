const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    host: 'localhost',
    port: 25,
    secure: false,
    auth: { user: 'admin@mail.localhost', pass: 'password123' },
    tls: { rejectUnauthorized: false }
});

const tests = [
    { name: 'Local', to: 'dev02@mail.localhost', shouldPass: true },
    { name: 'External', to: 'batd@htplus.software', shouldPass: false }
];

async function test(to, name, shouldPass) {
    console.log(`\n📧 ${name}: admin@mail.localhost → ${to}`);
    try {
        await transporter.sendMail({ from: 'admin@mail.localhost', to, subject: `Test ${name}` });
        console.log(`   ${shouldPass ? '✅ PASS' : '❌ FAIL (should reject)'}`);
        return shouldPass;
    } catch (error) {
        console.log(`   ${shouldPass ? '❌ FAIL' : '✅ PASS (rejected)'}`);
        return !shouldPass;
    }
}

async function run() {
    console.log('🚀 Mail Server Tests\n' + '='.repeat(50));
    const results = [];
    for (const t of tests) {
        results.push(await test(t.to, t.name, t.shouldPass));
        await new Promise(r => setTimeout(r, 500));
    }
    const allPass = results.every(r => r);
    console.log(`\n${allPass ? '✅ All tests passed!' : '❌ Tests failed'}`);
    process.exit(allPass ? 0 : 1);
}

run().catch(err => { console.error('❌ Error:', err.message); process.exit(1); });
