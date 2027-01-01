import type { Options } from 'prettier';
import { format } from 'prettier';
import { plugin } from 'src/index';
import { describe, expect, it } from 'vitest';

describe('issue #78', () => {
  it.each([
    `foo(title="{{'something' | translate}} - {{'something else' | translate}}")`,
    String.raw`foo(title="{{'it\\'s }}' | translate}} - {{'ok' | translate}}")`,
    'foo(title="{{a|translate:{x:{y:1}}}}{{b}}")',
    "a(href='/users/{{user.id}}/posts/{{post.id}}')",
    'foo(class="button {{ one }}  {{ two }}")',
    'foo(class="{{ one }} {{ two }}", id="item-{{group}}-{{index}}")',
    'foo(style="color: {{color}}; width: {{size}}px")',
  ])('should preserve bindings and literal text in %s', async (input) => {
    const options: Options = {
      parser: 'pug',
      plugins: [plugin],
      pugFramework: 'angular',
    };
    const actual: string = await format(input, options);
    expect(actual).toBe(`${input}\n`);
    expect(await format(actual, options)).toBe(actual);
  });

  it('should keep bindings intact when merging class literals', async () => {
    const input: string = `p.btn(class!='{{ a }}  {{ b }}'   , title="go")`;
    const actual: string = await format(input, {
      parser: 'pug',
      plugins: [plugin],
      pugClassNotation: 'attribute',
    });
    expect(actual).toBe(`p(class!='btn {{ a }}  {{ b }}', title="go")\n`);
  });
});
