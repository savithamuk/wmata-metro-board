import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'fs';

describe('scriptable/metro-widget.js', () => {
  it('file exists', () => {
    expect(existsSync('scriptable/metro-widget.js')).toBe(true);
  });
  it('contains API_KEY placeholder', () => {
    const src = readFileSync('scriptable/metro-widget.js', 'utf-8');
    expect(src).toContain('YOUR_WMATA_API_KEY');
  });
  it('reads station from args.widgetParameter', () => {
    const src = readFileSync('scriptable/metro-widget.js', 'utf-8');
    expect(src).toContain('args.widgetParameter');
  });
  it('calls ListWidget', () => {
    const src = readFileSync('scriptable/metro-widget.js', 'utf-8');
    expect(src).toContain('ListWidget');
  });
  it('sets Script.setWidget', () => {
    const src = readFileSync('scriptable/metro-widget.js', 'utf-8');
    expect(src).toContain('Script.setWidget');
  });
});
