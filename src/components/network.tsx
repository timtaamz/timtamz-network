import { useState, useEffect } from "react";
import records from "../data/networks.json";

export const nets = records;
type Network = (typeof nets)[number];
const cache = new Map<number, { time: number; result: string }>();
export function toggle(a: number[], i: number) {
  return a.includes(i) ? a.filter((x) => x !== i) : [...a, i];
}
export function Health({ network: n }: {network: Network}) {
  const [msg, M] = useState(""), [busy, W] = useState(false);
  useEffect(() => {
    M("");
  }, [n.id]);
  useEffect(() => {
    if (!msg) return;
    const entry = cache.get(n.id);
    if (!entry) return;
    const timer = setTimeout(() => M(""), Math.max(1, entry.time + 60000 - Date.now()));
    return () => clearTimeout(timer);
  }, [msg, n.id]);
  async function check() {
    const old = cache.get(n.id);
    if (old && Date.now() - old.time < 60000) { M(old.result); return; }
    W(true);
    let result = "", start = performance.now();
    try {
      const r = await fetch(n.rpc, {
        method: "POST", credentials: "omit", redirect: "error",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({jsonrpc: "2.0", id: 1, method: "eth_chainId", params: []}),
        signal: AbortSignal.timeout(5500),
      });
      if (!r.ok) result = "Unavailable · endpoint returned HTTP " + r.status;
      else {
        const data = await r.json();
        result = data.id !== 1 || data.jsonrpc !== "2.0" || typeof data.result !== "string" || !/^0x[0-9a-f]+$/i.test(data.result)
          ? "Unavailable · invalid endpoint reply"
          : Number(data.result) !== n.id
            ? "Chain ID mismatch — stop"
            : "Chain ID " + n.id + " matched · " + Math.round(performance.now() - start) + " ms";
      }
    } catch (e) {
      result = e instanceof TypeError ? "Unavailable · browser policy or connection failure" : e instanceof SyntaxError ? "Unavailable · invalid endpoint data" : "Unavailable · timeout or unsupported browser";
    }
    cache.set(n.id, {time: Date.now(), result}); M(result); W(false);
  }
  return <section>
    <h2>Endpoint health</h2>
    Optional read-only request to {n.name}. The provider sees your IP. This checks the endpoint, not the network's overall uptime. Browser CORS, rate limits and connection failures can prevent a result. Results expire after one minute.
    <p role="status">{busy ? "Checking…" : msg ? msg + " · " + new Date(cache.get(n.id)!.time).toLocaleString() : cache.has(n.id) ? "Stale result. Check again." : "Unknown"}</p>
    <button disabled={busy} onClick={check}>Check RPC</button>
  </section>;
}
function FaucetCards({ network: n }: {network: Network}) {
  if (n.type !== "Testnet") return null;
  return <div className="faucet-cards">
    {!n.faucets.length && <p>No verified faucet was found for this testnet.</p>}
    {n.faucets.map(f => <div className="faucet-card" key={f.url}>
      <div className="row"><strong>{f.name}</strong><span className="network-badge testnet">{f.label}</span></div>
      <dl className="faucet-facts">
        {Object.entries({"Amount":f.amount,"Cooldown":f.cooldown,"Login":f.login,"Mainnet balance":f.mainnetBalance,"Wallet connection":f.connectWallet,"CAPTCHA / verification":f.captcha,"Other conditions":f.other}).map(([k,v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
      </dl>
      <p><a href={f.url} rel="noopener noreferrer">Provider faucet</a> · <a href={f.source} rel="noopener noreferrer">Published rules</a></p>
      <small>Reviewed {f.verified}. {f.availability} Rules and supply can change.</small>
    </div>)}
  </div>;
}
export function Faucets() {
  return <article>
    <p>Test assets are for practice only. “Free with conditions” means the provider advertises a zero claim price but has eligibility or verification requirements. Do not pay upfront or share secrets. No wallet connection, signature, or claim is performed by this guide. Unpublished conditions are marked explicitly.</p>
    <div className="faucet-groups">
    {nets.filter(n => n.type === "Testnet").map(n => <section key={n.id} data-faucet-chain={n.id}>
      <h2><a href={"/" + n.id + "/"}>{n.name}</a> · Test {n.currency.replace(/^tBNB$/, "BNB")}</h2>
      <FaucetCards network={n} />
      <p><a href={n.source} rel="noopener noreferrer">Network documentation</a></p>
    </section>)}
    </div>
  </article>;
}
export function Directory({ detail = -1, s, save }) {
  const [query, Q] = useState(""), [filter, F] = useState("All"), [mode, V] = useState("Cards"), [copy, C] = useState("");
  const list = nets.filter(n => detail >= 0 ? n.id === detail : (filter === "All" || filter === n.type || filter === n.layer) && [n.name,n.id,n.ecosystem,n.layer,n.type].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  const groups = [...new Set(list.map(n => n.ecosystem))].map(eco => ({eco, items:list.filter(n => n.ecosystem === eco)}));
  async function copyField(v: string, key: string) {
    try { await navigator.clipboard.writeText(v); C(key); }
    catch { C("Select and copy manually"); }
  }
  function card(n: Network) {
    return <section className="network-card" key={n.id} data-chain-id={n.id}>
      <div className="network-card-head"><span className="network-initial" aria-hidden="true">{n.badge}</span><span className={"network-badge "+(n.type==="Testnet"?"testnet":"mainnet")}>{n.type === "Testnet" ? "TESTNET · PRACTICE" : "MAINNET · REAL ASSETS"}</span></div>
      <h2><a href={"/"+n.id+"/"}>{n.name}</a></h2>
      {n.layer} · EVM · {n.ecosystem}
      <p>{n.description}</p>
      {Object.entries({"Chain ID":String(n.id),Currency:n.currency,RPC:n.rpc,Explorer:n.scan}).map(([k,v]) => <div className="field" key={k}>
        <small>{k}</small><br/>
        {k==="Explorer"?<a href={v} rel="noopener noreferrer">{v}</a>:v}{" "}
        <button aria-label={"Copy "+k+" for "+n.name} onClick={()=>copyField(v,n.id+k)}>{copy===n.id+k?"Copied":"Copy"}</button>
      </div>)}
      <button aria-pressed={s.stars.includes(n.id)} onClick={()=>save({stars:toggle(s.stars,n.id)})}>{s.stars.includes(n.id)?"★ Bookmarked":"☆ Bookmark"}</button>
      {detail < 0 && mode === "Compare" && <div className="comparison-note"><h3>Trust & usage</h3><p>{n.trust}</p><p>{n.type==="Mainnet" ? "Real assets · no faucet" : "Separate practice ledger · test assets only"}</p><small>Documentation reviewed {n.verified}</small></div>}
      {detail >= 0 && <>
        <p className={"network-warning "+(n.type==="Testnet"?"testnet":"mainnet")}>{n.type==="Mainnet" ? "Mainnet uses real assets. No faucet is provided. Do not send real assets to a testnet or assume funds transfer between chains." : "Practice network only. Test tokens are separate from real funds; never send mainnet assets to a testnet."}</p>
        <h3>Trust assumptions</h3><p>{n.trust}</p>
        <p>Configuration documentation reviewed · {n.verified}<br/>{n.note}</p>
        <div className="row"><a href={n.source} rel="noopener noreferrer">Official network documentation</a>{n.extraSources.map((url,i)=><a key={url} href={url} rel="noopener noreferrer">Additional source {i+1}</a>)}<a href="/chapter-4/">Network lesson</a></div>
        {n.type==="Testnet" && <><h3>Faucets and eligibility</h3><FaucetCards network={n}/><a href="/faucets/">All testnet faucets</a>{n.id===84532 && <> · <a href="/passport/">Base Sepolia passport</a></>}</>}
      </>}
    </section>;
  }
  return <>
    {detail<0 && <>
      <p>Compare paired production and practice ledgers. Testnet tokens and balances are separate from mainnet assets. Polygon PoS is an independently secured sidechain, grouped with Layer 1-style networks for this filter.</p>
      <div className="row" aria-label="Network directory controls">
        <input aria-label="Find network" placeholder="Name, ecosystem or chain ID" value={query} onChange={e=>Q(e.target.value)}/>
        <select aria-label="Filter" value={filter} onChange={e=>F(e.target.value)}>{["All","Mainnet","Testnet","Layer 1","Layer 2"].map(x=><option key={x}>{x}</option>)}</select>
        <button aria-pressed={filter==="Testnet"} onClick={()=>F(filter==="Testnet"?"All":"Testnet")}>Testnet Only</button>
        {["Cards","Table","Compare"].map(x=><button key={x} aria-pressed={mode===x} onClick={()=>V(x)}>{x}</button>)}
      </div>
      <p role="status">{list.length} of {nets.length} networks</p>
    </>}
    {!list.length ? <p>No matching networks in this edition.</p> : detail>=0 ? <>{card(list[0])}<Health key={list[0].id} network={list[0]}/></> : mode==="Table" ?
      <div className="network-table-wrap"><table className="network-table"><thead><tr><th>Network</th><th>Type</th><th>Layer</th><th>ID</th><th>Asset</th></tr></thead><tbody>{groups.map(g=><GroupRows key={g.eco} group={g}/>)}</tbody></table></div> :
      <div className="network-groups">{groups.map(g=><div className="network-group" key={g.eco} data-ecosystem={g.eco}><h3 className="network-group-title">{g.eco}{g.eco==="GIWA" ? " · Testnet only" : ""}</h3>{mode==="Compare" && <p className="comparison-summary">{g.items.length===2 ? "Compare chain IDs, currency, endpoints and trust assumptions. Same currency symbols do not mean shared balances." : "One record matches your current filter."}</p>}<div className={mode==="Compare"?"compare network-pair":"gridder network-pair"}>{g.items.map(card)}</div></div>)}</div>}
    <p role="status">{copy==="Select and copy manually" && copy}</p>
  </>;
}
function GroupRows({group:g}) {
  return <><tr className="network-group-row"><th colSpan={5} scope="rowgroup">{g.eco}</th></tr>{g.items.map(n=><tr key={n.id} data-chain-id={n.id}><td><a href={"/"+n.id+"/"}>{n.name}</a></td><td><span className={"network-badge "+(n.type==="Testnet"?"testnet":"mainnet")}>{n.type}</span></td><td>{n.layer}</td><td>{n.id}</td><td>{n.currency}</td></tr>)}</>;
}
