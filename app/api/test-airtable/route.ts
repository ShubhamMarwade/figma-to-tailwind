import Airtable from "airtable";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const airtable = new Airtable({
      apiKey: process.env.AIRTABLE_API_KEY,
    });

    const base = airtable.base(process.env.AIRTABLE_BASE_ID!);

    await base(process.env.AIRTABLE_TABLE_NAME!).create([
      {
        fields: {
          Email: "test@example.com",
          Source: "API Test",
          CreatedAt: new Date().toISOString(),
        },
      },
    ]);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { success: false, error: "Airtable failed" },
      { status: 500 }
    );
  }
}
