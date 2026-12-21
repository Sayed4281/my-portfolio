const test = require('node:test');
const assert = require('node:assert/strict');
const ts = require('typescript');
const fs = require('node:fs');

function setup(fail = false) {
  const sent = [];
  const source = fs.readFileSync('src/app/api/contact/route.ts', 'utf8');
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true }
  });
  const api = {};
  const mail = { createTransport: () => ({ sendMail: async options => {
    if (fail) throw new Error('private details');
    sent.push(options);
  } }) };
  require('node:vm').runInNewContext(outputText, {
    exports: api, process: { env: { EMAIL_PASS: 'mock', EMAIL_USER: 'site@example.com' } },
    require: id => id === 'nodemailer' ? mail : require(id)
  });
  const submit = body => api.POST(new Request('http://localhost/api/contact', {
    method: 'POST', body: JSON.stringify(body)
  }));
  return { sent, submit };
}

const form = { name: 'Test', email: 'visitor@example.org', subject: 'Work', message: 'Hello' };
test('the four visible fields send one plain-text message', async () => {
  const { sent, submit } = setup();
  assert.equal((await submit(form)).status, 200);
  assert.equal(sent.length, 1);
  assert.equal(sent[0].from, 'site@example.com');
  assert.equal(sent[0].replyTo, form.email);
  assert.equal(sent[0].html, undefined);
});
test('rejects invalid submissions before mail delivery', async () => {
  const { sent, submit } = setup();
  for (const change of [{subject:' '},{name:1},{email:'bad'},{message:'x'.repeat(4001)}]) {
    assert.equal((await submit({...form,...change})).status, 400);
  }
  assert.equal(sent.length, 0);
});
test('keeps mail errors private and limits repeated attempts', async () => {
  const { submit } = setup(true);
  const first = await submit(form);
  assert.equal(first.status, 502);
  assert.doesNotMatch(await first.text(), /private details/);
  for (let i = 0; i < 4; i++) await submit(form);
  assert.equal((await submit(form)).status, 429);
});
