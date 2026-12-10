// Tiny one-shot signals shared between the loader and the hero.
function signal() {
  let resolve
  const promise = new Promise((r) => (resolve = r))
  let done = false
  return {
    promise,
    resolve: () => {
      if (!done) {
        done = true
        resolve()
      }
    },
    get done() {
      return done
    },
  }
}

export const heroFirstFrame = signal() // first hero frame decoded (or failed)
export const loaderDone = signal() // loader has left the screen
