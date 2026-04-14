import { NextResponse } from 'next/server';

const FAKESTORE_URL = 'https://fakestoreapi.com/products';

export async function GET() {
  try {
    const res = await fetch(FAKESTORE_URL, {
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: `Remote API returned ${res.status}` },
        { status: 502 },
      );
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: 'Unable to retrieve products from remote API.' },
      { status: 502 },
    );
  }
}
