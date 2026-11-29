// PayGuard risk engine, ported to the browser from github.com/Josebert2001/payguard:
//   src/domain/signals.py   -> RULES, extractEntities, lookalikeBrand, runRules
//   src/domain/scoring.py   -> score, verdict, advice
//   src/adapters/embeddings.py (local-hash-v1 features) -> similarity search
// The Db2 vector search becomes an in-browser cosine search over the same features, so
// the site needs no server. Rules decide the score; no AI call can lower it.
import { PLAYBOOKS, EXAMPLES } from "./knowledge.js";

const EMAIL_RE = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g;
const URL_RE = /\b(?:https?:\/\/)?(?:www\.)?([a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,})(?:\/[^\s]*)?/gi;
const PHONE_RE = /(?<!\d)(?:\+?234[\s-]?|0)[789][01]\d[\s-]?\d{3}[\s-]?\d{4}(?!\d)/g;
const ACCOUNT_RE = /(?<![\d+])\d{10}(?!\d)/g;
const ETH_RE = /\b0x[a-fA-F0-9]{40}\b/g;

const FREE_MAIL = new Set(["gmail.com", "yahoo.com", "outlook.com", "hotmail.com", "ymail.com", "proton.me",
  "protonmail.com", "icloud.com", "aol.com", "mail.com", "gmx.com"]);
const BRANDS = ["paypal", "amazon", "apple", "microsoft", "google", "netflix", "jumia", "konga", "opay",
  "palmpay", "moniepoint", "gtbank", "zenithbank", "firstbank", "accessbank", "kuda", "binance",
  "coinbase", "dhl", "fedex", "ups", "nipost", "facebook", "instagram", "whatsapp"];
const HOMOGLYPHS = {"0": "o", "1": "l", "3": "e", "4": "a", "5": "s", "7": "t", "8": "b", "$": "s"};

/**
 * Red-flag rules: code, label, weight, category and patterns, as in signals.py.
 */
