import type { CSSProperties } from "react";
import type { Dictionary } from "@/lib/i18n";
import { faces, photo } from "@/lib/media";
import type { FeatureKey } from "./FeatureIcon";

type Mock = Dictionary["mock"];

const bg = (src: string): CSSProperties => ({ backgroundImage: `url(${src})` });
const postPhotos = ["7657229", "6147083", "30929642", "6238198"];
const names = ["Amara", "Kwame", "Nia", "Tunde"];

function Avatar({ n, size }: { n: number; size?: number }) {
  return <span className="av" style={{ ...bg(faces[n % faces.length]), ...(size ? { width: size, height: size } : {}) }} />;
}

function Post({ n, image }: { n: number; image?: boolean }) {
  return (
    <div className="b">
      <div className="row">
        <Avatar n={n} />
        <div className="grow">
          <b>{names[n % names.length]}</b>
          <div className="bar" style={{ width: "60%" }} />
        </div>
      </div>
      {image ? (
        <div className="img" style={bg(photo(postPhotos[n % postPhotos.length]))} />
      ) : (
        <>
          <div className="bar" />
          <div className="bar" style={{ width: "70%" }} />
        </>
      )}
    </div>
  );
}

/** Sample in-app screen for each feature (illustrative content). */
export function PhoneScreen({ feature, m }: { feature: FeatureKey; m: Mock }) {
  switch (feature) {
    case "feed":
      return (
        <>
          <div className="t">{m.forYou}</div>
          <Post n={0} image />
          <Post n={1} />
          <Post n={2} image />
        </>
      );
    case "chat":
      return (
        <>
          <div className="t">Kwame</div>
          {m.chat.map((msg, n) => (
            <div key={msg} className={n % 2 ? "msg me" : "msg"}>
              {msg}
            </div>
          ))}
        </>
      );
    case "clan":
      return (
        <>
          <div className="t">Clans</div>
          {m.clans.map((clan, n) => (
            <div key={clan} className="b row">
              <Avatar n={n} />
              <b className="grow">{clan}</b>
              <span>{n % 2 ? m.public : m.private}</span>
            </div>
          ))}
        </>
      );
    case "page":
      return (
        <>
          <div className="img cover" style={bg(photo("33203798"))} />
          <div className="row page-av">
            <Avatar n={2} size={30} />
          </div>
          <div className="t">Kente Studio</div>
          <div className="bar" />
          <div className="bar" style={{ width: "60%", marginBottom: 8 }} />
          <Post n={3} image />
        </>
      );
    case "reel":
      return (
        <div className="reel" style={{ backgroundImage: `linear-gradient(180deg,transparent 45%,rgba(10,26,74,.85)),url(${photo("8303436")})` }}>
          <div className="row">
            <Avatar n={4} />
            <b>{m.reelAuthor}</b>
          </div>
          <div>{m.reelCaption}</div>
        </div>
      );
    case "match":
      return (
        <>
          <div className="t">{m.matches}</div>
          {(
            [
              ["Ama", 92],
              ["Femi", 87],
              ["Zuri", 81],
            ] as const
          ).map(([name, score], n) => (
            <div key={name} className="b row">
              <Avatar n={n + 1} />
              <div className="grow">
                <b>{name}</b>
                <div>{m.matchTopics[n]}</div>
              </div>
              <b className="score">{score}%</b>
            </div>
          ))}
        </>
      );
    case "games":
      return (
        <>
          <div className="t">{m.challenge}</div>
          {(
            [
              ["Kwame", 2480],
              ["Amara", 2315],
              ["Nia", 1990],
              ["Tunde", 1720],
            ] as const
          ).map(([name, score], n) => (
            <div key={name} className={n === 0 ? "b row lead" : "b row"}>
              <b className="rank">{n + 1}</b>
              <b className="grow">{name}</b>
              <span>{score.toLocaleString("en").replace(",", " ")}</span>
            </div>
          ))}
        </>
      );
    case "coin":
      return (
        <>
          <div className="t">{m.wallet}</div>
          <div className="b">
            <div>{m.balance}</div>
            <div className="big">1 240</div>
            <div>Rise Coins</div>
          </div>
          {m.perks.map((perk, n) => (
            <div key={perk} className="b row">
              <b className="grow">{perk}</b>
              <span>{[50, 200, 120][n]}</span>
            </div>
          ))}
        </>
      );
    case "pro":
      return (
        <>
          <div className="t">{m.projects}</div>
          <div className="b">
            <b>FarmLink</b>
            <div>{m.projectStage}</div>
            <div className="row chips">
              <span className="chip blue">{m.projectNeeds[0]}</span>
              <span className="chip warm">{m.projectNeeds[1]}</span>
            </div>
          </div>
          <Post n={1} />
          <Post n={2} />
        </>
      );
    case "shop":
      return (
        <>
          <div className="t">{m.shop}</div>
          <div className="grid">
            {["33203798", "30464941", "30247274", "7657229"].map((id, n) => (
              <div key={id}>
                <div className="tile" style={bg(photo(id))} />
                <b>{m.products[n]}</b>
                {n % 2 ? "" : " ✓"}
              </div>
            ))}
          </div>
        </>
      );
  }
}
