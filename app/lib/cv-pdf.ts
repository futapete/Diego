import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import { certifications } from "../data/certifications";
import { cvContact, education, experience, profileBeats, skillGroups } from "../data/cv";

const pageWidth = 595.28;
const pageHeight = 841.89;
const margin = 46;
const ink = rgb(0.09, 0.09, 0.1);
const muted = rgb(0.38, 0.38, 0.4);
const line = rgb(0.82, 0.82, 0.84);
const contentWidth = pageWidth - margin * 2;

function plain(value: string) {
  return value.replace(/[–—]/g, "-").replace(/[‘’]/g, "'").replace(/[“”]/g, '"').replace(/·/g, "-");
}

function wrap(text: string, font: PDFFont, size: number, maxWidth: number) {
  const words = plain(text).split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (font.widthOfTextAtSize(next, size) > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export async function buildCvPdf() {
  const doc = await PDFDocument.create();
  const regular = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  doc.setTitle(`${cvContact.name} — CV`);
  doc.setAuthor(cvContact.name);

  let page = doc.addPage([pageWidth, pageHeight]);
  let y = pageHeight - margin;

  function addPage() {
    page = doc.addPage([pageWidth, pageHeight]);
    y = pageHeight - margin;
  }

  function need(height: number) {
    if (y - height < margin) addPage();
  }

  function draw(value: string, size: number, font: PDFFont, color = ink, gap = 4) {
    page.drawText(plain(value), { x: margin, y: y - size, size, font, color });
    y -= size + gap;
  }

  function paragraph(value: string, size: number, leading: number, font: PDFFont, color = ink, gap = 0) {
    const lines = wrap(value, font, size, contentWidth);
    need(lines.length * leading + gap);
    for (const row of lines) {
      page.drawText(row, { x: margin, y: y - size, size, font, color });
      y -= leading;
    }
    y -= gap;
  }

  function rule() {
    need(14);
    y -= 6;
    page.drawLine({ start: { x: margin, y }, end: { x: pageWidth - margin, y }, thickness: 0.6, color: line });
    y -= 14;
  }

  function section(title: string) {
    need(36);
    y -= 8;
    draw(title.toUpperCase(), 9, bold, ink, 8);
    page.drawLine({ start: { x: margin, y: y + 4 }, end: { x: pageWidth - margin, y: y + 4 }, thickness: 0.6, color: line });
    y -= 6;
  }

  draw(cvContact.name, 22, bold, ink, 6);
  draw(cvContact.role, 11, regular, muted, 8);
  paragraph([cvContact.email, cvContact.phone, cvContact.linkedin, cvContact.site].join("  |  "), 9, 12, regular, muted, 4);

  section("Profile");
  paragraph(profileBeats.map((beat) => beat.text).join(" "), 10, 14, regular, ink, 2);

  section("Work experience");
  for (const item of experience) {
    const org = [item.org, item.place].filter(Boolean).join("  |  ");
    const block = wrap(item.body, regular, 10, contentWidth);
    need(36 + (org ? 14 : 0) + block.length * 14);
    draw(item.title, 12, bold, ink, 3);
    if (org) draw(org, 10, regular, ink, 2);
    draw(item.when, 9, regular, muted, 6);
    paragraph(item.body, 10, 14, regular, ink, 8);
  }

  section("Education");
  for (const item of education) {
    const block = wrap(item.body, regular, 10, contentWidth);
    need(48 + block.length * 14);
    draw(item.title, 12, bold, ink, 3);
    draw(item.org, 10, regular, ink, 2);
    draw(item.when, 9, regular, muted, 6);
    paragraph(item.body, 10, 14, regular, ink, 4);
    if (item.thesis) {
      const detail = `${item.thesis.kicker} — ${item.thesis.title} (${item.thesis.tech.join(", ")})`;
      const rows = wrap(detail, regular, 10, contentWidth);
      need(rows.length * 14 + 4);
      paragraph(detail, 10, 14, regular, ink, 4);
    }
  }

  section("Technical skills");
  for (const group of skillGroups) {
    const body = group.items.join(", ");
    const block = wrap(body, regular, 10, contentWidth);
    need(16 + block.length * 13);
    draw(group.title, 10, bold, ink, 3);
    paragraph(body, 10, 13, regular, ink, 6);
  }

  section("Certifications");
  for (const item of certifications) {
    const detail = [item.issuer, item.validThrough ? `Valid through ${item.validThrough}` : ""].filter(Boolean).join("  ·  ");
    const rows = wrap(`${item.title} — ${detail}`, regular, 10, contentWidth);
    need(rows.length * 14 + 2);
    paragraph(`${item.title} — ${detail}`, 10, 14, regular, ink, 2);
  }

  const pages = doc.getPages();
  pages.forEach((sheet: PDFPage, index) => {
    sheet.drawText(`${index + 1} / ${pages.length}`, {
      x: pageWidth - margin - 28,
      y: 28,
      size: 8,
      font: regular,
      color: muted,
    });
  });

  return doc.save();
}
