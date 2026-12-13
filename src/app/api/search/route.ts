import { NextRequest, NextResponse } from "next/server";
import { searchProductsByName } from "@/lib/api";

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q") || "";

  if (!query.trim()) {
    return NextResponse.json({ products: [] });
  }

  const products = await searchProductsByName(query);
  return NextResponse.json({ products });
}