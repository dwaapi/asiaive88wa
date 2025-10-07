import fs from "fs";
import path from "path";

export async function GET() {
  const filePath = path.join(process.cwd(), "data", "config.json");
  const jsonData = JSON.parse(fs.readFileSync(filePath, "utf8"));
  return Response.json(jsonData);
}