export const RULES = [
  ["FRIENDS_FAMILY", "Wants 'Friends & Family' or gift payment (no buyer protection)", 30, "payment_method",
    [/friends?\s*(?:and|&|n)\s*family/, /\bf\s*&\s*f\b/, /personal payment/, /send (?:it )?as (?:a )?gift/, /don'?t (?:select|choose|use) goods/]],
  ["OFF_PLATFORM", "Asks to pay or talk outside the platform", 18, "off_platform",
    [/pay (?:me )?outside/, /(?:chat|talk|move|continue) (?:on|to) (?:whatsapp|telegram|signal)/, /don'?t use (?:the )?(?:app|platform|escrow)/,
      /direct (?:bank )?transfer only/, /cancel (?:the )?order and pay/, /no (?:pay on delivery|pod)\b/]],
  ["GIFT_CARD", "Payment in gift cards or vouchers", 32, "gift_card",
    [/gift ?cards?/, /itunes card/, /steam card/, /google play card/, /amazon card/, /scratch (?:the )?card/, /voucher code/]],
  ["CRYPTO_PAY", "Insists on crypto payment", 22, "crypto",
    [/\b(?:usdt|btc|bitcoin|eth|ethereum|crypto|binance pay|trc-?20)\b/]],
  ["URGENCY", "Pressure or urgency language", 12, "pressure",
    [/\burgent(?:ly)?\b/, /right now/, /within (?:\d+|one|two|24) (?:mins?|minutes|hours?)/, /last chance/, /before (?:it|the offer) expires/,
      /act (?:now|fast)/, /immediately/, /\basap\b/, /only (?:one|1|two|2) left/, /many people (?:are |dey )?(?:waiting|interested|ask)/,
      /before (?:another|other) (?:person|people|buyer)/, /pay now/, /sharp sharp/]],
  ["CREDENTIALS", "Asks for OTP, PIN, password, BVN or card details", 40, "phishing",
    [/\botp\b/, /\bpin\b/, /\bbvn\b/, /\bnin\b/, /password/, /card (?:number|details)/, /\bcvv\b/, /verification code/, /login details/, /recovery phrase/, /seed phrase/]],
  ["ADVANCE_FEE", "Upfront fee to release money, a prize, a job or a delivery", 28, "advance_fee",
    [/(?:clearance|processing|registration|release|activation|customs|delivery|transfer|unlock|training|inspection) (?:fee|charge)/,
      /pay .{0,20}to (?:receive|release|claim|unlock)/, /you (?:have )?won/, /inheritance/, /lottery/, /grant approved/, /\bagent fee\b/, /withdrawal (?:fee|tax)/]],
  ["OVERPAYMENT", "Overpayment or refund-the-difference trick", 30, "overpayment",
    [/over ?paid/, /refund (?:the )?(?:balance|difference|excess)/, /sent (?:you )?(?:extra|more)/, /mistakenly (?:sent|transferred)/, /return the extra/]],
  ["FAKE_ALERT", "Relies on screenshots or 'payment pending' alerts instead of real funds", 26, "fake_alert",
    [/screenshot (?:of )?(?:the )?(?:payment|alert|receipt|transfer)/, /payment (?:is )?pending/, /funds? (?:on|in) hold/,
      /check your (?:email|spam) for (?:the )?(?:payment|confirmation)/, /bank alert/, /reversal/]],
  ["IMPERSONATION", "Claims to be a bank, PayPal or support staff", 26, "impersonation",
    [/paypal (?:support|team|security|staff)/, /(?:bank|account) (?:officer|manager|team)/, /customer care/,
      /your account (?:has been|will be) (?:limited|suspended|locked|closed|blocked|restricted)/, /verify your account/, /unusual (?:activity|login)/]],
  ["TOO_GOOD", "Price or return looks too good to be true", 14, "too_good",
    [/\b(?:\d{2,3})% (?:off|discount)\b/, /brand new .{0,30}(?:cheap|half price)/, /half price/, /double your (?:money|investment)/,
      /guaranteed (?:profit|returns?)/, /\broi\b/, /(?:daily|weekly) returns?/]],
  ["ACCOUNT_SWITCH", "Asks you to pay into a different or third-party account", 22, "account_switch",
    [/(?:pay|send|transfer) (?:it )?(?:to|into) (?:my )?(?:other|another|second|new|brother'?s|sister'?s|wife'?s|cousin'?s|friend'?s|agent'?s|manager'?s) account/,
      /account name (?:is|will be) (?:different|not mine)/, /don'?t mind the (?:account )?name/, /use this (?:other|new) account/,
      /account name na (?:my )?\w+/, /no mind (?:am|the name)/]],
  ["REMOTE_ACCESS", "Asks you to install a remote-access app", 35, "tech_support",
    [/anydesk/, /teamviewer/, /quick ?support/, /screen ?share/]],
].map(([code, label, weight, category, patterns]) => ({code, label, weight, category, patterns}));

/**
 * Plain advice per rule code, from scoring.py's advice and the playbooks.
 */
const ADVICE = {
  FRIENDS_FAMILY: "Pay with a protected method (PayPal Goods & Services, escrow or pay on delivery).",
  CREDENTIALS: "Never share OTPs, PINs, BVN or passwords. No real seller, bank or employer will ask.",
  OFF_PLATFORM: "Keep the chat and payment on the platform; scammers move you off it to remove protection.",
  GIFT_CARD: "Real sellers do not demand gift cards or crypto. Treat it as a scam.",
  CRYPTO_PAY: "Real sellers do not demand gift cards or crypto. Treat it as a scam.",
  LOOKALIKE_DOMAIN: "Type the official website address yourself instead of clicking the link.",
  REPORTED_ACCOUNT: "Do not pay this account. Other people reported it to PayGuard.",
};

const THRESHOLDS = {strong: 0.33, weak: 0.25, report: 0.45};
const REVIEW = 35;
const BLOCK = 65;
const TOKEN = /[a-z0-9@.$₦]+/g;

/**
 * The browser port of PayGuard's screening.
 */
export class Engine {
  /**
   * local-hash-v1's features (word unigrams 1.0, bigrams 1.5, char trigrams 0.3) as a
   * sparse, normalized vector. Same features as the Python embedder, without hashing.
   *
   * :param text: The text.
   * :return: A Map of feature to weight, normalized to length 1.
   */
  static vector(text) {
    const words = String(text).toLowerCase().match(TOKEN) || [];
    const vec = new Map();
    const add = (feature, weight) => vec.set(feature, (vec.get(feature) || 0) + weight);
    words.forEach((word, i) => {
      add("w:" + word, 1.0);
      if (i + 1 < words.length) {
        add(`b:${word}_${words[i + 1]}`, 1.5);
      }
      const padded = `#${word}#`;
      for (let j = 0; j + 3 <= padded.length; j++) {
        add("c:" + padded.slice(j, j + 3), 0.3);
      }
    });
    let norm = 0;
    for (const v of vec.values()) {
      norm += v * v;
    }
    norm = Math.sqrt(norm) || 1;
    for (const [k, v] of vec) {
      vec.set(k, v / norm);
    }
    return vec;
  }

  /**
   * Cosine similarity of two normalized sparse vectors.
   */
  static cosine(a, b) {
    let sum = 0;
    const [small, large] = a.size < b.size ? [a, b] : [b, a];
    for (const [k, v] of small) {
      const w = large.get(k);
      if (w) {
        sum += v * w;
      }
    }
    return sum;
  }

  static #playbookIndex = null;
  static #exampleIndex = null;

  /**
   * Vectors for the playbooks and examples, built once.
   */
  static indexes() {
    if (!Engine.#playbookIndex) {
      Engine.#playbookIndex = PLAYBOOKS.map((p) => ({item: p, vec: Engine.vector(`${p.title}. ${p.description} Red flags: ${p.red_flags}`)}));
      Engine.#exampleIndex = EXAMPLES.map((e) => ({item: e, vec: Engine.vector(e.text)}));
    }
    return {playbooks: Engine.#playbookIndex, examples: Engine.#exampleIndex};
  }

  /**
   * The k nearest items to a vector.
   */
  static nearest(index, vec, k) {
    return index.map((row) => ({...row.item, similarity: Math.round(Engine.cosine(vec, row.vec) * 10000) / 10000}))
      .sort((a, b) => b.similarity - a.similarity).slice(0, k);
  }

  /**
   * Pull contacts out of a message, as signals.py's extract_entities does.
   *
   * :param text: The message.
   * :return: {emails, domains, phones, wallets, accounts}.
   */
  static extractEntities(text) {
    const blob = String(text || "");
    const emails = [...new Set((blob.match(EMAIL_RE) || []).map((e) => e.toLowerCase()))].sort();
    const domains = new Set();
    for (const m of blob.matchAll(URL_RE)) {
      const d = m[1].toLowerCase();
      if (m.index > 0 && blob[m.index - 1] === "@") {
        continue;
      }
      if (/^[\d.]+$/.test(d)) {
        continue;
      }
      domains.add(d);
    }
    for (const e of emails) {
      const d = e.split("@")[1];
      if (!FREE_MAIL.has(d)) {
        domains.add(d);
      }
    }
    const phones = [...new Set((blob.match(PHONE_RE) || []).map(Engine.normalizePhone))].sort();
    const wallets = [...new Set((blob.match(ETH_RE) || []).map((w) => w.toLowerCase()))].sort();
    const accounts = [...new Set(blob.match(ACCOUNT_RE) || [])].filter((a) => !phones.includes(a)).sort();
    return {emails, domains: [...domains].sort(), phones, wallets, accounts};
  }

  /**
   * "+234 803..." -> "0803...".
   */
  static normalizePhone(p) {
    const digits = p.replace(/\D/g, "");
    return digits.startsWith("234") && digits.length === 13 ? "0" + digits.slice(3) : digits;
  }

  /**
   * Levenshtein distance.
   */
  static levenshtein(a, b) {
    let prev = Array.from({length: b.length + 1}, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      for (let j = 1; j <= b.length; j++) {
        cur.push(Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] !== b[j - 1] ? 1 : 0)));
      }
      prev = cur;
    }
    return prev[b.length];
  }

  /**
   * The brand a domain imitates (paypa1-secure.com -> paypal), or null.
   */
  static lookalikeBrand(domain) {
    const labels = domain.toLowerCase().split(":")[0].split(".");
    const registrable = labels.length >= 2 ? labels[labels.length - 2] : labels[0];
    if (BRANDS.includes(registrable)) {
      return null;
    }
    const lure = ["secure", "verify", "support", "login", "account", "help", "service", "update", "team", "refund",
      "billing", "resolution", "center", "centre", "online", "pay", "ng"];
    const tokens = labels.slice(0, -1).join(".").split(/[-.]/).filter(Boolean);
    for (const token of tokens) {
      const plain = [...token].map((c) => HOMOGLYPHS[c] || c).join("");
      for (const brand of BRANDS) {
        if (brand.length < 4) {
          continue;
        }
        if (plain === brand) {
          return brand;
        }
        if (Math.abs(plain.length - brand.length) <= 1 && Engine.levenshtein(plain, brand) === 1) {
          return brand;
        }
        if (plain.startsWith(brand) && lure.includes(plain.slice(brand.length))) {
          return brand;
        }
      }
    }
    return null;
  }

  /**
   * Run the red-flag rules. A warning not to share a code ("never share your OTP with
   * anyone") is not a request for one.
   *
   * :param text: The message.
   * :return: The signals, each with code, label, weight, category and evidence.
   */
  static runRules(text) {
    const low = String(text).toLowerCase();
    const out = [];
    for (const rule of RULES) {
      let candidate = low;
      if (rule.code === "CREDENTIALS") {
        candidate = low.replace(/(?:^|(?<=[.!?;\n]))\s*(?:never|do not|don't)\s+(?:share|send|give|disclose|reveal|provide)\b[^.!?;\n]*?\b(?:with|to)\s+(?:anyone|anybody)\s*(?=[.!?;\n]|$)/g, "");
      }
      for (const pattern of rule.patterns) {
        const m = candidate.match(pattern);
        if (m) {
          out.push({source: "rule", code: rule.code, label: rule.label, weight: rule.weight, category: rule.category, evidence: m[0]});
          break;
        }
      }
    }
    return out;
  }

  /**
   * Screen a message, as RiskEngine.screen does, against the rules, the playbooks, the
   * hand-reviewed Nigerian examples and the reported accounts.
   *
   * :param text: The message.
   * :param lookupAccount: function(number) -> report count for that account number.
   * :param communityStories: Stories from reports, to find near-identical messages.
   * :return: {score, verdict, reasons, advice, entities, matchedPlaybook, matchedExample}.
   */
  static screen(text, lookupAccount, communityStories = []) {
    const entities = Engine.extractEntities(text);
    const reasons = Engine.runRules(text);
    let floor = 0;
    for (const d of [...entities.domains, ...entities.emails.map((e) => e.split("@")[1])]) {
      const brand = Engine.lookalikeBrand(d);
      if (brand) {
        reasons.push({source: "rule", code: "LOOKALIKE_DOMAIN", label: `Website imitates ${brand[0].toUpperCase() + brand.slice(1)}`, weight: 35, category: "impersonation", evidence: d});
        break;
      }
    }
    for (const number of entities.accounts) {
      const n = lookupAccount(number);
      if (n >= 3) {
        reasons.push({source: "registry", code: "REPORTED_ACCOUNT", label: `Account ${number} is blocked: ${n} reports`, weight: 70, category: "known_scammer", evidence: number});
        floor = Math.max(floor, 85);
      } else if (n > 0) {
        reasons.push({source: "registry", code: "SUSPECT_ACCOUNT", label: `Account ${number} was reported ${n} time${n === 1 ? "" : "s"}`, weight: 20 + 6 * Math.min(n, 5), category: "known_scammer", evidence: number});
      }
    }
    const vec = Engine.vector(text);
    const {playbooks, examples} = Engine.indexes();
    const matched = Engine.nearest(playbooks, vec, 3);
    const nearExamples = Engine.nearest(examples, vec, 3);
    const example = nearExamples[0];
    if (example && example.label !== "safe" && example.similarity >= THRESHOLDS.weak) {
      reasons.push({source: "similarity", code: "EXAMPLE_MATCH", label: `Matches a Nigerian scam example: ${example.label.replace(/_/g, " ")}`,
        weight: example.similarity >= THRESHOLDS.strong ? 35 : 21, category: "examples", evidence: example.text.slice(0, 180)});
    }
    const strongPlaybooks = [];
    for (const p of matched.slice(0, 2)) {
      if (p.similarity >= THRESHOLDS.weak) {
        const strength = p.similarity >= THRESHOLDS.strong ? 1.0 : 0.6;
        reasons.push({source: "similarity", code: "PATTERN_MATCH", label: `Matches known scam: ${p.title}`, weight: Math.round(p.severity * 7 * strength), category: p.category, evidence: `similarity ${p.similarity.toFixed(2)}`});
        strongPlaybooks.push(p);
      }
    }
    const close = communityStories.map((story) => Engine.cosine(vec, Engine.vector(story))).filter((s) => s >= THRESHOLDS.report);
    if (close.length) {
      reasons.push({source: "registry", code: "COMMUNITY_MATCH", label: `${close.length} community report(s) describe a near-identical message`, weight: 18, category: "community", evidence: ""});
    }
    const hard = {CREDENTIALS: 70, GIFT_CARD: 65, REMOTE_ACCESS: 65, LOOKALIKE_DOMAIN: 65};
    for (const r of reasons) {
      floor = Math.max(floor, hard[r.code] || 0);
    }
    const scamCats = new Set(["payment_method", "off_platform", "gift_card", "crypto", "phishing", "advance_fee", "overpayment", "fake_alert", "impersonation", "account_switch", "tech_support"]);
    if (reasons.some((r) => r.code === "SUSPECT_ACCOUNT") && reasons.some((r) => r.source === "rule" && scamCats.has(r.category) && r.weight >= 20)) {
      floor = Math.max(floor, 70);
    }
    const score = Engine.score(reasons, floor);
    const verdict = score >= BLOCK ? "dont_pay" : score >= REVIEW ? "careful" : "no_scam_signs";
    reasons.sort((a, b) => b.weight - a.weight);
    return {
      score: score,
      verdict: verdict,
      reasons: reasons,
      advice: Engine.advice(verdict, reasons, strongPlaybooks),
      entities: entities,
      matchedPlaybook: strongPlaybooks[0] ? {title: strongPlaybooks[0].title, advice: strongPlaybooks[0].advice} : null,
      matchedExample: example && example.similarity >= THRESHOLDS.weak ? {label: example.label, similarity: example.similarity} : null,
    };
  }

  /**
   * Per category: the strongest signal plus 40% of the next. Across categories: the two
   * strongest count fully, the rest at 60%. Never below the floor; at most 100.
   */
  static score(reasons, floor) {
    const byCat = new Map();
    for (const r of reasons) {
      if (!byCat.has(r.category)) {
        byCat.set(r.category, []);
      }
      byCat.get(r.category).push(r.weight);
    }
    const best = [];
    for (const weights of byCat.values()) {
      const ws = weights.filter((w) => w > 0).sort((a, b) => b - a);
      if (ws.length) {
        best.push(ws[0] + (ws.length > 1 ? 0.4 * ws[1] : 0));
      }
    }
    best.sort((a, b) => b - a);
    const total = best.reduce((sum, w, i) => sum + w * (i < 2 ? 1 : 0.6), 0);
    return Math.max(0, Math.max(floor, Math.min(100, Math.round(total))));
  }

  /**
   * At most four plain tips.
   */
  static advice(verdict, reasons, matched) {
    const tips = [];
    const codes = new Set(reasons.map((r) => r.code));
    for (const code of ["REPORTED_ACCOUNT", "CREDENTIALS", "FRIENDS_FAMILY", "OFF_PLATFORM", "GIFT_CARD", "CRYPTO_PAY", "LOOKALIKE_DOMAIN"]) {
      if (codes.has(code) && !tips.includes(ADVICE[code])) {
        tips.push(ADVICE[code]);
      }
    }
    if (matched[0] && verdict !== "no_scam_signs" && !tips.includes(matched[0].advice)) {
      tips.push(matched[0].advice);
    }
    if (verdict === "no_scam_signs" && !tips.length) {
      tips.push("No known red flags. Still confirm the item, the seller and delivery before paying.");
    }
    return tips.slice(0, 4);
  }
}
