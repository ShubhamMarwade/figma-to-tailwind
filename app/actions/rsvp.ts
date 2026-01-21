"use server";

import Airtable from "airtable";

const airtable = new Airtable({
  apiKey: process.env.AIRTABLE_API_KEY,
});

const base = airtable.base(process.env.AIRTABLE_BASE_ID!);

export async function submitRSVP(email: string) {
  // Basic validation
  if (!email || !email.includes("@")) {
    throw new Error("Invalid email address");
  }

  try {
    await base(process.env.AIRTABLE_TABLE_NAME!).create({
      Email: email,
      Source: "Executive Roundtable",
      CreatedAt: new Date().toISOString(),
    });

    return { success: true };
  } catch (error) {
    console.error("Airtable submission failed:", error);
    throw new Error("Failed to submit RSVP");
  }
}
