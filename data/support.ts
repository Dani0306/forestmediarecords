/**
 * "Apoya a Forest": how visitors can support the label with money.
 *
 * The section stays hidden until at least one way to give is filled in here:
 * a Bre-B key (`breb.key`) or a PayPal button (`paypal`). Nothing below is
 * invented; every empty string hides its piece.
 *
 * BRE-B (Colombia, no fees): create a key just for this in the bank or Nequi
 * app. Use an alphanumeric or email-type key, never a phone number or cédula:
 * the key is public on the site.
 *   key     the key exactly as the bank shows it
 *   holder  the account holder's name as the payer will see it in their app
 *   bank    optional, e.g. "Nequi" or "Bancolombia"
 *   qr      optional path to the QR image exported from the app, saved in
 *           `public/support/` (e.g. "/support/breb-qr.png"); keep it sharp
 *
 * PAYPAL (donors abroad): create a Donate button at paypal.com/donate/buttons.
 *   hostedButtonId  the button id (business accounts), OR
 *   business        the account email or merchant id (personal accounts);
 *                   fill one of the two, not both
 *   env             "sandbox" while testing, "production" when live
 *   paypalMe        optional paypal.me link, used if the popup can't open
 *
 * `suggested`: amounts in COP shown as ideas (the donor types the amount in
 * their own bank app). Empty hides the line.
 *
 * `uses`: what the money is for. One entry per real item the team needs;
 * `cost` in COP is optional; `status` is "needed" or "bought". Empty hides
 * the "A dónde va tu aporte" block.
 *
 * `supporters`: the "Quienes más apoyan" board. ONLY add someone who asked to
 * appear (their WhatsApp message is the record) and whose transfer shows in
 * the bank. One entry per person; the site orders them by `total`.
 *   id          a short unique slug, never reused ("juan-p")
 *   name        the public name THEY chose (Kick or artist name is fine)
 *   total       everything they have given so far, in COP, as it arrived;
 *               when they give again, raise this number
 *   showAmount  true only if they agreed to show the amount; without it the
 *               name shows in its place but the amount doesn't
 *   since       optional, first gift as "YYYY-MM"; breaks ties (earlier first)
 * The top five are ranked; the rest are named under "También apoyan".
 * To remove someone, delete their entry.
 *
 * `showBoard`: false hides the board (the rest of the section stays).
 *
 * `scene`: the loop behind the section's top (since 2026-12-06, at the team's request for "one of
 * our artists singing"): RS el Italiano recording in the studio, graded into the forge. Only our
 * own clips: an H.264 MP4 first (iPhones) and the WebM, plus a poster frame. Remove it (null)
 * and the section sits on plain forge black.
 */
export type SupportUse = {
  id: string;
  name: { es: string; en: string };
  body?: { es: string; en: string };
  /** Approximate cost in COP. */
  cost?: number;
  status: "needed" | "bought";
};

export type Supporter = {
  id: string;
  name: string;
  /** Everything given so far, in COP. */
  total: number;
  showAmount?: boolean;
  /** First gift, "YYYY-MM". */
  since?: string;
};

export type SupportScene = {
  mp4: string;
  webm: string;
  poster: string;
  /** Who and where, as a short mono line over the scene. */
  caption: { es: string; en: string };
  /** CSS object-position that keeps the artist in frame. */
  focus?: string;
};

export type Support = {
  breb: { key: string; holder: string; bank: string; qr: string };
  paypal: {
    hostedButtonId: string;
    business: string;
    env: "sandbox" | "production";
    paypalMe: string;
  };
  suggested: number[];
  uses: SupportUse[];
  supporters: Supporter[];
  showBoard: boolean;
  scene: SupportScene | null;
};

export const support: Support = {
  // From the Nequi Negocios QR sheet (marketing/donations/qr-code-donations.pdf, 2026-11-26).
  breb: {
    key: "0093728205",
    holder: "Forest Media Records · Daniel Colorado",
    bank: "Nequi",
    qr: "/support/breb-qr.png",
  },
  paypal: { hostedButtonId: "", business: "", env: "sandbox", paypalMe: "" },
  suggested: [],
  uses: [],
  supporters: [],
  showBoard: true,
  // RS el Italiano singing at the mic, Medellín at night through the window (the team's clip;
  // until 2026-12-06 a trending card, public/trending/renzo-estudio-01)
  scene: {
    mp4: "/support/rs-estudio-loop.mp4",
    webm: "/support/rs-estudio-loop.webm",
    poster: "/support/rs-estudio-loop.webp",
    caption: { es: "RS el Italiano en el estudio", en: "RS el Italiano in the studio" },
    focus: "50% 30%",
  },
};

export const hasBreb = (s: Support) => s.breb.key.length > 0;
export const hasPaypal = (s: Support) =>
  s.paypal.hostedButtonId.length > 0 ||
  s.paypal.business.length > 0 ||
  s.paypal.paypalMe.length > 0;

/** True once the team has filled in at least one way to give: the section, its nav link and its footer link appear. */
export const hasSupport = hasBreb(support) || hasPaypal(support);
