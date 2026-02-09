import type { PlasmoCSConfig } from "plasmo"

import { Storage } from "@plasmohq/storage"

import { FakeSiteType, FilterType } from "~interfaces/enums"

export const config: PlasmoCSConfig = {
  matches: ["https://www.dlsite.com/*"]
}

const storage = new Storage({
  area: "local"
})

const applyFilter = async () => {
  const type = (await storage.get("filterType")) as FilterType
  const fakeSiteType = (await storage.get("fakeSiteType")) as FakeSiteType

  console.log(type, fakeSiteType)

  if (!type || type === FilterType.NONE) {
    const tabs = await chrome.tabs.query({ url: "https://www.dlsite.com/*" })
    tabs.forEach((tab) => {
      chrome.tabs.sendMessage(tab.id, {
        type: "reloadPage"
      })
    })
    return
  } else if (type === FilterType.TITLE) {
    document.title = "DLsite"
    removeFavicon()
  } else if (type === FilterType.FAKE_SITE) {
    applyFakeSite(fakeSiteType || FakeSiteType.Youtube)
  }
}

const applyFakeSite = (fakeSiteType: FakeSiteType) => {
  removeFavicon()

  if (fakeSiteType === FakeSiteType.Youtube) {
    document.title = "YouTube"
    setFavicon("https://www.youtube.com/favicon.ico")
  } else if (fakeSiteType === FakeSiteType.Twitter) {
    document.title = "X"
    setFavicon("https://favicone.com/google.com")
  } else if (fakeSiteType === FakeSiteType.Github) {
    document.title = "GitHub"
    setFavicon("https://github.com/favicon.ico")
  }
}

const setFavicon = (url: string) => {
  const link = document.createElement("link")
  link.rel = "icon"
  link.href = url
  link.id = "custom-favicon"
  document.head.appendChild(link)
}

const removeFavicon = () => {
  const existingFavicon = document.getElementById("custom-favicon")
  if (existingFavicon) {
    existingFavicon.remove()
  }
}

window.addEventListener("load", applyFilter)

storage.watch({
  filterType: (c) => {
    applyFilter()
  },
  fakeSiteType: (c) => {
    applyFilter()
  }
})

chrome.runtime.onMessage.addListener((message) => {
  if (
    message.type === "filterTypeChanged" ||
    message.type === "fakeSiteTypeChanged"
  ) {
    applyFilter()
  }
})
