import { compareFiles } from 'tests/common';
import { describe, expect, it } from 'vitest';

describe('issue #251', () => {
  it.each(['unformatted.pug', 'formatted.pug'])(
    'should group only the v-for aliases in %s',
    async (source) => {
      const { actual, expected } = await compareFiles(import.meta.url, {
        source,
      });
      expect(actual).toBe(expected);
    },
  );
});
