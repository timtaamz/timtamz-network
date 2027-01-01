<img src="./assets/notebook.svg?v=2" width="100%" alt="Timtamz — Trying things. Breaking things. Learning things." />

# Timtamz Network Guide

Why do Base Mainnet and Base Sepolia both say **ETH**? If you find a transaction on one network, will the same explorer show it on the other?

Timtamz Network Guide is a local-first learning journal in English for people exploring blockchain networks and testnets for the first time. Read a short chapter, try a fictional example, then write down what you learned. You can finish every exercise without connecting a wallet or spending funds.

[Open the guide](https://timtamz-network.vercel.app) · [Try a lesson](#try-a-lesson) · [Screenshots](#screenshots) · [Page guide](#page-guide) · [Run locally](#run-locally) · [Maintenance](#maintenance)

## Try a lesson

Start with a question you can check for yourself. **Which network would you use to look up a Base Sepolia transaction?**

1. Open [Learn](https://timtamz-network.vercel.app/learn/) and choose [Understanding Networks](https://timtamz-network.vercel.app/chapter-4/). Read the diagram and the common mistake before answering the knowledge check.
2. Open [Networks](https://timtamz-network.vercel.app/networks/) and search for Base and select **Compare**. Both Base records use ETH. Look at the different chain IDs and explorer domains.
3. Inspect the [practice receipt](https://timtamz-network.vercel.app/play/?lab=2). Find the status and fee. What can you still be charged when a call reverts?
4. Return to [My Notebook](https://timtamz-network.vercel.app/notebook/). Write down which explorer you would use and why. Set a study goal or bookmark the network for another session.

**How scoring works.** Each chapter has one two-choice question with an explanation. Your latest answer counts. A correct answer earns one mastered chapter. A later incorrect answer puts it back in retry status. You can answer again after reviewing the explanation.

The [Base Sepolia Passport](https://timtamz-network.vercel.app/passport/) combines six self-reported practice steps with a chain ID question. The badge records study progress. It verifies neither onchain activity nor airdrop eligibility.

## Screenshots

<table>
  <tr><th width="76%">Desktop</th><th width="24%">Mobile</th></tr>
  <tr>
    <td valign="top"><img src="./docs/desktop.png" width="100%" alt="Desktop guide homepage with notebook navigation and hero" /></td>
    <td valign="top"><img src="./docs/mobile.png" width="100%" alt="Mobile guide homepage with compact menu" /></td>
  </tr>
</table>

## What you can study

The home page suggests starting chapters for **Beginner**, **Explorer** and **Builder**. You can open any chapter directly. Each includes a learning objective, a visual example, a common mistake, a practice link, a quiz, a takeaway and further reading.

| Chapters | Topics | A question to take away |
| --- | --- | --- |
| 1–2 | Blockchain Fundamentals · Wallets & Accounts | What can someone learn from a public address? |
| 3–4 | Transactions & Gas · Understanding Networks | Which receipt and network explain the fee? |
| 5–6 | Smart Contracts · Tokens & NFTs | What permission would an approval leave behind? |
| 7–8 | DeFi Foundations · Testnet Exploration | How can you compare an expected result with a recorded one? |
| 9–10 | Web3 Security · Independent Research | Which claims can you support with primary evidence? |

Use global search to jump to a lesson, network, page, glossary entry or lab. The glossary also has its own filter and links between related terms.

## Testnet Playground

All seven exercises use fictional data. Choose **Reset exercise** to repeat an experiment from its starting state.

| Exercise | Try this |
| --- | --- |
| [Blockchain Builder](https://timtamz-network.vercel.app/play/?lab=0) | Change the first block and watch later fingerprints change. The model uses a toy checksum. |
| [Wallet Anatomy](https://timtamz-network.vercel.app/play/?lab=1) | Inspect the prefix, shortened middle and suffix of a fictional address. |
| [Transaction Explorer](https://timtamz-network.vercel.app/play/?lab=2) | Find the sender, target, hash, fee and status of a reverted call. |
| [Gas Calculator](https://timtamz-network.vercel.app/play/?lab=3) | Hold units constant and halve the price per unit. |
| [Approval Simulator](https://timtamz-network.vercel.app/play/?lab=4) | Compare a five-token allowance with unlimited spending permission. |
| [Network Switch Simulator](https://timtamz-network.vercel.app/play/?lab=5) | Match a fictional chain ID, RPC gateway and explorer as a set. |
| [Phishing Detective](https://timtamz-network.vercel.app/play/?lab=6) | Read sample hostnames from right to left and spot a lookalike. |

**Gas example.** At 2 gwei per unit, 21,000 units cost 42,000 gwei, or **0.000042 ETH**. The calculator converts the price to integer wei before multiplying. It models execution cost only. It does not fetch live prices or include extra rollup data charges.

## Network reference

Use **Cards** for configuration details, **Table** for a compact list and **Compare** to inspect paired records side by side with additional trust and usage notes. Search by name, ecosystem or chain ID; filter All, Mainnet, Testnet, Layer 1, Layer 2, or use Testnet Only. The 17 records are grouped mainnet first and testnet second, with GIWA Sepolia as testnet only.

| Network | Chain ID | Layer | Currency | RPC endpoint | Explorer | Official documentation |
| --- | --- | --- | --- | --- | --- | --- |
| [Ethereum Mainnet](https://timtamz-network.vercel.app/1/) | `1` | Layer 1 | ETH | `https://ethereum-rpc.publicnode.com` | [Explorer](https://etherscan.io) | [Source](https://ethereum.org/developers/docs/networks/) |
| [Ethereum Sepolia](https://timtamz-network.vercel.app/11155111/) | `11155111` | Layer 1 | ETH | `https://ethereum-sepolia-rpc.publicnode.com` | [Explorer](https://sepolia.etherscan.io) | [Source](https://ethereum.org/developers/docs/networks/) |
| [Base Mainnet](https://timtamz-network.vercel.app/8453/) | `8453` | Layer 2 | ETH | `https://mainnet.base.org` | [Explorer](https://basescan.org) | [Source](https://docs.base.org/get-started/connect-to-base) |
| [Base Sepolia](https://timtamz-network.vercel.app/84532/) | `84532` | Layer 2 | ETH | `https://sepolia.base.org` | [Explorer](https://sepolia.basescan.org) | [Source](https://docs.base.org/get-started/connect-to-base) |
| [Arbitrum One](https://timtamz-network.vercel.app/42161/) | `42161` | Layer 2 | ETH | `https://arb1.arbitrum.io/rpc` | [Explorer](https://arbiscan.io) | [Source](https://docs.arbitrum.io/arbitrum-essentials/reference/node-providers) |
| [Arbitrum Sepolia](https://timtamz-network.vercel.app/421614/) | `421614` | Layer 2 | ETH | `https://sepolia-rollup.arbitrum.io/rpc` | [Explorer](https://sepolia.arbiscan.io) | [Source](https://docs.arbitrum.io/arbitrum-essentials/reference/node-providers) |
| [OP Mainnet](https://timtamz-network.vercel.app/10/) | `10` | Layer 2 | ETH | `https://mainnet.optimism.io` | [Explorer](https://explorer.optimism.io) | [Source](https://docs.optimism.io/op-mainnet/network-information/connecting-to-op) |
| [OP Sepolia](https://timtamz-network.vercel.app/11155420/) | `11155420` | Layer 2 | ETH | `https://sepolia.optimism.io` | [Explorer](https://testnet-explorer.optimism.io) | [Source](https://docs.optimism.io/op-mainnet/network-information/connecting-to-op) |
| [Polygon PoS](https://timtamz-network.vercel.app/137/) | `137` | Layer 1 | POL | `https://polygon.drpc.org` | [Explorer](https://polygonscan.com) | [Source](https://docs.polygon.technology/pos/reference/rpc-endpoints?h=amoy) |
| [Polygon Amoy](https://timtamz-network.vercel.app/80002/) | `80002` | Layer 1 | POL | `https://polygon-amoy.drpc.org` | [Explorer](https://amoy.polygonscan.com) | [Source](https://docs.polygon.technology/pos/reference/rpc-endpoints?h=amoy) |
| [BNB Smart Chain](https://timtamz-network.vercel.app/56/) | `56` | Layer 1 | BNB | `https://bsc-dataseed.bnbchain.org` | [Explorer](https://bscscan.com) | [Source](https://docs.bnbchain.org/bnb-smart-chain/developers/wallet-configuration/) |
| [BNB Chain Testnet](https://timtamz-network.vercel.app/97/) | `97` | Layer 1 | tBNB | `https://data-seed-prebsc-1-s1.bnbchain.org:8545` | [Explorer](https://testnet.bscscan.com) | [Source](https://docs.bnbchain.org/bnb-smart-chain/developers/wallet-configuration/) |
| [Avalanche C-Chain](https://timtamz-network.vercel.app/43114/) | `43114` | Layer 1 | AVAX | `https://api.avax.network/ext/bc/C/rpc` | [Explorer](https://explorer.avax.network/c-chain) | [Source](https://build.avax.network/docs/primary-network) |
| [Avalanche Fuji](https://timtamz-network.vercel.app/43113/) | `43113` | Layer 1 | AVAX | `https://api.avax-test.network/ext/bc/C/rpc` | [Explorer](https://explorer-test.avax.network/c-chain) | [Source](https://build.avax.network/docs/primary-network) |
| [Linea](https://timtamz-network.vercel.app/59144/) | `59144` | Layer 2 | ETH | `https://rpc.linea.build` | [Explorer](https://lineascan.build) | [Source](https://docs.linea.build/network/build/connect) |
| [Linea Sepolia](https://timtamz-network.vercel.app/59141/) | `59141` | Layer 2 | ETH | `https://rpc.sepolia.linea.build` | [Explorer](https://sepolia.lineascan.build) | [Source](https://docs.linea.build/network/build/connect) |
| [GIWA Sepolia](https://timtamz-network.vercel.app/91342/) | `91342` | Layer 2 | ETH | `https://sepolia-rpc.giwa.io` | [Explorer](https://sepolia-explorer.giwa.io) | [Source](https://docs.giwa.io/giwa-chain/en/get-started/connect-to-giwa) |


Configuration documentation reviewed 2027-01-01. Ethereum PublicNode and Polygon dRPC are provider-published endpoints, not chain-operated services. Polygon PoS is an independent validator sidechain, grouped with Layer 1-style networks for the directory filter. Check each network's trust assumptions and source before using it elsewhere.

**Practice on testnet only.** Mainnet uses real assets; there is no mainnet faucet. The guide does not request a connection, signature, approval or transfer.

**Check RPC** sends only `eth_chainId` directly from the browser to the selected public preset. The RPC provider can see your IP. A match indicates the returned ID, not a chain health guarantee. HTTP errors, browser CORS restrictions, rate limits and timeouts are shown as unavailable. Results are cached for one minute.

## RPC review snapshot

On 2027-01-01, 17 read-only `eth_chainId` requests were attempted from the development environment. Nine returned the expected chain ID; eight received HTTP 403. These are individual endpoint observations, not network outage claims or browser guarantees. No wallet was connected.

| Network | Chain ID | Result |
| --- | --- | --- |
| Ethereum Mainnet | 1 | Matched 0x1 |
| Ethereum Sepolia | 11155111 | Matched 0xaa36a7 |
| Base Mainnet | 8453 | Unavailable (HTTP 403) |
| Base Sepolia | 84532 | Unavailable (HTTP 403) |
| Arbitrum One | 42161 | Unavailable (HTTP 403) |
| Arbitrum Sepolia | 421614 | Unavailable (HTTP 403) |
| OP Mainnet | 10 | Matched 0xa |
| OP Sepolia | 11155420 | Matched 0xaa37dc |
| Polygon PoS | 137 | Unavailable (HTTP 403) |
| Polygon Amoy | 80002 | Unavailable (HTTP 403) |
| BNB Smart Chain | 56 | Matched 0x38 |
| BNB Chain Testnet | 97 | Matched 0x61 |
| Avalanche C-Chain | 43114 | Matched 0xa86a |
| Avalanche Fuji | 43113 | Matched 0xa869 |
| Linea | 59144 | Unavailable (HTTP 403) |
| Linea Sepolia | 59141 | Matched 0xe705 |
| GIWA Sepolia | 91342 | Unavailable (HTTP 403) |

## Faucet directory

Published provider information reviewed 2027-01-01. No claims were attempted and availability is not guaranteed. All listed faucets are free with conditions; never pay upfront or reveal your recovery phrase.

| Testnet | Provider | Label | Amount / cooldown | Login and wallet | Mainnet balance | CAPTCHA and other conditions |
| --- | --- | --- | --- | --- | --- | --- |
| Ethereum Sepolia | [Alchemy](https://www.alchemy.com/faucets/ethereum-sepolia) ([rules](https://www.alchemy.com/docs/faucets)) | Free with conditions | 0.1 test ETH / 24 hours per address per network | No account; Address input; connection not required | 0.001 ETH on Ethereum mainnet (same address) | Required; Existing Ethereum mainnet transaction history and low testnet balance required. |
| Base Sepolia | [Alchemy](https://www.alchemy.com/faucets/base-sepolia) ([rules](https://www.alchemy.com/docs/faucets)) | Free with conditions | 0.1 test ETH / 24 hours per address per network | No account; Address input; connection not required | 0.001 ETH on Ethereum mainnet (same address) | Required; Existing Ethereum mainnet transaction history and low testnet balance required. |
| Arbitrum Sepolia | [Alchemy](https://www.alchemy.com/faucets/arbitrum-sepolia) ([rules](https://www.alchemy.com/docs/faucets)) | Free with conditions | 0.1 test ETH / 24 hours per address per network | No account; Address input; connection not required | 0.001 ETH on Ethereum mainnet (same address) | Required; Existing Ethereum mainnet transaction history and low testnet balance required. |
| OP Sepolia | [Alchemy](https://www.alchemy.com/faucets/optimism-sepolia) ([rules](https://www.alchemy.com/docs/faucets)) | Free with conditions | 0.1 test ETH / 24 hours per address per network | No account; Address input; connection not required | 0.001 ETH on Ethereum mainnet (same address) | Required; Existing Ethereum mainnet transaction history and low testnet balance required. |
| Polygon Amoy | [Alchemy](https://www.alchemy.com/faucets/polygon-amoy) ([rules](https://www.alchemy.com/docs/faucets)) | Free with conditions | 0.1 test POL / 24 hours per address per network | No account; Address input; connection not required | 0.001 ETH on Ethereum mainnet (same address) | Required; Existing Ethereum mainnet transaction history and low testnet balance required. |
| BNB Chain Testnet | [BNB Chain official faucet](https://www.bnbchain.org/en/testnet-faucet) ([rules](https://www.bnbchain.org/en/testnet-faucet)) | Free with conditions | 0.3 tBNB / 24 hours; one request across tokens | Not stated; Address input; no connection shown | 0.002 BNB on BSC mainnet | Not stated; provider anti-abuse checks may apply; Do not pay a third party or make repeated claims. |
| Avalanche Fuji | [Core testnet faucet](https://core.app/tools/testnet-faucet) ([rules](https://support.core.app/en/articles/6639882-core-web-how-do-i-use-the-testnet-faucet)) | Free with conditions | Not published in reviewed help page / 24 hours | Not stated; Connect wallet control shown; help also describes entering receiving address | Mainnet balance or Guild coupon; exact threshold not published | Not stated; Developer use only; choose Fuji C-Chain and correct token. Coupon rules can change. |
| Linea Sepolia | [ETH Faucet (BringID)](https://ethfaucet.com/networks/linea/linea-sepolia) ([rules](https://docs.linea.build/network/build/get-testnet-eth)) | Free with conditions | Up to 0.1 test ETH / 24 hours | Not stated; Address/ENS input; later connection requirements not verified | Not published on reviewed page | Not stated; BringID identity/score verification applies; Independent provider listed by Linea docs. Review verification requirements before proceeding. |
| GIWA Sepolia | [Nodit](https://faucet.lambda256.io/giwa-sepolia) ([rules](https://docs.giwa.io/get-started/faucets)) | Free with conditions | 0.01 test ETH / 24 hours per address | No account; Enter receiving address; configure network in wallet | Not stated | Security check required; type not stated; Follow Nodit on X as listed by provider; no action is performed here. |
| GIWA Sepolia | [Alchemy](https://www.alchemy.com/faucets/giwa-sepolia) ([rules](https://www.alchemy.com/docs/faucets)) | Free with conditions | 0.1 test ETH / 24 hours per address per network | No account; Address input; connection not required | 0.001 ETH on Ethereum mainnet (same address) | Required; Existing Ethereum mainnet transaction history and low testnet balance required. |

GIWA designated faucet page could not be reviewed directly, so only reviewed alternatives are listed. Unknown conditions are not inferred. Provider requirements can change.

![Network directory desktop](docs/directory-desktop.png)

![Network directory mobile](docs/directory-mobile.png)

## My Notebook and privacy

> Never enter a seed phrase, private key, password or other secret anywhere in the journal. Keep notes suitable for a plain-text backup and use only public transaction references.

| Where | What it contains |
| --- | --- |
| Browser storage | The `tim-guide` key in `localStorage` (schema v2; v1 Base-only positional bookmarks migrate to chain IDs 8453 and 84532) holds the learning level, latest scores, goals, notes, bookmarks, safety checklist, passport progress and optional evidence. Clearing site data removes this copy. There is no automatic device sync. |
| `notebook.json` | A backup of that local state, including notes and public references. Keep it private. Import validates the file and replaces the current state, so export your current notebook first. |
| `progress.svg` | A share card with aggregate chapter and passport totals. It omits notes, goals and transaction references. |

For optional evidence, save a public transaction hash with `0x` followed by 64 hexadecimal characters, or its `https://sepolia.basescan.org/tx/…` URL. The guide checks the format only. It does not look up the transaction or prove ownership.

## Page guide

The static export contains **36 pages** excluding the error page. The seven labs share one route and use the `lab` query parameter.

| Route | What opens |
| --- | --- |
| `/` | Home, starting level, recommendations, daily tip and progress |
| `/learn/` | Chapter index and mastery count |
| `/chapter-1/` through `/chapter-10/` | Ten individual lessons and knowledge checks |
| `/networks/` | Searchable network directory and comparison |
| `/<chain-id>/` | 17 network records with source, configuration, safety information and optional RPC checks |
| `/play/` | Testnet Playground |
| `/passport/` | Base Sepolia study checklist, notes and knowledge check |
| `/faucets/` | All nine testnets, reviewed provider rules and explicit unknown fields |
| `/safety/` | Wallet checklist, mint review and suspected compromise guidance |
| `/glossary/` | Alphabetical definitions and related terms |
| `/notebook/` | Quiz results, bookmarks, goals, notes, backups and share card |

## Run locally

Use **Node.js 22 or 24** with npm and **Python 3.11+** for browser tests and static preview. Run commands from the repository root.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000/). Stop the development server before reusing port 3000 for the static preview.

### Build and preview

For a release build, set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin without a trailing slash, such as `https://timtamz-network.vercel.app`. The sitemap, robots file and social image use that origin. If unset, the build falls back to `VERCEL_URL` and then `http://localhost:3000`.

```sh
npm run build
python -m http.server 3000 --bind 127.0.0.1 --directory out
```

On Windows, the equivalent preview command is `py -m http.server 3000 --bind 127.0.0.1 --directory out`. Serve `out/` at the site root so absolute links and assets resolve correctly.

### Stack and scripts

[package.json](./package.json) declares Next.js 15, React and React DOM 19, TypeScript 5, React and Node type definitions, Tailwind CSS 3, PostCSS 8, Autoprefixer 10, Prettier 3 and the Nunito and Caveat Fontsource packages. Python Playwright is installed separately.

| Script | Runs | Purpose |
| --- | --- | --- |
| `npm run dev` | `next dev` | Start the development server |
| `npm run build` | `node scripts/seo.mjs && next build` | Generate search metadata and export static pages to `out/` |
| `npm test` | `python tests/tests.py` | Run the Chromium suite against an existing build |

### Browser tests

Build first. Install Playwright and Chromium in the Python environment used by `npm test`.

```sh
python -m pip install playwright
python -m playwright install chromium
npm test
```

The suite serves `out/` on a temporary local port. It checks the route count, internal links, mobile layout, title, icons, search, comparisons, clipboard, bookmarks, quiz feedback, persistence, backup validation, labs and passport. Set `CHROME` to an executable path to use a local Chromium installation.

RPC tests cover Base Sepolia mismatch and cache, Arbitrum One match, and Amoy endpoint failure. Directory tests cover 17 records, pair grouping, filters, and v1 Base bookmark migration to stable chain IDs. Tests make no live wallet requests or faucet claims. [GitHub Actions](./.github/workflows/test.yml) builds and tests on pushes and pull requests using Node 22 and Python 3.12.

## Repository guide

| Path | Responsibility |
| --- | --- |
| `src/pages/[[...slug]].tsx` | Static paths, navigation, search, quizzes, passport, notebook and import validation |
| [src/pages/_app.tsx](./src/pages/_app.tsx) | Global styles and local fonts |
| [src/pages/_document.tsx](./src/pages/_document.tsx) | Global document structure and language |
| [src/data/lessons.ts](./src/data/lessons.ts) | Chapter content, glossary entries and primary reading links |
| [src/components/labs.tsx](./src/components/labs.tsx) | Fictional exercises, interactive state and gas arithmetic |
| [src/data/networks.json](./src/data/networks.json) | 17 chain-ID keyed network records, official sources, trust notes and documented faucet rules |
| [src/components/network.tsx](./src/components/network.tsx) | Paired directory, detail pages, faucet lists and read-only RPC requests |
| [src/styles/paper.css](./src/styles/paper.css) | Notebook layout, responsive styles, animation and reduced motion |
| [scripts/seo.mjs](./scripts/seo.mjs) | Sitemap and robots generation |
| [next.config.js](./next.config.js) | Static export, trailing slashes and site origin |
| [tests/tests.py](./tests/tests.py) | Playwright browser checks and optional preview capture |
| [assets/](./assets/) | Animated notebook artwork for this README |
| [docs/](./docs/) | Desktop and mobile screenshots |
| [public/](./public/) | Site artwork, icons, social cover and font licenses |

## Maintenance

- **Add a route.** Register its title and rendering logic in `src/pages/[[...slug]].tsx`. Add navigation where appropriate, update `scripts/seo.mjs` and adjust the route-count assertion in `tests/tests.py`. Check direct navigation and search after rebuilding.
- **Add or reorder a chapter.** Follow the tuple layout in `src/data/lessons.ts` and check the lab index, source and glossary link. Grading alternates between the first and second answer by chapter position. Review the score array, import validation, progress totals, recommendations, next-page links and sitemap count. Plan how existing backups will map to the new order.
- **Change a network record.** Verify ID, currency, RPC and explorer against the network-specific official documentation. Update `src/data/networks.json`, tests and the table above; keep the Base Sepolia passport scoped to Base. Refresh the editorial timestamp only after checking the source.
- **Update faucet eligibility.** Compare the network documentation with the specific faucet provider page. Date the review and flag stale or uncertain details. Published rules alone do not confirm that claims are available.

## More from Timtamz

[Network Guide](https://timtamz-network.vercel.app) · [GitHub profile](https://github.com/timtaamz) · [Timtamz DevTools](https://timtaamz-devtools.vercel.app/) · [Timtamz Mint Notes](https://timtamz-mint.vercel.app/) · [Timtamz website](https://timtamz.vercel.app/)

## License and credits

The code is available under the [MIT License](./LICENSE). Timtamz artwork belongs to its owner. Network badges use generic text initials. Nunito and Caveat are distributed through Fontsource under their respective [Nunito](./public/Nunito-LICENSE.txt) and [Caveat](./public/Caveat-LICENSE.txt) licenses.
