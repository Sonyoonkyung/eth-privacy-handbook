# Signed Deposit Attestations: How to Verify an Address Before You Send

The address you copy from an order page is the single point where a mixer either works or loses your money. [ETHMixer](https://ethmixer.app/) signs every deposit address it issues, so the record can be checked before you send, not after. This article is about that check: what it proves, and what no signature can prove.

## What "verify an address" usually means

Search for how to verify a crypto deposit address and you get three kinds of answer, none of which is the one that matters before a deposit.

**Format checks.** Is the address a valid length, does the checksum hold, is it on the right network. Useful, because a truncated or mistyped address is a permanent loss. Silent about who issued it.

**Reputation checks.** Scam lists, blacklists, "has this address been reported" lookups. Useful against known bad actors. Silent about whether the address in front of you is the one the service just gave you.

**A small test deposit.** Send a little, confirm it arrives, then send the rest. This is the exchange-era workaround, and it costs gas and time on every new address.

The first result on Google, Kagi and Bing for "how to verify a crypto deposit address" on December 6, 2026 was checkcryptoaddress.com, a syntax and reputation validator. Its own page carries the disclaimer that settles the category: the tool "will try to validate the syntax of your address and is unable to actually confirm if specific address exists or belongs to someone." The top answer to "how do I verify this address" says, in its own words, that it cannot.

That observation came from logged-out US English searches on December 6, 2026: Google through Serper, Bing through SearchAPI, Kagi through its own API.

What none of the three answers address is issuance: did the service I am about to pay actually issue this address, for this order, with these terms? That is the question a signed record answers.

## Two directions of proof

There are two ways a signature can protect a crypto transaction, and the web has thoroughly documented only one of them.

**The user proves ownership to the service.** This is message signing. [Kraken's help page](https://support.kraken.com/articles/signing-a-message-on-private-crypto-wallet), updated March 31, 2025, describes it as confirming that "you are the wallet address's owner" without moving funds; the signed artifact is a message, an address and a signature. Etherscan runs a public verified-signatures service on the same principle. Exchanges use it so that nobody can claim someone else's address and drain a withdrawal to it. It protects the exchange from you, not you from the exchange.

**The service proves issuance to the user.** The service signs a record that binds your order to the deposit address, and publishes the key that verifies it. Now the address is not a string you hope is right; it is a statement the service cannot quietly change, because a change breaks the signature. This is the direction that protects a deposit, and it is the direction almost nobody explains.

## Why copying from history fails

Address poisoning is the attack that defeats the eyeball check. The attacker generates an address that shares the first and last characters with one you use, sends a tiny transaction from it so it appears in your history, and waits. When you next pay that counterparty, you copy from history and send to the lookalike.

[Chainalysis documented one campaign](https://www.chainalysis.com/blog/address-poisoning-scam/) on October 23, 2024: 82,031 seeded lookalike addresses, 2,774 addresses sending funds to them, and a near-miss on May 3, 2024 involving about $68 million in wrapped bitcoin, returned days later. The article's own protection advice is to send a small test payment and verify "the exact address character by character."

Character by character is still an eye test, against an attacker who optimizes for eyes. A signed record replaces the eye test with a hash check: either the bytes match the signature or they do not. You do not have to be careful in the right way at the right moment.

## What the ETHMixer record contains

Each deposit address comes with a small JSON document, typed `ETHMIXER-ATTESTATION-V1`, with three parts: a payload, a signature, and the algorithm. The payload is the interesting part. It carries the order id, the network, the deposit address, the amount, the time the order was created, the payment window, and the time the address was recorded. Those fields sit inside the signed bytes, not in a database you have to trust.

![Diagram of attestation verification: order facts become a payload, the payload is signed with Ed25519 over canonical JSON, and a verifier checks the signature against published keys.](assets/attestation-flow.svg)

Two implementation details matter for verification:

- The signature is Ed25519 over RFC 8785 canonical JSON of the payload, and the payload contains strings only. Canonical JSON means the exact bytes being checked are reproducible in any language; there is no parser-specific field order to argue about.
- The public keys are published at `/.well-known/ethmixer-attestation-key.json`, and retired keys stay published. A record signed before a key rotation must keep verifying after it, otherwise the archive is worthless.

The verifier's own summary of the guarantee is blunt: change one byte, the address, the amount, a timestamp, and the signature stops matching.

## How to verify in one pass

1. Open the order page. The attestation link appears as soon as the deposit address is issued. Download the JSON.
2. Drop the file on the site's verifier. The Ed25519 check runs in your browser against the published key list. If your browser cannot run Ed25519, the file is sent to the server for the same check, and the result says which path ran.
3. Read the verdict and the payload fields together. The check is not "this address looks familiar"; it is "these exact bytes were signed by this key."

The verifier is a convenience, not the only route. The key list is static JSON, the canonicalization rule is specified, and any Ed25519 implementation can check the record independently of the site. The whole check costs nothing and happens before money moves, which is the only time it can change a decision.

## What the signature proves, and what it does not

This is the table that separates a trust surface from marketing.

| The signature proves | The signature does not prove |
|---|---|
| The record was signed by the holder of the key published for ethmixer.app | That the service is honest, solvent, or will honor the order |
| The address, network, amount and window are exactly the fields that were signed | That your own payout address is correct, or free of typos |
| The record belongs to this order, because the binding is inside the signed bytes | That the domain you are reading is the real one |
| The file has not changed since it was issued | That the address accepts deposits after the payment window |
| The issuer held the signing key at the time of issuance | That an exchange will treat the payout as clean |

Two rows deserve a sentence each.

**The domain is the anchor.** A clone site can publish its own key and sign its own records perfectly. The signature proves that the record matches the key at the address you are actually on, which is why you check the domain and the key URL, not just the green check mark. A signature does not fix a phishing problem; it makes the phishing problem visible if you look at where the key came from.

**A signature is not a reserve.** It says the service committed to an address and terms. It does not say the service can pay. Solvency, honesty and operational competence are not cryptographic properties, and no attestation should be sold as if they were.

## What the record does not cover: the payment window

The payload includes the end of the payment window, and the page is precise about what that means. The record stays a historical statement after the window closes: it says the address was issued for this order at a recorded time, and that the file has not changed since. It does not extend the window, and it is not a claim that the address accepts deposits forever. If you verify a record next month, you are verifying history, not availability. Treat the window as part of the statement, because it is inside the signature too.

## The neighbouring claim: availability

Trust pages tend to blur two different things: facts a service signs, and facts a service observes. The attestation is the first kind. The [availability feed](https://ethmixer.app/availability) is the second: five external checks publish a per-day result with a formula anyone can replay against the same inputs. Neither one proves the other, and a page that publishes both should say which is which. A signed address record says nothing about uptime; an uptime number says nothing about who issued your address.

## FAQ

**Why Ed25519 and not a wallet signature?**
The signer here is the service, not a wallet. The record is signed with an Ed25519 key published at a fixed URL, so the check does not depend on connecting a wallet or on the verifier being trustworthy. The browser tool is a convenience; the key list and the canonicalization rule are the contract.

**What happens when the signing key rotates?**
Retired keys stay published next to the active one. An old record has to keep verifying, otherwise saving the file would be pointless.

**What if I lose the JSON file?**
The order page keeps the attestation link, and the order link is the handle for the record. The file itself is small enough to keep, and it is the artifact you would hand to anyone who doubts the address.

**Does a valid signature mean the service is safe?**
No. It means one specific claim is checkable: this address and these terms were issued by that key and have not changed. The table above lists what stays outside the signature, and solvency and honesty are at the top of the list.

**Can I verify without using the site's verifier?**
Yes. Fetch the key list, canonicalize the payload with any RFC 8785 implementation, and verify the Ed25519 signature with any library. The site's verifier exists so that the check does not require writing code. The [verify.mjs](verify.mjs) file in this repository is a working reference implementation: a single Node.js file, no dependencies, that fetches the published key list and reports either valid or the reason the check failed.

## The decision rule

Before you send, ask two questions in order. Was this address issued for this order, and is it unchanged? A signed record answers both, in one file, in a few seconds. Then ask the question the signature cannot answer: what happens after the deposit, and what does the service commit to? The first answer is cryptography. The second is judgment.

If you want to run the check on a real record, open the order page, download the attestation, and [drop it on the verifier](https://ethmixer.app/verify). The [order mechanics](https://ethmixer.app/how-it-works) explain where the address and the window come from, and [what a mixer removes from the chain record](README.md) covers the wider picture.
