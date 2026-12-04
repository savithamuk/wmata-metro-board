import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'fs';

describe('.github/workflows/deploy.yml', () => {
  it('file exists', () => {
    expect(existsSync('.github/workflows/deploy.yml')).toBe(true);
  });
  it('triggers on push to main', () => {
    const yml = readFileSync('.github/workflows/deploy.yml', 'utf-8');
    expect(yml).toContain('push:');
    expect(yml).toContain('main');
  });
  it('deploys to gh-pages branch', () => {
    const yml = readFileSync('.github/workflows/deploy.yml', 'utf-8');
    expect(yml).toContain('gh-pages');
  });
});
