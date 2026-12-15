import { compareFiles } from 'tests/common';
import { describe, expect, it } from 'vitest';

describe('Issues', () => {
  describe('issue #697', () => {
    describe.each(['auto', 'svelte'] as const)(
      'pugFramework: %s',
      (pugFramework) => {
        it('should preserve object attributes and format interpolations', async () => {
          const { actual, expected } = await compareFiles(import.meta.url, {
            formatOptions: { pugFramework },
          });
          expect(actual).toBe(expected);
        });

        it('should keep the formatted result unchanged', async () => {
          const { actual, expected } = await compareFiles(import.meta.url, {
            source: 'formatted.pug',
            formatOptions: { pugFramework },
          });
          expect(actual).toBe(expected);
        });
      },
    );

    it('should preserve extra whitespace in inline piped text when enabled', async () => {
      const { actual, code } = await compareFiles(import.meta.url, {
        source: 'whitespace.unformatted.pug',
        target: null,
        formatOptions: {
          pugPreserveWhitespace: true,
        },
      });
      expect(actual).toBe(code);
    });

    it('should remove extra whitespace in inline piped text when disabled', async () => {
      const { actual, expected } = await compareFiles(import.meta.url, {
        source: 'whitespace.unformatted.pug',
        target: 'whitespace.formatted.pug',
        formatOptions: {
          pugPreserveWhitespace: false,
        },
      });
      expect(actual).toBe(expected);
    });
  });
});
