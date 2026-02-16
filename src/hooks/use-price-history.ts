'use client';

import { useQuery } from '@tanstack/react-query';

export interface PriceHistoryPoint {
    date: string;
    price: number;
    high?: number;
    low?: number;
    open?: number;
    volume?: number;
}

export interface PriceHistoryResponse {
    assetId: string;
    days: number;
    data: PriceHistoryPoint[];
}

export function usePriceHistory(assetId: string | null, days: number = 30) {
    return useQuery({
        queryKey: ['price-history', assetId, days],
        queryFn: async (): Promise<PriceHistoryResponse> => {
            const res = await fetch('/api/price-history', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ assetId, days }),
            });
            if (!res.ok) throw new Error('Fiyat geçmişi alınamadı');
            return res.json();
        },
        enabled: !!assetId,
        staleTime: 5 * 60 * 1000, // 5 dakika
    });
}
