// Opens a clean print page in a new tab. The user can print it or choose
// "Save as PDF" in the browser print box. No extra library is needed.

export const pdfEsc = (s) =>
  String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function openPrintPdf(title, bodyHtml) {
  const w = window.open('', '_blank');
  if (!w) {
    window.alert('Please allow pop-ups to open the PDF page.');
    return;
  }
  w.document.write(`<!doctype html>
<html><head><meta charset="utf-8"><title>${pdfEsc(title)}</title>
<style>
  * { box-sizing: border-box; }
  body { font-family: system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif; color: #111; margin: 0; padding: 28px 32px; line-height: 1.5; }
  h1 { font-size: 21px; margin: 0 0 4px; }
  h2 { font-size: 16px; margin: 18px 0 4px; }
  .meta { font-size: 12px; color: #555; margin: 0 0 12px; }
  .q { font-size: 15px; font-weight: 600; margin: 10px 0 12px; white-space: pre-wrap; }
  .label { font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #666; margin: 12px 0 4px; }
  .a { font-size: 13.5px; white-space: pre-wrap; }
  .block { border-top: 1px solid #ddd; padding-top: 12px; margin-top: 14px; }
  .item { margin: 4px 0 4px 16px; }
  .muted { color: #666; font-size: 13px; }
  .foot { margin-top: 24px; border-top: 1px solid #ddd; padding-top: 8px; font-size: 11px; color: #777; }
  @media print { body { padding: 0; } }
</style></head>
<body>${bodyHtml}
<div class="foot">BCA Study Assignment · Study Assistant</div>
</body></html>`);
  w.document.close();
  w.focus();
  setTimeout(() => {
    try { w.print(); } catch { /* user can press Ctrl+P */ }
  }, 350);
}
