import type { Options } from 'prettier';
import { format } from 'prettier';
import { plugin } from 'src/index';
import { describe, expect, it } from 'vitest';

describe('issue #524', () => {
  it.each([
    ['h2 Link: \n  a Click\n', 'h2 Link:\n  | \n  a Click\n'],
    ['h2 Link:\n  a Click\n', 'h2 Link:\n  a Click\n'],
    ['h2 Link:\n  |\n  a Click\n', 'h2 Link:\n  |\n  a Click\n'],
    ['p foo \n  | \n  a A\n', 'p foo\n  | \n  | \n  a A\n'],
    ['div\n  span x\n  | \n  a Click\n', 'div\n  span x\n  | \n  a Click\n'],
  ])(
    'should preserve spacing before a child in %j',
    async (input, expected) => {
      const options: Options = { parser: 'pug', plugins: [plugin] };
      const actual: string = await format(input, options);
      expect(actual).toBe(expected);
      expect(await format(actual, options)).toBe(expected);
    },
  );
});
