import fastUri from 'fast-uri';
import { describe, test } from 'vitest';

import { uriParse } from '../@napi/benchmark/index.js';
import * as wasm from '../wasm-pack/pkg/wasm_pack.js';

const URI = 'uri://user:pass@example.com:123/one/two.three?q1=a1&q2=a2#body';

for (let i = 0; i < 10; i++) {
  describe(`fast uri benchmark ${i}`, () => {
    test(`fast uri ${i}`, async ({ bench }) => {
      let rustResult, jsResult, wasmResult;

      await bench.compare(
        bench('NAPI URI', () => {
          rustResult = uriParse(URI);
        }),
        bench('JS URI', () => {
          jsResult = fastUri.parse(URI);
        }),
        bench('WASM URI', () => {
          wasmResult = wasm.uri_parse(URI);
        }),
      );
    });
  });
}
