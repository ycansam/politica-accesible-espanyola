/** Texto plano de la página de un documento del BOE; null si no trae texto. */
export function textoBoe(html: string): string | null {
  const desde = html.indexOf('id="textoxslt"');
  if (desde < 0) return null;
  return html.slice(html.indexOf(">", desde) + 1)
    .replace(/<(script|style)[\s\S]*?<\/\1>/g, " ").replace(/<\/(p|h\d|li|div)>/g, "\n").replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"')
    .replace(/[ \t]+/g, " ").replace(/\n\s*\n+/g, "\n").trim();
}
