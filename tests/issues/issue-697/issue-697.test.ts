import type { Options } from 'prettier';
import { format } from 'prettier';
import { plugin } from 'src/index';
import { describe, expect, it } from 'vitest';

describe('Issue 697', () => {
  const options: Options = { parser: 'pug', plugins: [plugin] };

  it.each([
    [`div(data-json='{"a":1}')`, String.raw`div(data-json="{\"a\":1}")`],
    [`div(x-data='{ msg: "hi" }')`, String.raw`div(x-data="{ msg: \"hi\" }")`],
  ])(
    'should preserve literal object attributes in %s',
    async (source, expected) => {
      const formatted: string = await format(source, options);

      expect(formatted).toBe(`${expected}\n`);
      expect(await format(formatted, options)).toBe(formatted);
    },
  );

  it.each([
    'ul\n  li: | one',
    'a(href="x"): | link',
    'p: |',
    'p: | #[strong bold]',
    'p: | #{ name }',
  ])('should preserve inline piped text in %s', async (source) => {
    const formatted: string = await format(source, options);

    expect(formatted).toBe(`${source}\n`);
    expect(await format(formatted, options)).toBe(formatted);
  });

  it.each(['text', '#{ name }', '#[strong text]'])(
    'should respect pugPreserveWhitespace before %s in inline piped text',
    async (text) => {
      const source: string = `p: |  ${text}\n`;
      const preserveOptions: Options = {
        ...options,
        pugPreserveWhitespace: true,
      };

      expect(await format(source, preserveOptions)).toBe(source);
      expect(
        await format(source, { ...options, pugPreserveWhitespace: false }),
      ).toBe(`p: | ${text}\n`);
    },
  );
});
