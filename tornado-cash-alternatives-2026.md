# Tornado Cash Alternatives in 2026: What Replaced It, and What Did Not

Tornado Cash was sanctioned in August 2022, delisted in March 2025, and never stopped being code: the contracts still run on Ethereum and independent front-ends still wrap them. A "Tornado Cash alternative" in 2026 is therefore not a replacement for dead software. It is a choice among four privacy jobs, and [ETHMixer](https://ethmixer.app/) is one service for the job that involves native ETH.

Most lists you will find answer a question from 2022. This one starts with the current status, then separates the jobs, because a smart-contract mixer, a private DeFi protocol, a payments app, and a custodial ETH pool are not interchangeable products.

## Is Tornado Cash still working?

Yes, as software. The status changed twice since the sanctions, and both changes matter.

- **August 8, 2022.** OFAC sanctioned the Tornado Cash contracts, an unprecedented step against code rather than a person or company. Within a month, the pools had lost roughly 60% of their liquidity, according to [Elliptic's briefing on the alternatives](https://www.elliptic.co/insights/the-next-tornado-cash-six-protocols-vying-to-replace-the-famous-crypto-mixing-service/).
- **November 26, 2024.** The Fifth Circuit ruled that the immutable contracts are not "property" under the sanctions law, as [Wikipedia's account of the case](https://en.wikipedia.org/wiki/Tornado_Cash) summarizes.
- **March 21, 2025.** Treasury removed the contracts from the sanctions list. The [press release](https://home.treasury.gov/news/press-releases/sb0057) describes the lifting of economic sanctions while restating concern about North Korean laundering.

The code was never deleted, and nobody controls it. Front-ends come and go; on December 6, 2026, a site that markets itself as a compliance layer for the contracts was live, processing deposits and producing note-based reports. What disappeared was the original team's product surface and most of the liquidity.

The search results show the confusion. On the same day, the first Google result for "is tornado cash still working" was a TRM Labs post stating the March 2025 delisting, while a BeInCrypto list titled "Top 7 Tornado Cash Alternatives in 2026" still described the sanctions as current and cited the TORN token at "$3 as of mid-September 2023." A page can carry a 2026 date and 2023 facts. Check the facts.

The queries behind this section ran on December 6, 2026, in the US English market and logged out, with Google served through Serper and Bing through SearchAPI.

## Four jobs, not one list

"Alternative" hides four different jobs. Each one has a different trust model, and comparing them by list position is meaningless.

1. **Break the on-chain link for ETH.** Deposit into a pool, withdraw elsewhere. This is the classic mixer job, done either by a smart contract (Tornado and its forks) or by a custodial operator (a pool service).
2. **Private DeFi.** Keep a shielded balance and trade, lend, or farm without exposing the strategy. This is middleware such as Railgun, or a privacy rollup such as Aztec.
3. **Private payments.** Send dollars, not ETH, with a consumer app. Senddy, by its own description, is a USDC payments app on Base and not a Tornado clone.
4. **Arbitrary native ETH, including cross-chain.** Move any amount within a range, pay out on the same network or another one, with the fee stated up front. This is the custodial pool model that ETHMixer runs.

The first two are non-custodial when they run as code: a smart-contract mixer keeps funds in a contract, and private DeFi keeps them in a protocol. Both stay exposed to contract, relayer, or bridge risk. The custodial variant of the first job, and the last two, custody funds at some point and come with operator risk. Neither set is "safer" in the abstract; they fail differently.

## The 2026 shortlist, by job

Named examples below come from sources checked on December 6, 2026. Naming a project is description, not endorsement, and this article does not rank competitors.

| If your job is | Class | What you are trusting | Examples seen in 2026 |
|---|---|---|---|
| Break the ETH trail | Smart-contract mixer | Code, relayers, and the notes you must not lose | Tornado Cash contracts and forks such as Cyclone and Messier 87's Black Hole, as described by Elliptic in 2022 |
| Private DeFi | zk middleware | Contracts, team, and liquidity providers | Railgun, which per Elliptic generates compliance reports and has a partially public team |
| Private execution | Privacy L2 | The rollup and the bridge into it | Aztec, which requires bridging assets from Ethereum |
| Private dollar payments | Payment app | The app operator and its compliance posture | Senddy, USDC on Base |
| Arbitrary native ETH, same or cross-chain | Custodial pool | The operator, for the life of the order | ETHMixer |

Two cautions about the listicle format itself. First, placement is often commercial: BeInCrypto's list carries referral links, and Baltex's "5 Best" includes Baltex, a swap aggregator, among the protocols. Second, several "2026" lists were written before the delisting and never updated. A list that cannot state the current sanctions status in one sentence is not a 2026 list.

## If you want the Tornado model for native ETH

The Tornado model has specific mechanics, and they explain both its appeal and its limits.

Deposits go into fixed-size pools, with 100 ETH as the largest. Fixed sizes are what made the anonymity set countable, and they are also what capped it: Baltex's review notes that fixed pool sizes "capped anonymity sets and restricted arbitrary amounts." Withdrawal works through a note, a bearer instrument. Lose the note and the withdrawal is gone; hand it to someone and you have handed them the funds. And the pool is public, so analysts can still reason about deposits and withdrawals by size, timing, and association, which is exactly what Elliptic's risk matrix does.

A custodial pool works differently. The operator receives your ETH and pays you from the service's pool, in the amount you specified. There is no note, no fixed denomination, and no wrapped token when the payout goes to another network. In exchange, the operator holds your funds while the order runs, and you accept that. The custodial model is also the regulated one: as [Chainalysis's explainer](https://www.chainalysis.com/blog/crypto-mixers/) notes, US FinCEN classifies centralized mixing as money transmission, which puts registration and anti-money-laundering duties on the operator that a deployed contract never carries.

The ETHMixer version of the custodial pool is deliberately narrow. Native ETH is accepted and paid out on Ethereum, Base, OP Mainnet, and Arbitrum, with orders between 0.01 and 100 ETH. The deduction tops out at 1.99% with payout gas inside it; when an order qualifies, it drops to 1.00%, and a bigger order cannot push the rate up. Nothing replaces the note, because there is no note to lose: the order lives on a status link, not a bearer secret. Every deposit address is issued with an Ed25519 signature you can [check in the browser](https://ethmixer.app/verify) before you send, the payout address freezes at creation, and the sequence from quote to payout is laid out in the [order mechanics](https://ethmixer.app/how-it-works).

That is not a free lunch. The operator holds the funds during the order, and no signature changes that. The attestation proves who issued the deposit address, not that the operator is trustworthy in general. It gives you something concrete to check, which is more than most mixers offer.

## The five-minute check

Before you deposit to any service on any list, including this one:

1. **Is it live, today?** Open the page and look for a dated status. On December 6, 2026, a Namecheap parking page for ethmix.to held Bing's first result for "ethereum mixer no kyc." Dead properties outrank live ones.
2. **Is the quote complete?** A rate without gas is not a rate. ethereum-mixer.com, checked the same day, quoted a headline 1% while keeping gas outside it, and charged 2% on orders below 0.2 ETH. ETHMixer charges one all-in deduction capped at 1.99%, gas included, and shows one quote per order.
3. **Can you verify the deposit address?** A bare address in a chat window proves nothing. ETHMixer's attestation is signed and checkable in the browser.
4. **Is the payout locked?** If the destination can change after you send, the service can change it. On ETHMixer it cannot.
5. **What does the service say it stores?** "No logs" is a policy statement, not a certified audit. Read the sentence about what happens to the order record, and treat every mixer's claim the same way: as a promise you can weigh, not a measurement you can reproduce.

## What no alternative changes

- **Exchange scoring.** A centralized exchange scores deposits on its own. A mixer receipt does not travel with your coins, but questions from a compliance desk can.
- **The public chain.** A mixer removes the direct link between deposit and payout. It does not remove amounts, timing, or the corridor between them. "Untraceable" in this market means the service keeps no record that connects the ends; it does not mean invisible.
- **Irreversible sends.** A mis-sent deposit, wrong network or wrong address, cannot be reversed. Verification tools check the service's address, not your typing.
- **Operator risk.** Any pool service, custodial or contract-based, can fail. Custodial pools can also exit with funds.
- **Legal variance.** Rules differ by jurisdiction, and sanctions attach to addresses as well as entities. A delisting is a fact about a list, not legal advice for your situation.

## FAQ

**Is Tornado Cash still sanctioned?**

No. The contracts came off the sanctions list on March 21, 2025, after the Fifth Circuit's November 2024 ruling. Individual addresses can still be sanctioned, and the delisting does not settle what is legal where you live.

**What is the best Tornado Cash alternative?**

There is no single best, because the four jobs are different. For private DeFi, look at zk middleware; for private dollars, a payments app; for arbitrary native ETH with a stated fee, a custodial pool such as ETHMixer.

**Does ETHMixer require KYC or an account?**

No account, no email, no KYC, no wallet connection, and no note. The deposit address is the order, and the status page is the receipt.

**Can a mixer make ETH untraceable?**

It can break the direct path from your deposit to your payout. It cannot make the chain private, and any service that promises more is overclaiming.

## The decision rule

Match the tool to the job, then check what the tool can prove before you send. That standard removes parked domains, stale listicles, and services that cannot state their fee with gas included. If you want the short version with current terms, the [alternatives page](https://ethmixer.app/alternatives) puts the approaches side by side.

More context in this repository: [how an Ethereum mixer works](README.md), [cross-chain ETH without a bridge](cross-chain-eth-without-bridge.md), and [signed deposit attestations](signed-deposit-attestation.md).
