import { NextResponse } from 'next/server';

const FAKESTORE_URL = 'https://fakestoreapi.com/products';
const TIMEOUT_MS = 8000;

export const maxDuration = 10;

export async function GET() {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const res = await fetch(FAKESTORE_URL, {
      next: { revalidate: 60 },
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!res.ok) {
      return NextResponse.json(
        { error: `Remote API returned ${res.status}` },
        { status: 502 },
      );
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    clearTimeout(timeoutId);

    if (error.name === 'AbortError') {
      return NextResponse.json(
        { error: 'Request to remote API timed out.' },
        { status: 504 },
      );
    }

    return NextResponse.json(
      { error: 'Unable to retrieve products from remote API.' },
      { status: 502 },
    );
  }
}
