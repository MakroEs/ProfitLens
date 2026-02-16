'use client';

import { useQuery } from '@tanstack/react-query';
import { Asset, Quote } from '@/lib/types';

export function useQuotes(assetIds?: string[]) {
    return useQuery({
        queryKey: ['quotes', assetIds],
        queryFn: async () => {
            const res = await fetch('/api/quotes', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ assetIds }),
            });
            if (!res.ok) throw new Error('Kurlar alınırken hata oluştu');
            return res.json() as Promise<Record<string, Quote>>;
        },
        refetchInterval: 60000,
    });
}
