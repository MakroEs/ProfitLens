import { Asset, Quote } from '../types';
import { fetchBtcTurkTickers } from './btcturk';
import { fetchTCMBQuotes } from './tcmb';

const cache = new Map<string, { data: Quote[]; expiry: number }>();
const TTL = 30000; // 30 saniye

export async function getQuotes(assets?: Asset[]): Promise<Record<string, Quote>> {
    // Eğer assets sağlanmazsa hem btcturk hem tcmb verilerini çek
    const sources = assets ? new Set(assets.map(a => a.source)) : new Set(['btcturk', 'tcmb']);
    const allQuotes: Quote[] = [];

    for (const source of sources) {
        const cached = cache.get(source);
        if (cached && cached.expiry > Date.now()) {
            allQuotes.push(...cached.data);
            continue;
        }

        let fetched: Quote[] = [];
        if (source === 'btcturk') {
            fetched = await fetchBtcTurkTickers();
        } else if (source === 'tcmb') {
            fetched = await fetchTCMBQuotes();
        }

        if (fetched.length > 0) {
            cache.set(source, { data: fetched, expiry: Date.now() + TTL });
            allQuotes.push(...fetched);
        }
    }

    const result: Record<string, Quote> = {};

    if (assets) {
        assets.forEach(asset => {
            const quote = allQuotes.find(q => q.assetId === asset.id);
            if (quote) {
                result[asset.id] = quote;
            }
        });
    } else {
        // Assets yoksa tümünü dön
        allQuotes.forEach(q => {
            result[q.assetId] = q;
        });
    }

    return result;
}
