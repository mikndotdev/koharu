import { Storage } from "@plasmohq/storage"
import { useStorage } from "@plasmohq/storage/hook"

import { FakeSiteType, FilterType } from "~interfaces/enums"

import "~/style.css"

import { SiGithub, SiX, SiYoutube } from "@icons-pack/react-simple-icons"
import koharu from "data-base64:~assets/koharu.gif"
import mikandev from "data-base64:~assets/mikandev.png"

const storage = new Storage({
  area: "local"
})

function IndexPopup() {
  const [type, setType] = useStorage<FilterType>(
    {
      key: "filterType",
      instance: storage
    },
    FilterType.NONE
  )

  const [fakeSiteType, setFakeSiteType] = useStorage<FakeSiteType>(
    {
      key: "fakeSiteType",
      instance: storage
    },
    FakeSiteType.Youtube
  )

  const handleChange = async (newType: FilterType) => {
    setType(newType)

    const tabs = await chrome.tabs.query({ url: "https://www.dlsite.com/*" })
    tabs.forEach((tab) => {
      chrome.tabs.sendMessage(tab.id, {
        type: "filterTypeChanged",
        value: newType
      })
    })
  }

  const handleFakeSiteChange = async (newFakeSiteType: FakeSiteType) => {
    setFakeSiteType(newFakeSiteType)

    const tabs = await chrome.tabs.query({ url: "https://www.dlsite.com/*" })
    tabs.forEach((tab) => {
      chrome.tabs.sendMessage(tab.id, {
        type: "fakeSiteTypeChanged",
        value: newFakeSiteType
      })
    })
  }

  return (
    <>
      <div
        className={"w-64 flex flex-col items-center justify-center px-3 py-5"}
        data-theme="valentine">
        <h1 className={"text-2xl font-bold"}>Koharu for DLsite</h1>
        <p className={"mt−2 text-center mb-4"}>
          エッチなタブタイトルはダメ！！死刑！！
        </p>
        <img src={koharu} />
        <p className={"mt-4 text-center"}>
          タイトルを隠す方法を選択してください
        </p>
        <select
          className={"select select-bordered w-full max-w-xs mt-2"}
          value={type}
          onChange={(e) => handleChange(e.target.value as FilterType)}>
          <option disabled>隠す方法を選択</option>
          <option value={FilterType.NONE}>隠さない</option>
          <option value={FilterType.TITLE}>タイトルを省略</option>
          <option value={FilterType.FAKE_SITE}>嘘サイト</option>
        </select>
        {type === FilterType.FAKE_SITE && (
          <select
            className={"select select-bordered w-full max-w-xs mt-2"}
            value={fakeSiteType}
            onChange={(e) =>
              handleFakeSiteChange(e.target.value as FakeSiteType)
            }>
            <option value={FakeSiteType.Youtube}>YouTube</option>
            <option value={FakeSiteType.Twitter}>Twitter</option>
            <option value={FakeSiteType.Github}>GitHub</option>
          </select>
        )}
        <div className={"flex flex-row items-center justify-center mt-4"}>
          <a href="https://mikn.dev" target={"_blank"} className={""}>
            <img src={mikandev} className={"w-1/3"} />
          </a>
          <a
            href="https://github.com/mikndotdev/koharu"
            target={"_blank"}
            className={""}>
            <SiGithub />
          </a>
        </div>
      </div>
    </>
  )
}

export default IndexPopup
