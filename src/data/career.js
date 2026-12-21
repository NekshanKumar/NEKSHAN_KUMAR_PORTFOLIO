/**
 * Facts quoted in more than one place, kept here so the page and the chatbot
 * can't drift apart. Years are worked out from the start date, so that line
 * never goes stale.
 */
const STARTED = new Date(2022, 11, 1) // December 2022, PharmIT Services

const yearsSince = (start, now = new Date()) => {
  const months = (now.getFullYear() - start.getFullYear()) * 12 + now.getMonth() - start.getMonth()
  return Math.floor(months / 12)
}

export const YEARS = yearsSince(STARTED)
export const TEAM_SIZE = 11
// For running text on the page: the typewriter face draws 11 like "ll".
export const TEAM_SIZE_WORD = 'eleven'
export const PROJECT_COUNT = 13
export const COMPANY_COUNT = 3
export const ROLE = 'Senior Frontend Developer & Team Lead'
