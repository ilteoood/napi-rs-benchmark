import { describe, test } from "vitest";

import { jsonStringify } from "../@napi/benchmark/index.js";
import * as wasm from "../wasm-pack/pkg/wasm_pack.js";
import { resultComparator } from "./resultComparator.mjs";

const SIZES = [1, 10, 100, 1000, 10_000, 100_000, 1_000_000];

for (const size of SIZES) {
  describe(`json stringify benchmark ${size}`, () => {
    test(`json stringify ${size}`, async ({ bench }) => {
      const numberToFill = Math.ceil(Math.random() * SIZES.at(-1));
      const array = new Array(size).fill(numberToFill);
      let rustResult, jsResult, wasmResult;

      await bench.compare(
        bench('NAPI stringify', () => {
          rustResult = jsonStringify(array);
        }),
        bench('JSON stringify', () => {
          jsResult = JSON.stringify(array);
        }),
        bench('WASM stringify', () => {
          wasmResult = wasm.json_stringify(array);
        }),
        { time: 500, iterations: 5 },
      );

      resultComparator(rustResult, jsResult, wasmResult);
    });
  });
}
