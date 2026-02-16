export type AssetType = 'CRYPTO' | 'FX' | 'METAL' | 'FUND';

export interface Asset {
  id: string;
  symbol: string;
  name: string;
  type: AssetType;
  source: 'btcturk' | 'tcmb';
}

export interface Quote {
  assetId: string;
  price: number;
  change24h: number | null;
  timestamp: string;
  source: string;
}

export interface CalcResult {
  units: number;
  targetValueTRY: number;
  grossProfitTRY: number;
  netProfitTRY: number;
  roi: number;
}
