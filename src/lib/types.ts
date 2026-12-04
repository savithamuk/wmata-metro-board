export type LineCode = 'RD' | 'BL' | 'OR' | 'SV' | 'YL' | 'GR';

export interface Station {
  code: string;
  name: string;
  lines: LineCode[];
  altCode?: string;
}

export interface TrainPrediction {
  car: string;
  destination: string;
  destinationName: string;
  group: '1' | '2';
  line: LineCode;
  min: string;
}

export interface BoardGroup {
  group: '1' | '2';
  trains: TrainPrediction[];
}
