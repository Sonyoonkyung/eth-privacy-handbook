# What an Ethereum Mixer Does in 2026, and What It Cannot Hide

If you want ETH that cannot be tied back to the address that sent it, you need a mixer that is actually running and an honest picture of what the chain still records. [ETHMixer](https://ethmixer.app/) is one service that moves ETH this way. The mechanics come first, so you can judge every mixer, including this one, by what it can prove.

This handbook is maintained by ETHMixer itself. It documents one service and the category around it, so read it as first-party documentation, not a third-party review.

## The first page of Google is a museum

On December 6, 2026, Google's top three results for "ethereum mixer" were a Reddit thread asking whether any ETH mixer actually works, the [privacy-ethereum/mixer repository](https://github.com/privacy-ethereum/mixer), which its owner archived on August 19, 2026, with a last commit dated May 10, 2021, and a [StackExchange question](https://ethereum.stackexchange.com/questions/2699/is-there-any-ether-mixer-tumbler-available) asked ten years and eight months ago. The [Chainalysis explainer on mixers and AML compliance](https://www.chainalysis.com/blog/crypto-mixers/), dated August 23, 2022, still held the first Google result for "how does an ethereum mixer work." On Bing, ethmix.to ranked first for "ethereum mixer no kyc" and second for "eth mixer" while serving a Namecheap domain-parking page when checked that day.

Those checks were logged-out US English searches run on December 6, 2026; Google was queried through Serper's API, Bing through SearchAPI, and the pages themselves were fetched directly.

That is the state of the category: useful history, dead code, parked domains, and AML commentary. Mixers die quietly. A service that worked in 2021 can be a parking page in 2026, and a research repo can outrank every live operator for years. Before you compare fees, check the date on what you are reading.

## Two architectures, two risk profiles

Chainalysis splits mixers into three families: custodial pool services, CoinJoins, and smart-contract mixers. For ETH, the practical split is two.

A **custodial pool mixer** takes your deposit into a pool controlled by the operator and pays you from that pool. You are trusting an operator with a temporary position in your funds, and with the claim that the payout comes from coins other than yours. Chainalysis notes that FinCEN treats centralized custodial mixing as money transmission, with registration and AML/KYC obligations. Operators in this model also disappear, sometimes taking the pool with them.

A **smart-contract mixer** like Tornado Cash custodies funds in a contract, not with an operator. You deposit, receive a cryptographic note, and withdraw with it later, often through a relayer that supplies gas. OFAC sanctioned Tornado Cash in August 2022; the Fifth Circuit ruled those sanctions unlawful in November 2024, and Treasury delisted the contracts on March 21, 2025. The code still exists, and independent front-ends still wrap it. One presenting itself as a Tornado Cash compliance tool was serving deposits and note-based reports when checked for this article. The risk profile changes: no operator to trust, but the notes, the relayers, and the known-source history are all yours.

## What the chain records after a mix

Every mixer, in both architectures, produces the same three-part trail: a deposit that enters a pool, a payout that leaves it, and no transaction that points from one to the other. That absence is the product. It is also the limit.

![Diagram of a mix's public trail: a deposit from address A, a settlement batch with no public record, and a payout to address Y, with no transaction connecting the two ends.](assets/deposit-link.svg)

The chain still records amounts, timing, gas patterns, and address reuse. An analyst can cluster, score, and guess. What a mixer removes is the direct link between your sending address and your receiving address; what it cannot remove is the corridor between them. A payout of the same size, a few hours after a deposit, into a freshly funded address, is a guessable pattern. That is why operational details matter as much as the pool: a one-time deposit address, a delay you choose, a payout address you do not reuse.

An honest formulation, and the one this service publishes: the chain stays public; the link does not. "Untraceable" in mixer marketing, including on ethmixer.app, means that the records the service keeps do not connect the two ends. It does not mean invisible, and no serious operator should tell you otherwise.

## No KYC, no logs: read the fine print

"No KYC" means no identity documents. It does not mean your payout address arrives at a centralized exchange with a clean score; exchanges score deposits on their own and can ask questions no mixer controls.

"No logs" is a statement about what a service stores. ETHMixer's position is that requests are not logged and the record that ties an order is discarded at payout. Read that as a policy, not as a certified audit. The useful question for any mixer is not what it promises to forget but what it shows you before you send: a quote you can verify, an address you can check, a status you can follow.

## How to judge a mixer in one pass

Six checks for any ETH mixer, each observable before money moves:

1. **A unique deposit address, signed.** Every ETHMixer order gets its own address with an Ed25519 attestation you can [verify in the browser](https://ethmixer.app/verify) before sending. If a service hands you a bare address with no proof of who issued it, you are trusting a screenshot.
2. **One fixed quote, with gas included.** ETHMixer's deduction is at most 1.99%, gas included; qualifying orders pay 1.00%, and the size of an order can only lower the fee, never raise it. Some pages advertise 1% and exclude gas. ethereum-mixer.com's front page, checked the same day, charges 1% with gas excluded and 2% under 0.2 ETH. Read the second line before the first.
3. **A payout address that locks.** On ETHMixer the receiving address is fixed when the order is created and cannot be changed after you send. A mixer that lets the payout destination drift is a mixer with an attack surface.
4. **Delay is a floor, never a ceiling.** The start delay is chosen at order time, including a random window of up to 24 hours, and it is a floor, never a ceiling. A service that quotes you a precise payout minute is quoting something it cannot control.
5. **Written record policy.** What is stored, and for how long? "No logs" without a sentence about the order record is a slogan.
6. **Cross-chain answer that is not a bridge.** On ETHMixer a cross-chain payout creates no wrapped token and no bridge mint; the pool pays native ETH on the destination network. If the explanation involves a bridge receipt, it is a different product with a different risk.

## Where ETHMixer fits

ETHMixer moves native ETH on Ethereum, Base, OP Mainnet and Arbitrum, in the same network or across them, from 0.01 to 100 ETH per order. There is no account, no email, no KYC, and no wallet connection. You pick the networks and the delay, get one quote, send to a one-time deposit address, and follow the order by its status page. The fee is a single deduction with gas included, and the ceiling is 1.99%.

Everything verifiable is published where you can check it: the fee and order range, the [order mechanics](https://ethmixer.app/how-it-works), and the signed attestation on every deposit address. Everything that is policy (no logs, intake without history checks, payout from the service's own pool) is stated plainly and is exactly that: policy, not mathematics.

## The risks no service can remove

- **Exchange scoring.** A centralized exchange can flag a deposit that passed through a mixer, whatever the mixer's records say. ETHMixer cannot promise that a third party will accept your coins, and neither can any honest mixer.
- **Legal variance.** Crypto mixers are not explicitly illegal in most jurisdictions, but custodial mixing is regulated as money transmission in the United States under the Bank Secrecy Act, and sanctions touch wallets, not just companies. What you do with the service is your decision and your exposure.
- **Irreversible sends.** A wrong network or a wrong address is final. The attestation proves who issued the address; it cannot prove you typed your own destination correctly.
- **Operator risk.** Any pool-based service, including this one, holds a temporary position in the funds. The mitigations are architectural and visible: one-time addresses, locked payouts, quoted fees. None of them is a guarantee.

## The decision rule

Judge a mixer by what it can prove before you send, not by what it promises after the money moves. That standard eliminates most of the pages that rank for this query, and it is the only one worth applying to the rest.

If you want to run it on a live quote, start with the [current fee and order range](https://ethmixer.app/fees).

## More in this repository

- [Tornado Cash alternatives in 2026](tornado-cash-alternatives-2026.md): what replaced the smart-contract era, and what did not.
- [Cross-chain ETH without a bridge](cross-chain-eth-without-bridge.md): moving ETH between Ethereum, Base, OP Mainnet and Arbitrum without a wrapped receipt.
- [How ETH mixer fees actually work](eth-mixer-fees-explained.md): ceilings, qualifying rates, and the gas question.
- [Signed deposit attestations](signed-deposit-attestation.md): how to check that a deposit address came from the service you think it did.
- [Dirty ETH, explained without euphemism](dirty-eth-explained.md): what taint is, how scoring works, and what a mixer can and cannot change.
