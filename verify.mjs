#!/usr/bin/env node
// Verify an ETHMIXER-ATTESTATION-V1 document without trusting the service.
// Usage: node verify.mjs <attestation.json | -> [--key <url-or-file>] [--json]
// Exit codes: 0 valid, 1 invalid, 2 usage or network error.
// Licensed under CC BY 4.0 — see LICENSE.

import { createPublicKey, verify as verifySignature } from 'node:crypto';
import { readFile } from 'node:fs/promises';

const DEFAULT_KEYS_URL = 'https://ethmixer.app/.well-known/ethmixer-attestation-key.json';
const DOCUMENT_TYPE = 'ETHMIXER-ATTESTATION-V1';
const KEYS_TYPE = 'ETHMIXER-ATTESTATION-KEYS-V1';
const PAYLOAD_FIELDS = [
  'order',
  'network',
  'deposit_address',
  'deposit_amount',
  'order_created_at',
  'address_recorded_at',
  'payment_window_ends_at',
];

// RFC 8785 (JCS) restricted to the types this document uses: strings, arrays
// and objects. ECMAScript JSON.stringify already emits JCS-compliant string
// escapes; the only extra rule is sorting object keys by UTF-16 code units,
// which is what the default Array.prototype.sort does.
function canonicalizeJson(value) {
  if (typeof value === 'string') return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map(canonicalizeJson).join(',')}]`;
  const keys = Object.keys(value).sort();
  return `{${keys.map((key) => `${JSON.stringify(key)}:${canonicalizeJson(value[key])}`).join(',')}}`;
}

function isAttestationDocument(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  if (value.type !== DOCUMENT_TYPE) return false;
  const payload = value.payload;
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return false;
  if (Object.keys(payload).length !== PAYLOAD_FIELDS.length) return false;
  if (!PAYLOAD_FIELDS.every((field) => typeof payload[field] === 'string')) return false;
  const signature = value.signature;
  if (!signature || typeof signature !== 'object' || Array.isArray(signature)) return false;
  return signature.alg === 'Ed25519'
    && typeof signature.kid === 'string'
    && signature.kid.length > 0
    && signature.kid.length <= 64
    && typeof signature.value === 'string'
    && signature.value.length > 0;
}

async function loadJson(source) {
  if (/^https?:\/\//i.test(source)) {
    // connection: close keeps the event loop drainable so the process can exit
    // naturally; forced process.exit() right after fetch trips a libuv
    // assertion on Windows.
    const response = await fetch(source, { headers: { accept: 'application/json', connection: 'close' } });
    if (!response.ok) throw new Error(`HTTP ${response.status} from ${source}`);
    return response.json();
  }
  const text = source === '-' ? await readFile(0, 'utf8') : await readFile(source, 'utf8');
  return JSON.parse(text);
}

function verifyDocument(document, keysDocument) {
  if (!isAttestationDocument(document)) {
    return { valid: false, kid: null, order: null, reason: 'not_an_attestation_document' };
  }
  const kid = document.signature.kid;
  const order = document.payload.order;

  if (!keysDocument || keysDocument.type !== KEYS_TYPE || !Array.isArray(keysDocument.keys)) {
    return { valid: false, kid, order, reason: 'not_a_keys_document' };
  }
  if (keysDocument.payload_type !== undefined && keysDocument.payload_type !== document.type) {
    return { valid: false, kid, order, reason: 'key_document_payload_type_mismatch' };
  }
  if (keysDocument.canonicalization !== undefined && keysDocument.canonicalization !== 'RFC8785') {
    return { valid: false, kid, order, reason: 'unsupported_canonicalization' };
  }

  const key = keysDocument.keys.find((entry) => entry && entry.kid === kid);
  if (!key) return { valid: false, kid, order, reason: 'unknown_key' };

  let valid = false;
  try {
    const publicKey = createPublicKey({
      key: { kty: 'OKP', crv: 'Ed25519', x: key.x },
      format: 'jwk',
    });
    const signature = Buffer.from(document.signature.value, 'base64url');
    valid = signature.length === 64
      && verifySignature(
        null,
        Buffer.from(canonicalizeJson(document.payload), 'utf8'),
        publicKey,
        signature,
      );
  } catch {
    valid = false;
  }
  if (!valid) return { valid: false, kid, order, reason: 'signature_mismatch' };
  return { valid: true, kid, order, reason: null, payload: document.payload };
}

function parseArgs(argv) {
  const options = { file: null, key: DEFAULT_KEYS_URL, json: false };
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];
    if (arg === '--key') {
      index += 1;
      if (index >= argv.length) throw new Error('--key requires a URL or file path.');
      options.key = argv[index];
    } else if (arg === '--json') {
      options.json = true;
    } else if (arg === '--help' || arg === '-h') {
      console.log('Usage: node verify.mjs <attestation.json | -> [--key <url-or-file>] [--json]');
      console.log(`Default key source: ${DEFAULT_KEYS_URL}`);
      console.log('Output is human-readable lines unless --json is given; exit 0 = valid, 1 = invalid, 2 = error.');
      process.exit(0);
    } else if (options.file === null) {
      options.file = arg;
    } else {
      throw new Error(`Unexpected argument: ${arg}`);
    }
  }
  if (options.file === null) throw new Error('No attestation document given.');
  return options;
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  const document = await loadJson(options.file);
  const keysDocument = await loadJson(options.key);
  const result = verifyDocument(document, keysDocument);

  if (options.json) {
    console.log(JSON.stringify(result));
  } else if (result.valid) {
    console.log(`VALID signature (kid ${result.kid}, order ${result.order})`);
    for (const field of PAYLOAD_FIELDS) console.log(`  ${field}: ${result.payload[field]}`);
  } else {
    console.log(`INVALID: ${result.reason}${result.order ? ` (order ${result.order})` : ''}`);
  }
  process.exitCode = result.valid ? 0 : 1;
}

main().catch((error) => {
  console.error(`ERROR: ${error.message}`);
  process.exitCode = 2;
});
