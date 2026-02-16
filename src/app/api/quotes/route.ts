import { NextRequest, NextResponse } from 'next/server';
import { getQuotes } from '@/lib/adapters';
import { z } from 'zod';
import { ASSETS } from '@/lib/assets';

const ReqSchema = z.object({
    assetIds: z.array(z.string()).optional(),
});

export async function POST(req: NextRequest) {
    try {
        const body = await req.json().catch(() => ({}));
        const { assetIds } = ReqSchema.parse(body);

        const quotes = await getQuotes();

        if (assetIds && assetIds.length > 0) {
            const filtered: Record<string, any> = {};
            assetIds.forEach(id => {
                if (quotes[id]) filtered[id] = quotes[id];
            });
            return NextResponse.json(filtered);
        }

        return NextResponse.json(quotes);
    } catch (error) {
        console.error('API Hatası /api/quotes:', error);
        return NextResponse.json({ error: 'Kurlar alınamadı' }, { status: 500 });
    }
}

export async function GET() {
    const quotes = await getQuotes();
    return NextResponse.json(quotes);
}
