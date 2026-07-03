export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const

export const MOBILE_BREAKPOINT = BREAKPOINTS.md

export const SIDEBAR_WIDTH = "16rem"
export const SIDEBAR_WIDTH_MOBILE = "18rem"

export const TOAST_LIMIT = 1
export const TOAST_REMOVE_DELAY = 1000000

export const PAGINATION_DEFAULT_PAGE_SIZE = 10
export const PAGINATION_SIBLING_COUNT = 1

export const IDLE_TIMEOUT = 300000

export const KEYBOARD_KEYS = {
  ESCAPE: "Escape",
  ENTER: "Enter",
  TAB: "Tab",
  SPACE: " ",
  ARROW_UP: "ArrowUp",
  ARROW_DOWN: "ArrowDown",
  ARROW_LEFT: "ArrowLeft",
  ARROW_RIGHT: "ArrowRight",
  BACKSPACE: "Backspace",
  DELETE: "Delete",
} as const
