import type { PlasmoCSConfig } from "plasmo"

export const config: PlasmoCSConfig = {
  matches: ["https://www.dlsite.com/*"],
  world: "MAIN"
}

chrome.runtime.onMessage.addListener((message) => {
  if (message.type === "reloadPage") {
    window.location.reload()
  }
})
