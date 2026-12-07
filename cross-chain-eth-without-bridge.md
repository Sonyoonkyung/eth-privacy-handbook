# Cross-Chain ETH Mixer Without a Bridge: What That Actually Means

Moving ETH from one chain to another usually means a bridge: lock the asset on one side, mint a receipt on the other. A cross-chain mixer can skip that step. [ETHMixer](https://ethmixer.app/) pays native ETH out of pool inventory on Ethereum, Base, OP Mainnet, or Arbitrum, so nothing gets wrapped on the way. Here is what that difference actually changes, and what it does not.

## What a bridge leaves behind

A bridge moves value by locking or burning it on the source chain and minting or unlocking a representation on the destination chain. The transfer is recorded twice: a deposit on one ledger, a mint on another, with a message in between.

For an L2 such as Base, OP Mainnet, or Arbitrum, the canonical bridge locks ETH on Ethereum and mints the same amount on the L2. The minted coin is native to the L2, but the bridge contract still holds the backing and still records the transfer. That record is the receipt, and it is the thing people mean when they say a bridged transfer can be followed.

"Without a bridge" is therefore not one method. It is a claim about which hop disappears. A centralized exchange removes the bridge from your view and replaces it with its own ledger, which is a different record with different owners. A swap aggregator may hide a bridge inside its route. A payout from a pool's own inventory avoids both the bridge mint and the exchange ledger: the destination transfer pays native ETH the service already holds, and no public record ties it to your deposit.

## Three routes across chains

| Route | What happens | What you trust | What stays on-chain |
|---|---|---|---|
| Canonical or third-party bridge | Lock or burn on one chain, mint or unlock on the other | The bridge contract, its validators, and its collateral | Deposit and mint, linked by the bridge |
| Exchange or cross-chain swap | Deposit, trade internally, withdraw on another chain | The exchange's records and its identity checks | A deposit and a withdrawal that only the exchange can connect |
| Custodial cross-chain mixer | One deposit, payout from the service's own inventory | The operator, for the length of the order | Deposit and payout, with no mint between them |

![Diagram comparing a bridge, which locks ETH on one chain and mints a receipt on another, with a pool payout that sends two transfers with no bridge contract or mint between them.](assets/bridge-vs-payout.svg)

The first two routes are what most "move ETH without a bridge" guides actually describe, and often that only means "without opening the official bridge UI": the swap route is frequently a bridge with better marketing, while the exchange severs the on-chain link by putting its own ledger and identity checks in the middle. The [2025 SoK survey of mixing techniques](https://arxiv.org/html/2504.20296v1) is blunt about what that costs: anonymity in the centralized cross-chain model is limited by record-keeping and vulnerable to regulatory requests.

The third route is the one this article is about. The service takes your ETH on one chain and pays you from its own inventory on the destination chain. No wrapped token is minted, no bridge unlocks collateral, and no third contract sits between the deposit and the payout. You are trusting an operator instead of a bridge, which is a real trade, not a free upgrade.

## Wrapped ETH vs native ETH

Wrapped ETH confuses this picture, so keep the two artifacts apart.

WETH is an ERC-20 contract on the same chain. You deposit ETH, the contract mints the same amount of WETH, and you can unwrap it 1:1 at any time. According to [ethereum.org's WETH page](https://ethereum.org/wrapped-eth/), roughly 3% of the circulating ETH supply sits locked in that contract, because DeFi applications expect the ERC-20 interface that native ETH predates. WETH is a convenience wrapper, not a cross-chain asset.

A bridge receipt is different. It is a claim on the destination chain, backed by funds locked somewhere else or by a mint the bridge controls. Even when the destination coin is called ETH, as on an L2, a bridge still created it against locked collateral and still wrote the transfer down.

A cross-chain payout from a pool inventory is neither. It is a transfer of ETH the service already holds on the destination network. There is no wrap step and no bridge mint, so there is no bridge receipt to follow. The chain still records your payout address, the amount, and the time. It does not record a bridge contract in the middle.

## How research maps cross-chain mixing

The SoK survey, a 2025 preprint for the DLT2025 workshop, sorts mixing into centralized, decentralized, and cross-chain approaches. Its cross-chain category covers centralized exchanges that aggregate deposits and settle trades across chains: the paper treats them as de facto mixing services, because aggregation and cross-chain conversion can sever the transaction path. It also lists the limits of that model: internal records, regulatory reach, and taint analysis when volumes are low or fees are fixed. Dedicated mixers, the authors note, often provide stronger privacy.

That is the honest frame for any cross-chain service, including this one. Cross-chain settlement changes what the public chain shows. It does not make the operator disappear, and it does not make the operator's records public.

Industry reporting adds the adversarial context. Cointelegraph's account of mixer-and-bridge laundering describes how stolen funds are moved through mixers, bridges, and DEX trading in sequence, including the Lazarus Group's use of THORChain after the Bybit hack. The lesson for a legitimate user is not a technique. It is that cross-chain hops attract analysis, because that is where large flows cluster.

## Where ETHMixer fits

ETHMixer is one operator running this custodial model across four networks: Ethereum, Base, OP Mainnet, and Arbitrum. An order stays on one chain or pays out on another with no bridge in between, and the permitted size runs from 0.01 to 100 ETH.

- **No wrapped token, no bridge mint.** A cross-chain payout comes out of the service's own inventory on the destination network. There is no WETH receipt and no bridge contract between the two ends.
- **One quote, gas included.** The all-in deduction cannot go above 1.99%, and payout gas is part of it, not a later addition. Orders that qualify pay 1.00%, including cross-chain orders the pool can take on; a larger amount never lifts the rate.
- **A signed deposit address.** Each order gets an address meant for one use, issued together with an Ed25519 signature that [the browser verifier](https://ethmixer.app/verify) checks before any funds move. The signature pins the issuer; it says nothing about whether that issuer will still be solvent next month.
- **A fixed payout.** The destination is locked in at order creation; after your deposit there is no path to change it.
- **No account, no KYC, no wallet connection.** An order starts without a registration: pick the two networks and a delay, accept the single quote, send to the address, then watch the status page until the payout lands.

The exchange is explicit: for the length of the order, the operator controls the value, and what you get in return is an arbitrary size, a cross-chain payout with no bridge artifact, and mechanics you can check before sending. One more difference belongs in the comparison: in the United States, a custodial mixer is treated as money transmission, a point [Chainalysis's explainer](https://www.chainalysis.com/blog/crypto-mixers/) makes when it cites FinCEN. A bridge contract answers to different rules than an operator does, and that is a fact about the category, not a promise about any single service.

## What cross-chain does not fix

- **Correlation.** A deposit of 5 ETH on Arbitrum and a payout of 5 ETH on Base a few hours later is a pattern, even with no bridge in between. Amount, timing, and address hygiene still matter.
- **Exchange scoring.** A centralized exchange scores incoming funds on its own. A payout from a mixer can be flagged regardless of the route it took.
- **Capacity.** The 1.00% rate for cross-chain orders depends on the pool absorbing the order. The live quote is the authority, not a table in an article.
- **Operator risk.** Custody passes to the pool for the length of the order. A custodial pool can fail or exit with the funds; a non-custodial design can be exploited or abandoned. The failure modes differ, and neither is zero.
- **Irreversible sends.** A transfer to the wrong chain, or to a mistyped address, cannot be recalled. The attestation vouches for the service's address, not for your typing.

## FAQ

**Is a cross-chain mixer the same as a bridge?**

No. A bridge locks or burns an asset and mints or unlocks a representation on the destination chain, leaving a bridge receipt. A custodial cross-chain mixer pays from its own inventory, so there is neither a wrapped token nor a bridge record.

**Can I move ETH to Base without a bridge?**

Yes. You can use a centralized exchange, a cross-chain swap, or a service that pays out on Base. The exchange and the swap replace the bridge with their own trust model: a swap often routes through one anyway, and an exchange keeps a ledger that ties both ends to an account. The pool payout is the route that leaves neither a bridge artifact nor an account.

**Does ETHMixer use wrapped ETH?**

No. It accepts and pays native ETH. WETH is a same-chain ERC-20 wrapper, and a cross-chain ETHMixer payout neither wraps your ETH nor produces a bridge mint.

**Does a cross-chain mixer require KYC?**

ETHMixer does not: no account, email, KYC, or wallet connection. Other services set their own rules, and a delisted or "no-KYC" label on a directory page is not a guarantee of anything.

## The decision rule

Pick the route by what you are willing to trust and what you need to disappear. A bridge trusts code and collateral; an exchange trusts a company and its records; a custodial pool trusts an operator and shows you a quote, a signed address, and a status page. If the bridge receipt is the part you want gone, the exchange and the pool both remove it; the pool is the one that does so without an account. The [fee page](https://ethmixer.app/fees) shows the deduction and the accepted range before you commit.

More in this repository: [how a mix reshapes the trail](README.md) and [Tornado Cash alternatives in 2026](tornado-cash-alternatives-2026.md).
