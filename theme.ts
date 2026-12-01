/**
 * Visual theme. This is the one file (with app/fonts.ts) where the agent has
 * real freedom: pick a direction, a palette, and a hero layout so two client
 * sites do not look like the same site with different words. No business facts
 * belong here.
 *
 * Rules the palette must satisfy (AGENT.md Phase 2c): one dark neutral, one
 * warm or cool off-white, exactly one accent used on under 5% of any page. No
 * pure #000000 or #FFFFFF. `onPrimary` sits on `primary`, `onAccent` on
 * `accent`, `ink` on `bg` and `surface`. One radius and one shadow for the
 * whole site; components read them as CSS variables and nothing else.
 */
export type HeroVariant = 'full-bleed' | 'split'

export interface Theme {
  palette: {
    /** The dark neutral. Also the full-dark section background. */
    primary: string
    primaryDark: string
    primarySoft: string
    /** The single accent. Buttons, the call bar, small marks. Under 5% of any page. */
    accent: string
    accentDark: string
    /** The off-white page ground. */
    bg: string
    surface: string
    /** Body text. Never pure black. */
    ink: string
    muted: string
    line: string
    onPrimary: string
    onAccent: string
  }
  /**
   * 'full-bleed': client photo behind a dark scrim, headline and phone CTA
   * left-aligned in the lower third. Needs a photo that can carry it.
   * 'split': large photo one side, oversized type the other. For weaker photos.
   */
  heroVariant: HeroVariant
  /** The ONE corner radius for the site, in rem. 0 for hard edges. */
  radius: number
  /** The ONE shadow for the site, as a CSS box-shadow value. 'none' is valid. */
  shadow: string
}

/**
 * T&M: "spec sheet" direction. Cool concrete-grey ground, graphite bands, one
 * cobalt accent, condensed display type. Chosen after the competitor review in
 * .research/COMPETITORS.md: every ranking local competitor is navy and red or
 * black and yellow with a full-bleed hero, so this site goes light, technical
 * and split-layout, and keeps the client's cream-foam and steel photographs on
 * a neutral grey where they read as the subject.
 *
 * The accent is used only on buttons, the mobile call bar and small numerals,
 * well under 5% of any page. Off-white on the accent is 6.83:1 (WCAG AA body).
 * The accent is never used as text on graphite (2.0:1); on dark bands the
 * button carries an off-white ring instead.
 */
const theme: Theme = {
  palette: {
    primary: '#232A30',
    primaryDark: '#161B1F',
    primarySoft: '#E1E5E6',
    accent: '#2C4BC4',
    accentDark: '#2038A0',
    bg: '#EEF0EE',
    surface: '#F8F9F7',
    ink: '#1C2227',
    muted: '#55606A',
    line: '#CBD1D2',
    onPrimary: '#EEF0EE',
    onAccent: '#F8F9F7',
  },
  heroVariant: 'split',
  radius: 0.5,
  shadow: 'none',
}

export default theme
