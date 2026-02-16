import { Quote } from '../types';

export async function fetchBtcTurkTickers(): Promise<Quote[]> {
    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 8000);
        const res = await fetch('https://api.btcturk.com/api/v2/ticker', {
            signal: controller.signal,
        });
        clearTimeout(timeoutId);
        if (!res.ok) throw new Error('BtcTurk API hatası');

        const data = await res.json();
        if (!data.success || !data.data) throw new Error('BtcTurk veri hatası');

        return data.data.map((item: any) => {
            const pair = item.pair;
            // Pair'i normalize et: BTC_TRY -> BTC-TRY
            // BtcTurk bazen BTCTRY bazen BTC_TRY dönebilir, ikisini de kapsayalım
            let assetId = pair.replace('_', '-');
            if (!assetId.includes('-')) {
                // Eğer ayraç yoksa ve TRY ile bitiyorsa ayır
                if (assetId.endsWith('TRY')) {
                    assetId = `${assetId.slice(0, -3)}-TRY`;
                } else if (assetId.endsWith('USDT')) {
                    assetId = `${assetId.slice(0, -4)}-USDT`;
                }
            }

            return {
                assetId,
                price: parseFloat(item.last),
                change24h: parseFloat(item.dailyPercent),
                timestamp: new Date().toISOString(),
                source: 'btcturk',
            };
        }).filter((q: Quote) => q.assetId);
    } catch (error) {
        console.error('BtcTurk Adaptör Hatası:', error);
        return [];
    }
}
