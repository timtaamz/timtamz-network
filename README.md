<img src="./assets/notebook.svg" width="100%" alt="Timtamz — Trying things. Breaking things. Learning things." />

# Timtamz Network Guide

Why do Base Mainnet and Base Sepolia both say **ETH**? If you find a transaction on one network, will the same explorer show it on the other?

Timtamz Network Guide is a local-first learning journal in English for people exploring blockchain networks and testnets for the first time. Read a short chapter, try a fictional example, then write down what you learned. You can finish every exercise without connecting a wallet or spending funds.

[Open the guide](https://timtamz-network.vercel.app) · [Try a lesson](#try-a-lesson) · [Screenshots](#screenshots) · [Page guide](#page-guide) · [Run locally](#run-locally) · [Maintenance](#maintenance)

## Try a lesson

Start with a question you can check for yourself. **Which network would you use to look up a Base Sepolia transaction?**

1. Open [Learn](https://timtamz-network.vercel.app/learn/) and choose [Understanding Networks](https://timtamz-network.vercel.app/chapter-4/). Read the diagram and the common mistake before answering the knowledge check.
2. Open [Networks](https://timtamz-network.vercel.app/networks/) and select **Compare**. Both records use ETH. Look at the different chain IDs and explorer domains.
3. Inspect the [practice receipt](https://timtamz-network.vercel.app/play/?lab=2). Find the status and fee. What can you still be charged when a call reverts?
4. Return to [My Notebook](https://timtamz-network.vercel.app/notebook/). Write down which explorer you would use and why. Set a study goal or bookmark the network for another session.

**How scoring works.** Each chapter has one two-choice question with an explanation. Your latest answer counts. A correct answer earns one mastered chapter. A later incorrect answer puts it back in retry status. You can answer again after reviewing the explanation.

The [Base Sepolia Passport](https://timtamz-network.vercel.app/passport/) combines six self-reported practice steps with a chain ID question. The badge records study progress. It verifies neither onchain activity nor airdrop eligibility.

## Screenshots

<table>
  <tr><th width="76%">Desktop</th><th width="24%">Mobile</th></tr>
  <tr>
    <td valign="top"><img src="./docs/desktop.png" width="100%" alt="Desktop guide with notebook tabs, recommended lessons and Base network cards" /></td>
    <td valign="top"><img src="./docs/mobile.png" width="100%" alt="Mobile guide with a compact menu and vertically stacked notebook sections" /></td>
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

Use **Cards** for configuration details, **Table** for a compact list and **Compare** to see both records together. Search by name, ecosystem or chain ID. You can copy individual fields and bookmark a network.

| Record | Chain ID | Currency | RPC endpoint | Explorer |
| --- | --- | --- | --- | --- |
| [Base Mainnet](https://timtamz-network.vercel.app/8453/) | `8453` | ETH | `https://mainnet.base.org` | [BaseScan](https://basescan.org/) |
| [Base Sepolia](https://timtamz-network.vercel.app/84532/) | `84532` | Test ETH | `https://sepolia.base.org` | [Sepolia BaseScan](https://sepolia.basescan.org/) |

**Practice on testnet only.** Mainnet is included for comparison. Before connecting a wallet in another app, independently verify the chain ID, RPC URL and explorer against [Base’s official configuration](https://docs.base.org/get-started/connect-to-base). The guide itself never requests a connection, signature, approval or transfer.

**Check RPC** is optional. Your browser sends `eth_chainId` to the selected preset endpoint and compares the reply with the expected ID. The provider can see your IP address. Results are cached in memory for one minute on that page. A mismatch warrants investigation. A timeout, browser restriction or endpoint error alone cannot establish a network outage.

## My Notebook and privacy

> Never enter a seed phrase, private key, password or other secret anywhere in the journal. Keep notes suitable for a plain-text backup and use only public transaction references.

| Where | What it contains |
| --- | --- |
| Browser storage | The `tim-guide` key in `localStorage` holds the learning level, latest scores, goals, notes, bookmarks, safety checklist, passport progress and optional evidence. Clearing site data removes this copy. There is no automatic device sync. |
| `notebook.json` | A backup of that local state, including notes and public references. Keep it private. Import validates the file and replaces the current state, so export your current notebook first. |
| `progress.svg` | A share card with aggregate chapter and passport totals. It omits notes, goals and transaction references. |

For optional evidence, save a public transaction hash with `0x` followed by 64 hexadecimal characters, or its `https://sepolia.basescan.org/tx/…` URL. The guide checks the format only. It does not look up the transaction or prove ownership.

## Page guide

The static export contains **21 pages** excluding the error page. The seven labs share one route and use the `lab` query parameter.

| Route | What opens |
| --- | --- |
| `/` | Home, starting level, recommendations, daily tip and progress |
| `/learn/` | Chapter index and mastery count |
| `/chapter-1/` through `/chapter-10/` | Ten individual lessons and knowledge checks |
| `/networks/` | Searchable network directory and comparison |
| `/8453/` and `/84532/` | Base Mainnet and Base Sepolia records with optional endpoint checks |
| `/play/` | Testnet Playground |
| `/passport/` | Base Sepolia study checklist, notes and knowledge check |
| `/faucets/` | Alchemy faucet information, eligibility notes and sources |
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
| `npm run build` | `node seo.mjs && next build` | Generate search metadata and export static pages to `out/` |
| `npm test` | `python tests.py` | Run the Chromium suite against an existing build |

### Browser tests

Build first. Install Playwright and Chromium in the Python environment used by `npm test`.

```sh
python -m pip install playwright
python -m playwright install chromium
npm test
```

The suite serves `out/` on a temporary local port. It checks the route count, internal links, mobile layout, title, icons, search, comparisons, clipboard, bookmarks, quiz feedback, persistence, backup validation, labs and passport. Set `CHROME` to an executable path to use a local Chromium installation.

The RPC test intercepts the Base Sepolia request, returns a deliberately mismatched ID and checks that a repeat click uses the cache. Tests make no live wallet requests or faucet claims. [GitHub Actions](./.github/workflows/test.yml) builds and tests on pushes and pull requests using Node 22 and Python 3.12.

## Repository guide

| Path | Responsibility |
| --- | --- |
| `pages/[[...slug]].tsx` | Static paths, navigation, search, quizzes, passport, notebook and import validation |
| [lessons.ts](./lessons.ts) | Chapter content, glossary entries and primary reading links |
| [labs.tsx](./labs.tsx) | Fictional exercises, interactive state and gas arithmetic |
| [network.tsx](./network.tsx) | Base records, configuration checks, directory views and read-only RPC requests |
| [paper.css](./paper.css) | Notebook layout, responsive styles, animation and reduced motion |
| [seo.mjs](./seo.mjs) | Sitemap and robots generation |
| [next.config.js](./next.config.js) | Static export, trailing slashes and site origin |
| [tests.py](./tests.py) | Playwright browser checks and optional preview capture |
| [assets/](./assets/) | Animated notebook artwork for this README |
| [docs/](./docs/) | Desktop and mobile screenshots |
| [public/](./public/) | Site artwork, icons, social cover and font licenses |

## Maintenance

- **Add a route.** Register its title and rendering logic in the catch-all page. Add navigation where appropriate, update `seo.mjs` and adjust the route-count assertion in `tests.py`. Check direct navigation and search after rebuilding.
- **Add or reorder a chapter.** Follow the tuple layout in `lessons.ts` and check the lab index, source and glossary link. Grading alternates between the first and second answer by chapter position. Review the score array, import validation, progress totals, recommendations, next-page links and sitemap count. Plan how existing backups will map to the new order.
- **Change a network record.** Verify ID, currency, RPC and explorer against [Base documentation](https://docs.base.org/get-started/connect-to-base). Review pinned checks, passport text, tests and the table above. Refresh the editorial timestamp only after checking the source.
- **Update faucet eligibility.** Compare [Base Get Funds](https://docs.base.org/get-started/get-funds) with the [Alchemy Base Sepolia faucet](https://www.alchemy.com/faucets/base-sepolia). Date the review and flag stale or uncertain details. Published rules alone do not confirm that claims are available.

## More from Timtamz

[Network Guide](https://timtamz-network.vercel.app) · [GitHub profile](https://github.com/timtaamz) · [Timtamz DevTools](https://timtaamz-devtools.vercel.app/) · [Timtamz Mint Notes](https://timtamz-mint.vercel.app/) · [Timtamz website](https://timtamz.vercel.app/)

## License and credits

The code is available under the [MIT License](./LICENSE). Timtamz artwork belongs to its owner. The [Base wordmark](https://www.base.org/base-logo.svg) belongs to Base. Nunito and Caveat are distributed through Fontsource under their respective [Nunito](./public/Nunito-LICENSE.txt) and [Caveat](./public/Caveat-LICENSE.txt) licenses.
