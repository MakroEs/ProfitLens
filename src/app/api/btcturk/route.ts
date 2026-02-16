import { NextResponse } from 'next/server';
import { fetchBtcTurkTickers } from '@/lib/adapters/btcturk';

export async function GET() {
    try {
        const data = await fetchBtcTurkTickers();
        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ error: 'BtcTurk Fetch Failed' }, { status: 500 });
    }
}
