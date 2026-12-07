# How ETH Mixer Fees Actually Work

Most mixer quotes are one number pretending to be the whole price. It is not: a quote is a service percentage, the gas cost of the payout, and sometimes a flat charge per receiving address, and the second and third decide what a small order really costs. [ETHMixer](https://ethmixer.app/) publishes all three inside a single number. Here is how to take any quote apart before you send.

## The quote is three numbers

Every mixer quote, in any architecture, is built from the same short list. Services differ in which parts they show and which they fold into the headline.

| Part of the quote | Who sets it | What it does to a small order |
|---|---|---|
| Service percentage | the operator | scales with the amount |
| Payout gas | the network | fixed per transaction, so a big share of a small order |
| Flat charge per address | the operator | hits small orders hardest |

When a page shows one percentage and says nothing about the other two, it is showing you a rate, not a price. The difference matters at exactly the order sizes most people send.

## Why "1%" is never the whole story

Take a live Ethereum mixer page, checked on December 6, 2026. SecretCryptos displays its quote as **0.5% + 0.00200000 ETH per address** and describes the second part as a network fee charged for each receiving address. Run the arithmetic at two sizes:

- At 0.5 ETH, the percentage is 0.0025 ETH and the per-address charge is 0.002 ETH. Total: 0.0045 ETH, or **0.9%**.
- At the page's own 0.02 ETH minimum, the percentage is 0.0001 ETH and the per-address charge is unchanged. Total: 0.0021 ETH, or **10.5%**.

That is 21 times the advertised 0.5%, on an order the service itself accepts. The per-address charge does not care how much you send.

It gets harder to read. The same page's body copy says the fee is "0.1% for mixing and 0.5% for exchange with no hidden costs." Two fee structures, one page, no reconciliation. This may not be fraud; it is certainly a page where a reader cannot compute a payout, and a quote you cannot compute is not a quote.

## What the smart-contract model costs

Tornado Cash is the reference point most fee searches land on, and its [documentation](https://tornadocash-docs.gitbook.io/tornado.cash/general/how-to-become-a-relayer) shows why the single number "0.3%" that circulates is not a withdrawal price. Three layers stack:

1. **Gas.** Relayers "pay for transaction fees by deducting them directly from the transferred amount," per the protocol docs checked on December 6, 2026.
2. **The relayer's fee.** Relayers also "charge an additional fee for their services." That number is theirs, not the protocol's.
3. **The protocol fee.** Fixed at 0.3%, collected from the relayer's staked balance, and changeable by governance.

Some pools carry no fee at all (the docs name the smallest ETH and stablecoin pools), so the documented rate does not even describe every pool. The same docs page contradicts itself on the relayer stake: 2000 TORN near the top, 5000 TORN further down, one figure explicitly dated April 2022. This is what fee documentation looks like when nobody maintains it. Read every protocol percentage as one layer, not a total.

## What the listicles get wrong

Search "crypto mixer fees comparison" and you get tables that are precise, current-sounding, and mostly about a different asset. Two of the pages that rank on Google and Kagi for fee queries, 101blockchains and inmix.io, list CoinJoin wallets: Wasabi at a 0.3% coordinator fee plus Bitcoin network fees, Whir at 1% base and up to 3%, Tumbler at 0.40 to 5%, UniJoin at 1 to 3% chosen at random. None of these moves native ETH. An ETH holder reading those tables is being priced for Bitcoin.

Others are stale or self-defeating:

- BitTumbler advertises 0.1% for Bitcoin and its own comparison table lists a 2.5% "market average" and 3 to 5% for high-fee services. Its savings calculator was still wired to a $46,375 BTC price when checked.
- A MEXC wiki page that ranks for Tornado Cash fees contains no fee number at all, but does carry unsourced statistics (a 40% volume increase, a 25% user increase).

And the query itself is polluted. On December 6, 2026, Google's top ten for "ethereum mixer fees" included YCharts' average transaction fee, Etherscan's gas tracker, and gas explainers from ChangeNOW and Uniswap. Four of ten results answered "what does an Ethereum transaction cost," not "what does a mixer cost." Those are different questions with numbers that differ by an order of magnitude.

The ranking and price checks in this section were run that day in logged-out US English: Google via Serper, Kagi via its own API, and vendor pages fetched directly.

## Cheap is a schedule, not a number

A fee is not one variable. Four decide what you actually pay:

- the percentage,
- the minimum order,
- any flat charge per address,
- whether payout gas is inside the number or added later.

Change one and the ranking flips. A service at 1% with a 0.05 ETH minimum and a 0.002 ETH per-address charge collects about 5% on its smallest accepted order. A service at 1.99% all-in with a 0.01 ETH minimum collects 1.99% on its smallest order. The lower headline percentage is the more expensive service for the order the reader actually has. That is why "low fee" search intent and "low fee" reality keep separating: the lists rank a rate, the reader pays a schedule.

## How ETHMixer prices an order

ETHMixer's structure is deliberately narrow, so the arithmetic above has one answer:

- **1.99% is the ceiling**, and payout gas is inside it. Not "plus gas," not "gas shown separately at payout."
- **Qualifying same-chain orders and cross-chain orders the pool can absorb pay 1.00%.** A larger order cannot raise the rate.
- **One deduction.** No deposit fee, no add-on after you send.
- **The order fixes the number.** The live quote previews it and reserves nothing; once the order exists, that is the deduction.
- **0.01 to 100 ETH per order.** Outside the range the order is refused before creation, not after a deposit.

The deposit address that goes with the order is issued with a signed Ed25519 attestation, so the address itself can be [checked in the browser](https://ethmixer.app/verify) before any money moves. The point is not that the fee is the lowest number on the internet. It is that the number is fixed before you send and decomposes into parts you can inspect.

## Six questions to ask any quote

Before comparing percentages, ask each service:

1. Is the percentage a rate you will pay, or a floor that rises at payout?
2. Is payout gas inside it, or added later?
3. Is there a flat charge per receiving address?
4. What does the all-in cost look like at the minimum order?
5. Does the order fix the fee before I send?
6. If gas moves between the quote and the payout, who absorbs the difference?

A quote that answers all six is comparable. A quote that answers two is an advertisement, whatever its ranking.

## FAQ

**How much does a crypto mixer cost?**
There is no audited average. The live quotes collected for this article range from 0.1% to 5%, most of them price Bitcoin, and several contradict themselves, so an average across them would tell you nothing about your order. Your cost is a function of the percentage, the minimum, the per-address charge, and the gas treatment at the size you are sending. The live fee page shows that full calculation for an ETH order before you commit.

**Are mixer fees negotiable?**
On ETHMixer no: one ceiling, one qualifying rate, nothing to haggle over. Elsewhere "variable" usually means randomized per order (UniJoin at 1 to 3%) or tied to a privacy tier (Tumbler at 0.40 to 5%).

**Do mixer fees include gas?**
It depends on the service, and it is the first thing to check. SecretCryptos adds a flat 0.002 ETH per address on top of its percentage. Tornado relayers deduct gas from the transfer. ETHMixer carries payout gas inside the 1.99% ceiling.

**Can the fee change after I send?**
On ETHMixer the order fixes it. If a service recalculates at payout, the quote was an estimate, and an estimate is a marketing number with a decimal point.

**Why do some mixers charge per receiving address?**
Every output address costs a transaction to fund. A flat charge per address passes that cost to the user, and it multiplies when a payout is split. It is not automatically wrong; it just has to be in the math before you compare.

## The decision rule

Compare structures, not percentages: gas inside or outside, ceiling or estimate, fixed at order time or recalculated at payout. Then run the fee at the minimum order and at your own size. A quote that survives those questions is comparable with every other quote that survives them. The rest is typography.

If the architecture question comes before the fee question, [the mechanics of an Ethereum mix](README.md) covers that first. If you want to run the fee math on a live order, the [current fee and quote page](https://ethmixer.app/fees) shows the deduction and the final ETH before anything is sent, and the [order mechanics](https://ethmixer.app/how-it-works) cover the networks and delays that sit outside the fee line.
