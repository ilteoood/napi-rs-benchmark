import { describe, test } from 'vitest';

import { fibonacci } from '../@napi/benchmark/index.js';
import * as wasm from '../wasm-pack/pkg/wasm_pack.js';
import { resultComparator } from './resultComparator.mjs';

const jsFibonacci = (n) => {
    if (n <= 1) return n;
    return jsFibonacci(n - 1) + jsFibonacci(n - 2);
}

const NUMBERS = Array.from({ length: 20 }, (_, i) => i + 1);

for (const number of NUMBERS) {
  describe(`fibonacci benchmark ${number}`, () => {
    test(`fibonacci ${number}`, async ({ bench }) => {
      let rustResult, jsResult, wasmResult;

      await bench.compare(
        bench('NAPI fibonacci', () => {
          rustResult = fibonacci(number);
        }),
        bench('JS fibonacci', () => {
          jsResult = jsFibonacci(number);
        }),
        bench('WASM fibonacci', () => {
          wasmResult = wasm.fibonacci(number);
        }),
      );

      resultComparator(rustResult, jsResult, wasmResult);
    });
  });
}
