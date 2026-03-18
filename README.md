# honeypot-detector

Detect honeypot tokens and DeFi exploits across EVM chains. Real-time danger scoring, AI-generated explanations, exploit alerts, governance monitoring, and bridge risk feeds — all in a zero-dependency ESM package.

Powered by the [Honeypot Detector API](https://honeypot-detector.soft-but-savage31.workers.dev).

---

## Installation

```bash
npm install honeypot-detector
```

---

## Quick Start

```js
import { score, explain, feed, exploits, governance, bridgeRisk, scan } from 'honeypot-detector';
// or
import HoneypotDetector from 'honeypot-detector';
```

---

## Free Endpoints

These endpoints require no API key or wallet.

### `score(address, chain?)`

Returns a composite danger score and breakdown for a token contract.

```js
import { score } from 'honeypot-detector';

const result = await score('0xdAC17F958D2ee523a2206206994597C13D831ec7', 'ethereum');
console.log(result);
// {
//   address: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
//   chain: 'ethereum',
//   dangerScore: 12,
//   verdict: 'LOW RISK',
//   signals: ['Ownership not renounced', 'LP UNLOCKED — rug pull possible anytime'],
//   breakdown: { ... },
//   checkedAt: 1773809044
// }
```

### `explain(address, chain?)`

Returns an AI-generated plain-English explanation of the risk factors for a token.

```js
import { explain } from 'honeypot-detector';

const result = await explain('0xdAC17F958D2ee523a2206206994597C13D831ec7', 'ethereum');
console.log(result.explanation);
```

### `feed(options?)`

Returns the live danger feed — recently flagged tokens and suspicious activity.

```js
import { feed } from 'honeypot-detector';

const result = await feed();
console.log(result.tokens); // array of flagged token events

// Optional filters
const filtered = await feed({ chain: 'bsc', limit: 10 });
```

### `exploits(limit?)`

Returns recent DeFi exploit alerts (default: 20).

```js
import { exploits } from 'honeypot-detector';

const result = await exploits(10);
console.log(result.alerts); // array of exploit alerts
```

### `governance(limit?)`

Returns recent governance alerts such as suspicious proposals or admin key changes (default: 20).

```js
import { governance } from 'honeypot-detector';

const result = await governance(10);
console.log(result.alerts);
```

### `bridgeRisk(limit?)`

Returns recent cross-chain bridge risk alerts (default: 20).

```js
import { bridgeRisk } from 'honeypot-detector';

const result = await bridgeRisk(10);
console.log(result.alerts);
```

---

## Paid Endpoint

### `scan(address, chain?)` — requires wallet + payment

The `/detect` endpoint performs a deep, simulation-based honeypot analysis. It is a metered endpoint that requires a funded EVM wallet address for billing.

**Set your wallet address via the `HONEYPOT_WALLET` environment variable:**

```bash
export HONEYPOT_WALLET=0xYourWalletAddress
```

```js
import { scan } from 'honeypot-detector';

const result = await scan('0xSomeNewToken', 'ethereum');
console.log(result);
```

The wallet address is sent as the `X-Wallet` HTTP header. If `HONEYPOT_WALLET` is not set, the header is omitted and the API will likely return an authentication error.

---

## Class API

All functions are also available as methods on the default `HoneypotDetector` class:

```js
import HoneypotDetector from 'honeypot-detector';

const detector = new HoneypotDetector();

const scoreResult    = await detector.score('0xdAC17F958D2ee523a2206206994597C13D831ec7');
const explainResult  = await detector.explain('0xdAC17F958D2ee523a2206206994597C13D831ec7');
const feedResult     = await detector.feed({ limit: 5 });
const exploitResult  = await detector.exploits(5);
const govResult      = await detector.governance(5);
const bridgeResult   = await detector.bridgeRisk(5);
const scanResult     = await detector.scan('0xSomeNewToken', 'bsc'); // needs HONEYPOT_WALLET
```

---

## Error Handling

Every function returns `{ error: '<message>' }` on failure rather than throwing. Always check for the `error` key:

```js
const result = await score('0xinvalidaddress');
if (result.error) {
  console.error('API error:', result.error);
} else {
  console.log('Danger score:', result.dangerScore);
}
```

---

## Supported Chains

Common chain identifiers accepted by the API:

| Chain     | Identifier  |
|-----------|-------------|
| Ethereum  | `ethereum`  |
| BNB Chain | `bsc`       |
| Polygon   | `polygon`   |
| Arbitrum  | `arbitrum`  |
| Optimism  | `optimism`  |
| Base      | `base`      |
| Avalanche | `avalanche` |

---

## Full API Documentation

[https://honeypot-detector.soft-but-savage31.workers.dev](https://honeypot-detector.soft-but-savage31.workers.dev)

---

## License

MIT — Mila Petrovich
