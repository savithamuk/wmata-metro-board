import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { fetchPredictions } from '../src/lib/wmata.js';

const MOCK_RESPONSE = {
  Trains: [
    { Car: '8', Destination: 'ShdyGrv', DestinationCode: 'A15', DestinationName: 'Shady Grove', Group: '1', Line: 'RD', LocationCode: 'A01', LocationName: 'Metro Center', Min: '5' },
    { Car: '8', Destination: 'ShdyGrv', DestinationCode: 'A15', DestinationName: 'Shady Grove', Group: '1', Line: 'RD', LocationCode: 'A01', LocationName: 'Metro Center', Min: '12' },
    { Car: '8', Destination: 'ShdyGrv', DestinationCode: 'A15', DestinationName: 'Shady Grove', Group: '1', Line: 'RD', LocationCode: 'A01', LocationName: 'Metro Center', Min: '20' },
    { Car: '6', Destination: 'Glenmont', DestinationCode: 'B12', DestinationName: 'Glenmont', Group: '2', Line: 'RD', LocationCode: 'A01', LocationName: 'Metro Center', Min: 'BRD' },
    { Car: '6', Destination: 'Glenmont', DestinationCode: 'B12', DestinationName: 'Glenmont', Group: '2', Line: 'RD', LocationCode: 'A01', LocationName: 'Metro Center', Min: '8' },
  ]
};

beforeEach(() => {
  global.fetch = vi.fn().mockResolvedValue({
    ok: true,
    json: () => Promise.resolve(MOCK_RESPONSE)
  } as unknown as Response);
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe('fetchPredictions', () => {
  it('calls WMATA predictions endpoint with station code', async () => {
    await fetchPredictions('A01', 'test-key');
    expect(global.fetch).toHaveBeenCalledWith(
      'https://api.wmata.com/StationPrediction.svc/json/GetPrediction/A01',
      expect.objectContaining({ headers: expect.objectContaining({ 'api_key': 'test-key' }) })
    );
  });

  it('returns 2 groups', async () => {
    const groups = await fetchPredictions('A01', 'test-key');
    expect(groups).toHaveLength(2);
    expect(groups[0].group).toBe('1');
    expect(groups[1].group).toBe('2');
  });

  it('caps each group at 2 trains', async () => {
    const groups = await fetchPredictions('A01', 'test-key');
    expect(groups[0].trains).toHaveLength(2);
    expect(groups[1].trains).toHaveLength(2);
  });

  it('sorts BRD before numeric', async () => {
    const groups = await fetchPredictions('A01', 'test-key');
    expect(groups[1].trains[0].min).toBe('BRD');
    expect(groups[1].trains[1].min).toBe('8');
  });

  it('maps API response fields to TrainPrediction shape', async () => {
    const groups = await fetchPredictions('A01', 'test-key');
    const train = groups[0].trains[0];
    expect(train.destinationName).toBe('Shady Grove');
    expect(train.line).toBe('RD');
    expect(train.min).toBe('5');
    expect(train.group).toBe('1');
  });

  it('throws on non-ok response', async () => {
    global.fetch = vi.fn().mockResolvedValue({ ok: false, status: 401 } as Response);
    await expect(fetchPredictions('A01', 'bad-key')).rejects.toThrow('WMATA API error: 401');
  });
});
