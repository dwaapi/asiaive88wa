import fs from "fs";
import path from "path";

const PASSCODE = "asialive88pass"; // ganti sesuai kebutuhan

export async function POST(req) {
  const body = await req.json();
  const { passcode, whatsapp, redirect } = body;

  if (passcode !== PASSCODE) {
    return new Response(JSON.stringify({ error: "Unauthorized" }), { status: 403 });
  }

  const filePath = path.join(process.cwd(), "data", "config.json");
  fs.writeFileSync(filePath, JSON.stringify({ whatsapp, redirect }, null, 2));

  return Response.json({ success: true });
}
