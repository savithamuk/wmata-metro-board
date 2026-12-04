import { describe, it, expect } from 'vitest';
import { readFileSync } from 'fs';

describe('svelte.config.js', () => {
  it('uses adapter-static', () => {
    const src = readFileSync('svelte.config.js', 'utf-8');
    expect(src).toContain('@sveltejs/adapter-static');
  });
  it('sets base to /wmata-metro-board', () => {
    const src = readFileSync('svelte.config.js', 'utf-8');
    expect(src).toContain('/wmata-metro-board');
  });
});
