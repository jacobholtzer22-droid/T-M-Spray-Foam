import { Barlow_Condensed, IBM_Plex_Sans } from 'next/font/google'

/**
 * Two typefaces, self-hosted through next/font. Barlow Condensed is the display
 * face: a hard, narrow industrial grotesque that reads like a drawing title
 * block. IBM Plex Sans carries the body at 17px with a technical, plain voice.
 */
export const headingFont = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-heading',
  display: 'swap',
})

export const bodyFont = IBM_Plex_Sans({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-body',
  display: 'swap',
})
