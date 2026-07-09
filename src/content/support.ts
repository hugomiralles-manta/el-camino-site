/**
 * Donation campaign configuration.
 *
 * `campaignUrl` stays null until HelloAsso validates the campaign. Setting it to
 * the campaign URL is the only edit needed to switch /soutenir/ and the homepage
 * CTA from "coming soon" to a live donation link.
 *
 * The QR code printed on the company's business cards points at /soutenir/ and
 * must keep working whatever the value here — never rename or remove that page.
 */
export const support: { campaignUrl: string | null } = {
  campaignUrl: null,
};
