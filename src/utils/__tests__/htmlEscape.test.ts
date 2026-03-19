import { escapeHtml } from '../htmlEscape';

describe('escapeHtml', () => {
  it('escapes ampersand and brackets', () => {
    expect(escapeHtml('<script>&')).toBe('&lt;script&gt;&amp;');
  });
  it('escapes quotes', () => {
    expect(escapeHtml('say "hi"')).toBe('say &quot;hi&quot;');
  });
});
