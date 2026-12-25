import test from 'ava'

import { arraySum, base64Encode, fibonacci, jsonStringify, noop, uriParse } from '../index.js'

test('jsonStringify from native', (t) => {
  t.is(jsonStringify([1, 2, 3]), '[1,2,3]')
})

test('base64Encode from native', (t) => {
  t.is(base64Encode('hello'), 'aGVsbG8=')
})

test('arraySum from native', (t) => {
  t.is(arraySum([1, 2, 3]), 6)
})

test('uriParse from native', (t) => {
  t.deepEqual(uriParse('https://user:pass@example.com:8080/path?q=1#frag'), {
    scheme: 'https',
    userinfo: 'user:pass',
    host: 'example.com',
    port: 8080,
    path: '/path',
    query: 'q=1',
    fragment: 'frag',
    reference: 'uri',
  })
})

test('fibonacci from native', (t) => {
  t.is(fibonacci(10), 55)
})

test('noop from native', (t) => {
  t.notThrows(() => noop())
})
