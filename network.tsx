import { useState, useEffect } from "react";
import { baseDoc, funds } from "./lessons";
export const nets = [8453, 84532].map((id, i) => ({
  id,
  name: i ? "Base Sepolia" : "Base Mainnet",
  type: i ? "Testnet" : "Mainnet",
  rpc: "https://" + (i ? "sepolia" : "mainnet") + ".base.org",
  scan: "https://" + (i ? "sepolia." : "") + "basescan.org",
  currency: "ETH",
  system: "Ethereum · EVM · Layer 2",
  source: baseDoc,
  verified: "2027-01-01T06:09+07:00",
  state: "Verified configuration",
  note: "Public RPC access is rate limited. Availability can change.",
}));
nets.forEach((n, i) => {
  if (
    n.id !== [8453, 84532][i] ||
    n.rpc !== ["https://mainnet.base.org", "https://sepolia.base.org"][i] ||
    n.scan !== ["https://basescan.org", "https://sepolia.basescan.org"][i] ||
    !Date.parse(n.verified) ||
    !n.source.startsWith("https://docs.base.org/")
  )
    throw Error("Unexpected configuration");
});
const cache = new Map<number, { time: number; result: string }>();
export function Health({ i }) {
  let n = nets[i],
    [msg, M] = useState(""),
    [busy, W] = useState(false);
  useEffect(() => {
    if (!msg) return;
    const timer = setTimeout(
      () => M(""),
      Math.max(1, cache.get(n.id)!.time + 60000 - Date.now()),
    );
    return () => clearTimeout(timer);
  }, [msg, n.id]);
  async function check() {
    let old = cache.get(n.id),
      time = Date.now();
    if (old && time - old.time < 60000) {
      M(old.result);
      return;
    }
    W(true);
    let result = "",
      start = performance.now();
    try {
      let r = await fetch(n.rpc, {
        method: "POST",
        credentials: "omit",
        redirect: "error",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: 1,
          method: "eth_chainId",
          params: [],
        }),
        signal: AbortSignal.timeout(5500),
      });
      if (!r.ok) result = "Endpoint returned HTTP " + r.status;
      else {
        let data = await r.json();
        result =
          data.id !== 1 ||
          data.jsonrpc !== "2.0" ||
          typeof data.result !== "string" ||
          !/^0x[0-9a-f]+$/i.test(data.result)
            ? "Invalid endpoint reply"
            : Number(data.result) !== n.id
              ? "Chain ID mismatch — stop"
              : "Chain ID " +
                n.id +
                " matched · " +
                Math.round(performance.now() - start) +
                " ms";
      }
    } catch (e) {
      result =
        e instanceof TypeError
          ? "Unavailable · browser policy or connection failure"
          : e instanceof SyntaxError
            ? "Invalid endpoint data"
            : "Unavailable · timeout or unsupported browser";
    }
    cache.set(n.id, { time, result });
    M(result);
    W(false);
  }
  return (
    <section>
      <h2>Endpoint health</h2>Optional read-only request to Base. The provider
      sees your IP. A failed check cannot establish an outage. Results expire
      after one minute.
      <p role="status">
        {busy
          ? "Checking…"
          : msg
            ? msg + " · " + new Date(cache.get(n.id)!.time).toLocaleString()
            : cache.has(n.id)
              ? "Stale result. Check again."
              : "Unknown"}
      </p>
      <button disabled={busy} onClick={check}>
        Check RPC
      </button>
    </section>
  );
}
export function Directory({ detail = -1, s, save }) {
  let [query, Q] = useState(""),
    [filter, F] = useState("All"),
    [mode, V] = useState("Cards"),
    [copy, C] = useState("");
  let list = nets.filter((n, i) =>
    detail >= 0
      ? i === detail
      : mode === "Compare" ||
        (["All", n.type, "Layer 2", "EVM"].includes(filter) &&
          [n.name, n.id, n.system, n.type]
            .join(" ")
            .toLowerCase()
            .includes(query.trim().toLowerCase())),
  );
  return (
    <>
      {detail < 0 && (
        <div className="row">
          {mode !== "Compare" && (
            <>
              <input
                aria-label="Find network"
                placeholder="Name, ecosystem or ID"
                value={query}
                onChange={(e) => Q(e.target.value)}
              />
              <select
                aria-label="Filter"
                value={filter}
                onChange={(e) => F(e.target.value)}
              >
                {[
                  "All",
                  "Mainnet",
                  "Testnet",
                  "EVM",
                  "Non-EVM",
                  "Layer 1",
                  "Layer 2",
                ].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </>
          )}
          {["Cards", "Table", "Compare"].map((x) => (
            <button key={x} aria-pressed={mode === x} onClick={() => V(x)}>
              {x}
            </button>
          ))}
        </div>
      )}
      {!list.length ? (
        <p>No matching networks in this edition.</p>
      ) : mode === "Table" ? (
        <table>
          <thead>
            <tr>
              <th>Network</th>
              <th>ID</th>
              <th>Asset</th>
            </tr>
          </thead>
          <tbody>
            {list.map((n) => (
              <tr key={n.id}>
                <td>
                  <a href={"/" + n.id + "/"}>{n.name}</a>
                </td>
                <td>{n.id}</td>
                <td>{n.currency}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className={mode === "Compare" ? "compare" : "gridder"}>
          {list.map((n) => {
            let i = nets.indexOf(n);
            return (
              <section key={i}>
                <img src="/base.svg" width="83" alt="Base" />
                <h2>
                  <a href={"/" + n.id + "/"}>{n.name}</a>
                </h2>
                {n.type} · {n.system}
                <p>
                  {i
                    ? "Rehearse with test ETH on a separate ledger."
                    : "Run apps with real ETH on a network that batches transactions for Ethereum."}
                </p>
                {Object.entries({
                  "Chain ID": String(n.id),
                  Currency: n.currency,
                  RPC: n.rpc,
                  Explorer: n.scan,
                }).map(([k, v]) => (
                  <div className="field" key={k}>
                    <small>{k}</small>
                    <br />
                    {k === "Explorer" ? <a href={v}>{v}</a> : v}{" "}
                    <button
                      onClick={async () => {
                        try {
                          await navigator.clipboard.writeText(v);
                          C(v + n.id);
                        } catch {
                          C("Select and copy manually");
                        }
                      }}
                    >
                      {copy === v + n.id ? "Copied" : "Copy"}
                    </button>
                  </div>
                ))}
                <button
                  aria-pressed={s.stars.includes(i)}
                  onClick={() => save({ stars: toggle(s.stars, i) })}
                >
                  {s.stars.includes(i) ? "★ Bookmarked" : "☆ Bookmark"}
                </button>
                {detail >= 0 && (
                  <>
                    <h3>Trust assumptions</h3>Base is an optimistic rollup.
                    Transaction ordering depends on a sequencer. Settlement,
                    upgrades and bridge withdrawals have separate risks.{" "}
                    {i
                      ? "Test assets and data can disappear."
                      : "Check withdrawal conditions before relying on access."}
                    <p>
                      {n.state} · {n.verified}
                      <br />
                      {n.note}
                    </p>
                    <div className="row">
                      <a href={n.source}>Configuration source</a>
                      <a href="https://www.base.org/">Website</a>
                      <a href="https://docs.base.org/">Base docs</a>
                      <a href="/chapter-4/">Network lesson</a>
                      {i === 1 && (
                        <>
                          <a href={funds}>Faucet sources</a>
                          <a href="/passport/">Open passport</a>
                        </>
                      )}
                    </div>
                  </>
                )}
              </section>
            );
          })}
        </div>
      )}
      <p role="status">{copy.startsWith("Select") && copy}</p>
      {detail >= 0 && <Health i={detail} />}
    </>
  );
}
export function toggle(a: number[], i: number) {
  return a.includes(i) ? a.filter((x) => x !== i) : [...a, i];
}
