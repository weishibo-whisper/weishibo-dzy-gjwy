/*
姓名：魏士博 | 学号：24002060412 |
时间：2026-12-14 | 大模型：Codex
*/

import fs from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const collectionPath = path.join(
  root,
  'docs',
  'postman',
  'weishibo-api-complete.postman_collection.json'
);
const environmentPath = path.join(
  root,
  'docs',
  'postman',
  'weishibo-api.postman_environment.json'
);

const collection = JSON.parse(await fs.readFile(collectionPath, 'utf8'));
const environmentDocument = JSON.parse(await fs.readFile(environmentPath, 'utf8'));
const environment = new Map(
  environmentDocument.values
    .filter(item => item.enabled !== false)
    .map(item => [item.key, item.value])
);

const results = [];
let assertionCount = 0;
let failedCount = 0;

function replaceVariables(value) {
  if (Array.isArray(value)) return value.map(replaceVariables);
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, replaceVariables(item)])
    );
  }
  if (typeof value !== 'string') return value;
  return value.replace(/\{\{([^}]+)\}\}/g, (_match, key) => {
    return environment.has(key) ? String(environment.get(key)) : `{{${key}}}`;
  });
}

function requestUrl(rawUrl) {
  return replaceVariables(typeof rawUrl === 'string' ? rawUrl : rawUrl.raw);
}

function requestHeaders(items = []) {
  return Object.fromEntries(
    items
      .filter(item => item.disabled !== true)
      .map(item => [
        replaceVariables(item.key),
        replaceVariables(item.value)
      ])
  );
}

async function send(request) {
  const headers = requestHeaders(request.header);
  const body = request.body?.mode === 'raw'
    ? replaceVariables(request.body.raw)
    : undefined;
  const response = await fetch(requestUrl(request.url), {
    method: request.method,
    headers,
    body
  });
  const text = await response.text();
  let json;
  try {
    json = JSON.parse(text);
  } catch {
    json = null;
  }
  return {
    code: response.status,
    status: response.status,
    headers: Object.fromEntries(response.headers),
    text: () => text,
    json: () => json
  };
}

function assertionError(message) {
  throw new Error(message);
}

function makeExpectation(actual) {
  const assertEqual = expected => {
    if (!Object.is(actual, expected)) {
      assertionError(`expected ${JSON.stringify(actual)} to equal ${JSON.stringify(expected)}`);
    }
    return expectation;
  };
  const expectation = {
    eql: assertEqual,
    equal: assertEqual,
    property(name) {
      if (actual === null || actual === undefined || !(name in Object(actual))) {
        assertionError(`expected value to have property ${name}`);
      }
      return expectation;
    },
    include(value) {
      if (!String(actual).includes(String(value))) {
        assertionError(`expected ${JSON.stringify(actual)} to include ${JSON.stringify(value)}`);
      }
      return expectation;
    },
    greaterThan(value) {
      if (!(actual > value)) {
        assertionError(`expected ${actual} to be greater than ${value}`);
      }
      return expectation;
    },
    least(value) {
      if (!(actual >= value)) {
        assertionError(`expected ${actual} to be at least ${value}`);
      }
      return expectation;
    },
    a(type) {
      const matches = type === 'array'
        ? Array.isArray(actual)
        : typeof actual === type;
      if (!matches) assertionError(`expected ${JSON.stringify(actual)} to be a ${type}`);
      return expectation;
    },
    an(type) {
      return expectation.a(type);
    }
  };
  expectation.to = expectation;
  expectation.be = expectation;
  expectation.have = expectation;
  expectation.at = expectation;
  return expectation;
}

function makeContext(state, requestName) {
  const pending = [];
  const responseApi = {
    to: {
      have: {
        status(expected) {
          if (state.response.code !== expected) {
            assertionError(`expected HTTP ${expected}, received ${state.response.code}`);
          }
        }
      }
    },
    json: () => state.response.json()
  };
  const pm = {
    response: responseApi,
    environment: {
      get: key => environment.get(key),
      set: (key, value) => environment.set(key, value)
    },
    expect: makeExpectation,
    sendRequest(request, callback) {
      pending.push(
        send(request).then(response => callback(null, response))
      );
    },
    test(name, callback) {
      assertionCount += 1;
      try {
        callback();
        results.push({ requestName, name, passed: true });
      } catch (error) {
        failedCount += 1;
        results.push({ requestName, name, passed: false, error: error.message });
      }
    }
  };
  return { pm, pending };
}

async function runScript(lines, state, requestName, listen) {
  const script = (lines || []).join('\n');
  if (!script.trim()) return;
  const { pm, pending } = makeContext(state, requestName);
  const execute = new Function('pm', 'atob', script);
  execute(pm, atob);
  await Promise.all(pending);
  if (listen === 'prerequest') {
    state.prerequestAssertions = assertionCount;
  }
}

for (const item of collection.item) {
  const state = { response: null };
  const preRequestEvents = (item.event || []).filter(
    event => event.listen === 'prerequest'
  );
  for (const event of preRequestEvents) {
    await runScript(
      event.script?.exec,
      state,
      item.name,
      'prerequest'
    );
  }

  state.response = await send(item.request);
  const testEvents = (item.event || []).filter(
    event => event.listen === 'test'
  );
  for (const event of testEvents) {
    await runScript(event.script?.exec, state, item.name, 'test');
  }

  const requestFailures = results.filter(
    result => result.requestName === item.name && !result.passed
  );
  console.log(
    `${requestFailures.length ? 'FAIL' : 'PASS'} ${item.name} [HTTP ${state.response.code}]`
  );
}

for (const failure of results.filter(result => !result.passed)) {
  console.error(`\n${failure.requestName} / ${failure.name}\n${failure.error}`);
}

console.log(JSON.stringify({
  requests: collection.item.length,
  assertions: assertionCount,
  passed: assertionCount - failedCount,
  failed: failedCount
}, null, 2));

if (failedCount) process.exitCode = 1;
