import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';

describe('app.css', () => {
  it('defines --bg as #0a0a0a', () => {
    const css = readFileSync('src/app.css', 'utf-8');
    expect(css).toContain('--bg: #0a0a0a');
  });
  it('defines --orange as #ff6a00', () => {
    const css = readFileSync('src/app.css', 'utf-8');
    expect(css).toContain('--orange: #ff6a00');
  });
  it('defines all 6 line color variables', () => {
    const css = readFileSync('src/app.css', 'utf-8');
    for (const v of ['--line-rd', '--line-bl', '--line-or', '--line-sv', '--line-yl', '--line-gr']) {
      expect(css).toContain(v);
    }
  });
});
