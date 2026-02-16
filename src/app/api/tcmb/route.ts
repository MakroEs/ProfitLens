import { NextResponse } from 'next/server';
import { fetchTCMBQuotes } from '@/lib/adapters/tcmb';

export async function GET() {
    try {
        const data = await fetchTCMBQuotes();
        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ error: 'TCMB Fetch Failed' }, { status: 500 });
    }
}
