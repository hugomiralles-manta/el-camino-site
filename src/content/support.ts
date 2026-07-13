/**
 * Donation campaign configuration.
 *
 * `campaignUrl` is the public HelloAsso form; appending `/widget` gives the
 * embeddable version rendered in an iframe on /soutenir/. Set it back to null
 * to switch the page to its "coming soon" state.
 *
 * The QR code printed on the company's business cards points at /soutenir/ and
 * must keep working whatever the value here — never rename or remove that page.
 */
export const support: { campaignUrl: string | null } = {
  campaignUrl:
    'https://www.helloasso.com/associations/fusibles-et-dentelles/formulaires/1',
};
