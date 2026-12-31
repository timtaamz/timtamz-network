import { useState } from "react";
export const labs = [
  "Blockchain Builder",
  "Wallet Anatomy",
  "Transaction Explorer",
  "Gas Calculator",
  "Approval Simulator",
  "Network Switch Simulator",
  "Phishing Detective",
];
export function Lab({ i }: { i: number }) {
  const [pick, set] = useState(-1),
    [blocks, B] = useState([1, 2, 3]),
    [units, U] = useState("21000"),
    [price, P] = useState("2");
  let hash = 0;
  const options = (a: string[], b: string[]) => (
    <>
      <div className="row">
        {a.map((x, j) => (
          <button key={x} aria-pressed={pick === j} onClick={() => set(j)}>
            {x}
          </button>
        ))}
      </div>
      <p role="status">{b[pick] || "Select an option to investigate."}</p>
    </>
  );
  let valid =
    /^[1-9]\d{0,8}$/.test(units) && /^\d{1,8}(\.\d{1,9})?$/.test(price);
  let wei = valid
    ? BigInt(units) *
      BigInt(price.split(".")[0] + (price.split(".")[1] || "").padEnd(9, "0"))
    : BigInt(0);
  let digits = String(wei).padStart(19, "0");
  return (
    <section>
      <small>FICTIONAL DATA • OFFLINE PRACTICE</small>
      <h2>{labs[i]}</h2>
      {
        [
          <>
            <p>
              Tap a block to change its ticket count. Watch the fingerprints
              downstream recompute.
            </p>
            <div className="row">
              {blocks.map((v, j) => {
                let prev = hash;
                hash = (prev * 31 + v * 17 + j) % 9973;
                return (
                  <button
                    key={j}
                    onClick={() =>
                      B(blocks.map((n, k) => (j === k ? n + 1 : n)))
                    }
                  >
                    #{j + 1} · {v} tickets
                    <br />
                    {prev} → {hash}
                  </button>
                );
              })}
              <button
                disabled={blocks.length >= 10}
                onClick={() => B([...blocks, 1])}
              >
                + Block
              </button>
            </div>
            Each input includes the previous result. This toy checksum
            illustrates dependencies only. Real chains also require consensus.
          </>,
          <>
            <p>Inspect this shortened fictional address.</p>
            {options(
              ["0x", "DEMO…", "7ABC"],
              [
                "Hexadecimal prefix. It does not identify a chain.",
                "The middle is abbreviated. A full EVM address has 40 hexadecimal digits after the prefix.",
                "The suffix is easy to imitate. Check every character. No part reveals a recovery phrase.",
              ],
            )}
          </>,
          <>
            <p>
              Inspect each receipt field. Which one tells you the call failed?
            </p>
            {options(
              [
                "Hash #demo42",
                "From Lee",
                "To Library",
                "Fee 0.000042 ETH",
                "Status Reverted",
              ],
              [
                "Lookup reference for this transaction.",
                "The initiating account.",
                "The target program.",
                "21,000 × 2 gwei in this simplified example.",
                "Reverted means changes rolled back. Processing still cost gas.",
              ],
            )}
          </>,
          <>
            <p>
              Change either input to estimate the execution component only. No
              live prices or extra data fees.
            </p>
            <label>
              Gas units{" "}
              <input value={units} onChange={(e) => U(e.target.value)} />
            </label>
            <label>
              Price in gwei{" "}
              <input value={price} onChange={(e) => P(e.target.value)} />
            </label>
            <h3 role="status">
              {valid
                ? digits.slice(0, -18) +
                  "." +
                  digits.slice(-18).replace(/0+$/, "").padEnd(1, "0") +
                  " ETH"
                : "Enter positive whole units (up to 9 digits) and nonnegative gwei (8 digits plus up to 9 decimals)."}
            </h3>
            Units × price ÷ 1 billion gives ETH. Doubling either doubles this
            estimate.
          </>,
          <>
            <p>
              Library wants permission to spend 5 BOOK. Compare what remains
              after spending 2.
            </p>
            {options(
              ["Allow 5 BOOK", "Allow unlimited"],
              [
                "3 BOOK remain authorized. Check the spender even with a small cap.",
                "Future deposits may also be exposed until permission changes. Disconnecting alone does not revoke it.",
              ],
            )}
          </>,
          <>
            <p>
              Practice selecting the fictional Paper Test network. Its reference
              card says 77 • rpc.paper.example • scan.paper.example. Match all
              three.
            </p>
            {options(
              [
                "7 · rpc.paper.example · scan.paper.example",
                "77 · rpc.paper.example · scan.paper.example",
                "77 · rpc.other.example · scan.paper.example",
              ],
              [
                "Wrong chain ID.",
                "Match. In real use, verify all fields against official documentation.",
                "Unexpected gateway. It could return misleading data.",
              ],
            )}
          </>,
          <>
            <p>
              The fictional publisher controls paper.example. Inspect each
              destination from right to left.
            </p>
            {options(
              [
                "paper.example.gift.example",
                "learn.paper.example",
                "pap3r.example",
              ],
              [
                "Controlled under gift.example. Familiar text on the left can mislead.",
                "Under the expected domain. Still verify the page and prompts independently.",
                "A digit replaces a letter. Close the page.",
              ],
            )}
          </>,
        ][i]
      }
    </section>
  );
}
