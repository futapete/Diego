import { buildCvPdf } from "../lib/cv-pdf";

export async function GET() {
  const pdf = await buildCvPdf();
  return new Response(Buffer.from(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="Diego-Leo-Yodico-CV.pdf"',
      "Cache-Control": "no-store",
    },
  });
}
