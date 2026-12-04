import { describe, it, expect } from 'vitest';
import { STATIONS, getStationByCode } from '../src/lib/stations.js';

describe('STATIONS', () => {
  it('has at least 90 stations', () => {
    expect(STATIONS.length).toBeGreaterThanOrEqual(90);
  });
  it('every station has a valid code, name, and at least one line', () => {
    for (const s of STATIONS) {
      expect(s.code).toMatch(/^[A-Z]\d{2}$/);
      expect(s.name.length).toBeGreaterThan(0);
      expect(s.lines.length).toBeGreaterThan(0);
    }
  });
  it('no duplicate station codes', () => {
    const codes = STATIONS.map(s => s.code);
    expect(new Set(codes).size).toBe(codes.length);
  });
  it('Metro Center A01 found with RD line', () => {
    const mc = getStationByCode('A01');
    expect(mc).toBeDefined();
    expect(mc!.name).toBe('Metro Center');
    expect(mc!.lines).toContain('RD');
  });
  it('Ashburn N11 found with SV line', () => {
    const ash = getStationByCode('N11');
    expect(ash).toBeDefined();
    expect(ash!.lines).toContain('SV');
  });
});
