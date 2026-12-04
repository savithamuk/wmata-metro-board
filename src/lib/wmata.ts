import type { TrainPrediction, BoardGroup, LineCode } from './types.js';

const BASE = 'https://api.wmata.com';

interface WmataApiTrain {
  Car: string;
  Destination: string;
  DestinationCode: string;
  DestinationName: string;
  Group: string;
  Line: string;
  LocationCode: string;
  LocationName: string;
  Min: string;
}

function minSortKey(min: string): number {
  if (min === 'BRD') return -2;
  if (min === 'ARR') return -1;
  const n = parseInt(min, 10);
  return isNaN(n) ? 999 : n;
}

export async function fetchPredictions(stationCode: string, apiKey: string): Promise<BoardGroup[]> {
  const res = await fetch(
    `${BASE}/StationPrediction.svc/json/GetPrediction/${stationCode}`,
    { headers: { 'api_key': apiKey } }
  );
  if (!res.ok) throw new Error(`WMATA API error: ${res.status}`);
  const data: { Trains: WmataApiTrain[] } = await res.json();

  const grouped: Record<string, TrainPrediction[]> = { '1': [], '2': [] };
  for (const t of data.Trains) {
    if (t.Group !== '1' && t.Group !== '2') continue;
    grouped[t.Group].push({
      car: t.Car,
      destination: t.Destination,
      destinationName: t.DestinationName,
      group: t.Group as '1' | '2',
      line: t.Line as LineCode,
      min: t.Min,
    });
  }

  return (['1', '2'] as const)
    .map(g => ({
      group: g,
      trains: grouped[g]
        .sort((a, b) => minSortKey(a.min) - minSortKey(b.min))
        .slice(0, 2),
    }))
    .filter(g => g.trains.length > 0);
}
