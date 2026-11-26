// Models sometimes decorate list items with emoji or Slack-style shortcodes (":white_check_mark:").
// The UI already draws its own icons, so strip them. Safe on the client and the server.

const SHORTCODE = /:[a-z0-9_+-]+:/gi
const EMOJI = /[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu
const LEADING_BULLET = /^\s*(?:[-*\u2022\u2013]\s+)+/

export function cleanItem(text: string): string {
  return text.replace(SHORTCODE, "").replace(EMOJI, "").replace(LEADING_BULLET, "").replace(/\s{2,}/g, " ").trim()
}

export function cleanItems(items: string[]): string[] {
  return items.map(cleanItem).filter(Boolean)
}
