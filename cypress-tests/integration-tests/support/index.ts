import '@testing-library/cypress/add-commands'
import 'cypress-axe'

declare global {
  namespace Cypress {
    interface Chainable {
      isVisibleToUser(options?: IsVisibleToUserOptions): Chainable<boolean>
    }
  }
}
interface IsVisibleToUserOptions {
  checkWithinViewport?: boolean
}

const isWithinViewport = (el: HTMLElement): boolean => {
  const rect = el.getBoundingClientRect()
  const win = el.ownerDocument.defaultView

  if (!win) return false

  return rect.bottom > 0 && rect.top < win.innerHeight && rect.right > 0 && rect.left < win.innerWidth
}

const isCovered = (el: HTMLElement): boolean => {
  const rect = el.getBoundingClientRect()
  let parent = el.parentElement

  while (parent) {
    const style = el.ownerDocument.defaultView!.getComputedStyle(parent)

    const clipsY = ['hidden', 'clip', 'auto', 'scroll'].includes(style.overflowY)
    const clipsX = ['hidden', 'clip', 'auto', 'scroll'].includes(style.overflowX)

    if (clipsY || clipsX) {
      const parentRect = parent.getBoundingClientRect()

      if (
        (clipsY && (rect.top < parentRect.top || rect.bottom > parentRect.bottom)) ||
        (clipsX && (rect.left < parentRect.left || rect.right > parentRect.right))
      ) {
        return true
      }
    }

    parent = parent.parentElement
  }

  return false
}

// Cypress v16 now considers elements that have been clipped/moved out of view as visible: https://docs.cypress.io/app/core-concepts/interacting-with-elements
// This function does the usual visibility check plus verifies that element is not visually covered
// Each usage of this visibility function per test should be documented
// so that it’s clear why this is being used instead of the built-in be.visible check
Cypress.Commands.addQuery('isVisibleToUser', function (options: IsVisibleToUserOptions = {}) {
  const { checkWithinViewport = false } = options

  return $el =>
    Array.from($el).every(
      el =>
        Cypress.dom.isVisible(el as HTMLElement) &&
        !isCovered(el as HTMLElement) &&
        (!checkWithinViewport || isWithinViewport(el as HTMLElement)),
    )
})
