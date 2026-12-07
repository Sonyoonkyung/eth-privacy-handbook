# Dirty ETH, Explained: What "Tainted" Coins Actually Mean

The first time an exchange holds your deposit and asks where the money came from, "dirty" stops being an abstract word. [ETHMixer](https://ethmixer.app/) publishes where it draws that line, and this article explains the machinery behind the label: who assigns it, how the arithmetic works, what can actually be frozen, and what mixing changes.

## What "dirty" actually marks

The word covers four different systems, and most confused arguments about dirty crypto come from mixing them up.

| System | Who runs it | What it can do |
|---|---|---|
| Taint or risk score | analytics vendors | informs an exchange decision |
| Issuer blacklist | Tether, Circle | freezes that issuer's token |
| Sanctions list | OFAC, EU, UK | hard flag with legal weight |
| Exchange threshold | each exchange | clears, holds, or rejects a deposit |

Only two of the four are lists in any enforceable sense. A vendor score is an opinion about history. A sanctions entry is a government decision. An issuer blacklist is a switch inside a token contract. An exchange threshold is a private risk appetite. "Dirty" can mean any of them, which is why one person's flagged coin is another person's routine deposit.

The search results show the confusion. On December 6, 2026, the first Google result for "dirty eth" was a YouTube video, and most of Bing's top ten was token pages for something called DETH plus an ENS name. The term has no editorial definition to rank. The useful definitions live one level down, in "tainted coins" and "taint analysis", and those have their own problem: the same day, "crypto taint analysis" on Bing returned Qt's guide to taint analysis in software testing. The name is borrowed from program analysis, where it means tracking untrusted input through a system. Crypto taint does the same thing to money.

Both checks were logged-out US English queries on December 6, 2026, with Serper answering for Google and SearchAPI for Bing.

## Taint is a calculation, not a ledger field

A blockchain records transactions, not provenance with a moral tag. On an account-based chain like Ethereum, a wallet balance is one pooled number. Once stolen and clean funds land in the same address, nothing in the raw record says which part of the next transfer was which. Taint analysis fills the gap with an explicit accounting rule.

[BlockSec's explainer](https://blocksec.com/blog/taint-analysis-crypto) lays out the three standard rules with one example. A wallet holds 10,000 USDT: 3,000 from a scam victim, 7,000 from ordinary trading. It sends 9,000 to an exchange. How much of that 9,000 is dirty?

| Method | Rule | Tainted part of the 9,000 |
|---|---|---|
| Poison | any contact taints the whole output | 9,000 |
| Haircut | proportional share, 30% in this wallet | 2,700 |
| FIFO | first in, first out | 2,000 |

Same wallet, same transfer, three answers. Poison is the blunt baseline, FIFO the most precise, and the article's summary is the sentence to remember: "The choice of rule determines what the trace concludes."

Production tools use their own variants of these rules, but the structural point survives every implementation: the score is an estimate produced by a method, not a fact read off the chain.

## Who decides, and why they disagree

If taint were a fact, every tool would agree. They do not, and the people who build them say so.

Cryptoforensic Investigators, a firm that does this work for courts, [put it plainly in 2021](https://cryptoforensic.com/blog/tainted-bitcoin-isnt-what-you-think-it-is/): "There is no tainting God that decides what Bitcoin is tainted and what is not." The same article counts more than 50 KYT providers, notes that they are not all equal, and makes a distinction the word "dirty" hides: funds are not tainted by an incident so much as reported as associated with one. Anyone can publish a report, providers decide what to ingest, and exchanges decide what to do with it.

Two consequences follow.

**Labels are retroactive.** [Volet's account](https://volet.com/blog/post/dirty-crypto) of a flagged freelance payment describes the experience exactly: the recorded payment does not change, but analysts later link an address in its history to a theft, and funds that would have cleared yesterday are held today. TronTrace, a screening vendor, says the same thing from the other side: an address clean today can be labeled tomorrow. A label describes what someone knows now, not what your coins are.

**A flag is not a verdict.** Volet's own key takeaway: "A risk flag alone doesn't establish that the recipient did anything wrong." BlockSec is equally direct that taint labels are estimates rather than legal judgments. The score decides what a compliance desk does next. It does not decide guilt.

## What can actually happen to "dirty" ETH

Start with the part that surprises people: in your own wallet, nothing. No vendor, exchange, or government can reach into a self-custody address and move native ETH. A label is not a remote control.

The consequences appear when the ETH meets a counterparty:

- **At an exchange.** A KYT system scores the deposit and may hold it for review. This is the most common outcome, and it is a business decision, not a seizure.
- **At an issuer.** If the asset is a centrally issued stablecoin, the issuer can freeze that token in a blacklisted address. This is the only actual freeze in the system, and it applies to the issuer's token, not to ETH.
- **At a sanctions list.** An address on a sanctions list is a hard flag at any exchange that enforces the list. This is the edge with legal weight behind it.
- **At law enforcement.** Tracing follows the ledger to a cash-out point and pairs it with exchange records. The chain supplies the map; the exchange supplies the name.

## Why native ETH is not USDT

This is the distinction the word "dirty" hides, and the one that matters most for an ETH holder.

[ChainArgos studied](https://www.chainargos.com/tether-blacklisting/) what Tether's blacklist actually accomplishes. Freezing is a function of the token contract: Tether can stop USDT from moving out of a listed address, and nothing else. In the case study's own words, "ether, the native crypto-asset for the Ethereum blockchain, can continue to be transferred into and out of a blockchain address even after the address has been blacklisted by Tether."

The numbers show how partial even that power is. From January 1, 2018 to August 31, 2024, Tether blacklisted 1,245+ addresses on TRON that had received $150.4 billion in USDT; $740.1 million was frozen, about 0.49% of the inbound total. On Ethereum, 1,760 addresses had received $5.26 billion, and $1.01 billion was frozen, 19.2%. The study was corrected on January 31, 2026, and the scope matters: these are issuer freezes of one stablecoin, not recoveries of stolen funds.

Native ETH has no issuer and no contract with an admin switch. That does not put it above the law. It means the freeze power does not exist. Exchanges can still refuse the deposit, sanctions still attach to addresses, and a court can still order a seizure at a custodial venue. The label follows the ETH; the switch does not.

## What happens at an exchange boundary

Most people meet the label at a deposit address, so it is worth knowing the machine on the other side.

**KYC is about identity. KYT is about the funds.** A verified account can still have a deposit held, because the check runs on the history of the specific coins, independent of who sent them.

The pipeline is compact, as [TronTrace describes it](https://trontrace.com/blog/how-exchanges-detect-dirty-usdt): pull the transaction graph backward from your deposit, apply attribution (almost always FIFO) to decide which historical inputs the deposit carries, score those sources against a labeled-address database, and compare the result with the exchange's threshold. Detection takes under a second. Resolution takes as long as the review takes.

Two variables explain the results people find irrational. Thresholds differ, and vendor databases differ. The same funds can clear one exchange and be held at another, and a lenient result today is not a permanent verdict, because databases update and exchanges run retroactive screening.

If a deposit is held, the useful response is documentation, not argument: a dated timeline, the invoice or trade record behind the funds, proof the work or sale was real, and the transaction hash. That is what a compliance review is built to read.

## What mixing changes, and what it cannot

A mixer severs the direct on-chain path between deposit and payout. That is the product, and for the coins you receive it is real: the payout comes from the service's own pool, so there is no transfer chain from your deposit to your payout address.

What mixing cannot do is rewrite the history of the coins you sent, or control how a third party scores what you receive. Strict exchanges treat mixer exposure itself as a red flag. TronTrace states it without hedging: "Even if the underlying funds were clean, routing them through a mixer is itself the red flag, and strict exchanges reject mixer-adjacent funds regardless of what preceded the mixing."

So the honest summary is narrower than the marketing on both sides. A mixer cuts a link. It does not issue a certificate, and it does not make a strict exchange lenient. If your plan depends on the payout being accepted everywhere without questions, no mixer can carry that plan, and any service that says otherwise is selling certainty it does not have.

## Where ETHMixer draws the line

ETHMixer's published policy [states the boundary directly](https://ethmixer.app/responsible-use): there is no history check at deposit, and screening happens on the payout side against public lists. A flagged order is closed without a payout, and the decision is not negotiable.

Those two sentences are not a contradiction. They describe two different moments. At intake, the service does not ask where the ETH came from and has no story to evaluate. At payout, the funds meet a check against public lists, and the check can end the order before any payout leaves. The policy also declines an amount structured to stay under a screening threshold, which is the line between using the service and abusing it.

What that means for a reader: your own ETH, your own wallets, a link you want cut, no interrogation at deposit. Proceeds of a hack, theft, ransomware, fraud, or a sanctioned entity, identified at payout, stop there. The full list is on the policy page, and it is short.

## FAQ

**Can my ETH be frozen?**
Not by an issuer. Native ETH has no issuer and no freeze function, and a Tether blacklist does not stop ETH moving. What can happen is an exchange hold on a deposit, a sanctions flag on an address, or a legal seizure at a custodial venue.

**How do I know if my ETH is dirty?**
There is no authoritative answer, because taint is a method plus a database, not a property. A checker gives you one vendor's estimate under one rule. The operative question is what the venue you plan to use will do with that estimate.

**Is holding tainted crypto illegal?**
That is a legal question, not a technical one, and the answer varies by jurisdiction and by what you know about the funds. A taint label is an estimate, not a legal judgment. Nothing in this article is legal advice.

**Does mixing make coins clean?**
It removes the direct link between your deposit and your payout. It does not remove mixer exposure as a flag at strict exchanges, and it does not guarantee that any particular venue will accept the payout. Treat it as link removal, not laundering.

**Why was my deposit held weeks after I received the funds?**
Because labels are retroactive. If an address in the payment's history is later linked to a theft, the same recorded transaction can be scored differently. The funds did not change; the database did.

**Is mixing crypto illegal?**
Rules vary by jurisdiction. The [US Secret Service advisory](https://www.secretservice.gov/sites/default/files/reports/2025-06/Public-Alert-Cryptocurrency-Mixing.pdf) from May 2025 states the operator-side line: "It is a crime to operate a mixer with the knowledge that it is processing illicit funds." It also notes the DOJ charges against the Samourai co-founders in April 2024 and against the operators of Blender.io and Sinbad.io in January 2025. What that means for a user in a given jurisdiction is a question for a lawyer, not for a mixer's FAQ.

**What does an exchange ask for when a deposit is held?**
A short, dated timeline and the documents behind the funds: an invoice, proof of the work or sale, and the transaction hash. The review is about the funds' history, so the answer is a history.

## The decision rule

Treat "dirty" as a claim with an author. Before you act on a verdict, ask who computed it, with which method, against which database, and what the venue in front of you does with it. A score you cannot attribute is a rumor with a decimal point.

If you want to see where a service draws the line before you send, ETHMixer publishes the policy, and the [order mechanics](https://ethmixer.app/how-it-works) cover what happens between deposit and payout. The [wider picture of what a mixer changes](README.md) is the right next read.
