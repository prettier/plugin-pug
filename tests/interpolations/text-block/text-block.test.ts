import { compareFiles } from 'tests/common';
import { describe, expect, it } from 'vitest';

describe('Interpolations', () => {
  it('should keep the position and the escapes of interpolations in text', async () => {
    const { expected, actual } = await compareFiles(import.meta.url);
    expect(actual).toBe(expected);
  });
});
