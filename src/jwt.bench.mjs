import nodeRsJwt from '@node-rs/jsonwebtoken';
import { createSigner } from 'fast-jwt';
import { describe, test } from 'vitest';

for (let i = 0; i < 10; i++) {
  describe(`jwt benchmark ${i}`, () => {
    test(`jwt sign ${i}`, async ({ bench }) => {
      const payload = { a: 1, b: 2, c: 3 };
      const algorithm = 'HS256';
      const key = 'secretsecretsecret';

      const fastjwtSign = createSigner({ algorithm, key, noTimestamp: true })
      const signOptions = { algorithm };

      let rustResult, jsResult;

      await bench.compare(
        bench('NAPI JWT sign', () => {
          rustResult = nodeRsJwt.signSync(payload, key, signOptions);
        }),
        bench('JS JWT sign', () => {
          jsResult = fastjwtSign(payload);
        }),
      );
    });
  });
}
