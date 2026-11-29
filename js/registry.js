// PayGuard registry: the site's data and business rules, with no page code.
// The page (js/app.js) and the bridge (bridge/bridge-actions.js) both use this module,
// so the assistant, other agent sites and the page's own forms follow one set of rules.
import { Engine, RULES } from "./engine.js";

/**
 * The red flags the scanner knows, for the page and the read actions.
 */
export const RED_FLAGS = RULES.map((rule) => ({code: rule.code, label: rule.label}));

/**
 * Banks and fintechs a visitor can pick. The id is what forms and actions take.
 */
export const BANKS = [
  {id: "access", name: "Access Bank"},
  {id: "ecobank", name: "Ecobank"},
  {id: "fcmb", name: "FCMB"},
  {id: "fidelity", name: "Fidelity Bank"},
  {id: "firstbank", name: "First Bank"},
  {id: "gtbank", name: "GTBank"},
  {id: "keystone", name: "Keystone Bank"},
  {id: "kuda", name: "Kuda"},
  {id: "moniepoint", name: "Moniepoint"},
  {id: "opay", name: "OPay"},
  {id: "palmpay", name: "PalmPay"},
  {id: "polaris", name: "Polaris Bank"},
  {id: "stanbic", name: "Stanbic IBTC"},
  {id: "sterling", name: "Sterling Bank"},
  {id: "uba", name: "UBA"},
  {id: "union", name: "Union Bank"},
  {id: "wema", name: "Wema Bank"},
  {id: "zenith", name: "Zenith Bank"},
];

/**
 * Kinds of scam a report can name.
 */
export const CATEGORIES = [
  {id: "fake_seller", label: "Fake online seller"},
  {id: "fake_job", label: "Fake job or registration fee"},
  {id: "investment", label: "Investment or crypto doubling"},
  {id: "impersonation", label: "Impersonation (bank, family, official)"},
  {id: "rental", label: "Fake landlord or agent"},
  {id: "loan", label: "Advance-fee loan"},
  {id: "romance", label: "Romance scam"},
  {id: "other", label: "Other"},
];

/**
 * Demo reports that ship with the site. The account numbers start with 0000 so they
 * cannot be mistaken for real accounts. They are sample data, not real reports.
 */
export const SEED_REPORTS = [
  {id: "PG-0001", bank: "opay", accountNumber: "0000012345", category: "fake_seller", amountNaira: 85000, happenedOn: "2026-09-02", description: "Sold an iPhone on Instagram, asked for full payment first, then blocked me."},
  {id: "PG-0002", bank: "opay", accountNumber: "0000012345", category: "fake_seller", amountNaira: 120000, happenedOn: "2026-09-21", description: "Laptop seller on WhatsApp. After payment he asked for a 'delivery fee', then disappeared."},
  {id: "PG-0003", bank: "opay", accountNumber: "0000012345", category: "fake_seller", amountNaira: 64000, happenedOn: "2026-10-11", description: "Phone at half price. Account name did not match the seller's name."},
  {id: "PG-0004", bank: "opay", accountNumber: "0000012345", category: "fake_seller", amountNaira: 230000, happenedOn: "2026-11-05", description: "Sent a fake payment alert screenshot to rush me. Never delivered."},
  {id: "PG-0005", bank: "moniepoint", accountNumber: "0000445566", category: "fake_job", amountNaira: 15000, happenedOn: "2026-08-30", description: "Job offer needed a 'registration and uniform fee' before resumption."},
  {id: "PG-0006", bank: "moniepoint", accountNumber: "0000445566", category: "fake_job", amountNaira: 20000, happenedOn: "2026-10-03", description: "Same oil company job post on Facebook. Fee paid, no job, number switched off."},
  {id: "PG-0007", bank: "moniepoint", accountNumber: "0000445566", category: "fake_job", amountNaira: 15000, happenedOn: "2026-11-14", description: "Asked for training fee and my BVN for 'onboarding'."},
  {id: "PG-0008", bank: "gtbank", accountNumber: "0000990011", category: "investment", amountNaira: 500000, happenedOn: "2026-07-19", description: "Promised to double my money in 7 days on a crypto platform."},
  {id: "PG-0009", bank: "gtbank", accountNumber: "0000990011", category: "investment", amountNaira: 250000, happenedOn: "2026-10-27", description: "Paid small returns at first, then asked for a 'withdrawal tax'."},
  {id: "PG-0010", bank: "palmpay", accountNumber: "0000778899", category: "impersonation", amountNaira: 40000, happenedOn: "2026-11-01", description: "Pretended to be my cousin on a new number, said his account was restricted."},
  {id: "PG-0011", bank: "kuda", accountNumber: "0000223344", category: "rental", amountNaira: 350000, happenedOn: "2026-10-18", description: "Agent collected inspection and rent for a flat in Uyo he did not own."},
];

/**
 * Where to get help. Rendered on the page and returned by the read actions.
 */
export const HELP = {
  steps: [
    "Call your bank's fraud line at once and ask them to block the receiving account.",
    "Keep every screenshot, chat and the transfer receipt.",
    "Report to the EFCC online.",
    "Report the account here so the next person is warned.",
  ],
  links: [
    {label: "EFCC (Economic and Financial Crimes Commission)", href: "https://www.efcc.gov.ng/"},
  ],
  demoNotice: "This is a demo. The reports that ship with it are sample data on made-up account numbers that start with 0000. Reports you add are kept only in this browser.",
  noReportsNote: "No reports does not mean an account is safe. New scam accounts have no reports yet.",
};

/**
 * Reasons and limits for a report, in one place for the page, the actions and the dialog.
 */
export const LIMITS = {
  descriptionMin: 10,
  descriptionMax: 500,
  amountMax: 100000000,
};

/**
 * Pure business rules over a store of reports. A store is a plain array of reports.
 */
export class Registry {
  /**
   * The clock. Tests replace it to pin today's date.
   *
   * :return: The current date.
   */
  static now() {
    return new Date();
  }

  /**
   * Today's date in the visitor's time zone, as YYYY-MM-DD and with its weekday.
   *
   * :return: {iso, label}.
   */
  static today() {
    const date = Registry.now();
    const iso = [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, "0"),
      String(date.getDate()).padStart(2, "0"),
    ].join("-");
    return {iso: iso, label: Registry.dateLabel(iso)};
  }

  /**
   * A YYYY-MM-DD date with its weekday, such as "Sun, Nov 29, 2026".
   *
   * :param iso: The date.
   * :return: The label.
   */
  static dateLabel(iso) {
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString("en-US", {
      timeZone: "UTC", weekday: "short", month: "short", day: "numeric", year: "numeric",
    });
  }

  /**
   * Format naira as the page shows it, such as "₦85,000".
   *
   * :param amount: Whole naira.
   * :return: The text.
   */
  static naira(amount) {
    return "₦" + String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  /**
   * Find a bank by id.
   *
   * :param id: The bank id.
   * :return: The bank, or undefined.
   */
  static bank(id) {
    return BANKS.find((bank) => bank.id === id);
  }

  /**
   * Find a category by id.
   *
   * :param id: The category id.
   * :return: The category, or undefined.
   */
  static category(id) {
    return CATEGORIES.find((category) => category.id === id);
  }

  /**
   * Keep only the digits of an account number, so "000 011 2233" works.
   *
   * :param text: What the visitor typed.
   * :return: The digits.
   */
  static digits(text) {
    return String(text || "").replace(/[\s-]/g, "");
  }

  /**
   * Check an account number against the reports.
   *
   * :param store: The reports.
   * :param accountNumber: A 10-digit NUBAN account number; spaces and dashes are ignored.
   * :param bankId: A bank id, or empty to search every bank.
   * :return: {ok: false, reason, field} or {ok: true, ...} with one entry per bank that has
   *   reports, the verdict and the note that no reports does not mean safe.
   */
  static checkAccount(store, accountNumber, bankId) {
    const number = Registry.digits(accountNumber);
    if (!/^\d{10}$/.test(number)) {
      return {ok: false, reason: "An account number has exactly 10 digits.", field: "accountNumber"};
    }
    if (bankId && !Registry.bank(bankId)) {
      return {ok: false, reason: "Pick a bank from the list.", field: "bank"};
    }
    const matches = store.filter((report) => report.accountNumber === number && (!bankId || report.bank === bankId));
    const byBank = new Map();
    for (const report of matches) {
      if (!byBank.has(report.bank)) {
        byBank.set(report.bank, []);
      }
      byBank.get(report.bank).push(report);
    }
    const accounts = [];
    for (const [bank, reports] of byBank) {
      accounts.push(Registry.summarize(bank, number, reports));
    }
    accounts.sort((a, b) => b.reportCount - a.reportCount);
    const top = accounts[0];
    return {
      ok: true,
      accountNumber: number,
      bank: bankId ? Registry.bank(bankId).name : "Any bank",
      verdict: top ? top.verdict : "no_reports",
      verdictText: top ? top.verdictText : "No reports",
      accounts: accounts,
      note: HELP.noReportsNote,
    };
  }

  /**
   * Summarize the reports on one bank account.
   *
   * :param bank: The bank id.
   * :param number: The account number.
   * :param reports: Its reports.
   * :return: The summary with verdict, counts by category, dates and amounts.
   */
  static summarize(bank, number, reports) {
    const count = reports.length;
    const verdict = count >= 3 ? "high_risk" : "caution";
    const categories = {};
    let total = 0;
    const dates = [];
    for (const report of reports) {
      const label = Registry.category(report.category).label;
      categories[label] = (categories[label] || 0) + 1;
      total += report.amountNaira || 0;
      if (report.happenedOn) {
        dates.push(report.happenedOn);
      }
    }
    dates.sort();
    return {
      bank: Registry.bank(bank).name,
      bankId: bank,
      accountNumber: number,
      reportCount: count,
      verdict: verdict,
      verdictText: verdict === "high_risk" ? "High risk: do not pay" : "Caution: reported before",
      categories: categories,
      totalReportedLoss: Registry.naira(total),
      firstReported: dates.length ? Registry.dateLabel(dates[0]) : null,
      lastReported: dates.length ? Registry.dateLabel(dates[dates.length - 1]) : null,
      stories: reports.slice(-3).map((report) => report.description),
    };
  }

  /**
   * Scan a message, such as a seller's chat, with PayGuard's engine: red-flag rules,
   * look-alike websites, the scam playbooks, the hand-reviewed Nigerian examples and the
   * reported accounts.
   *
   * :param store: The reports.
   * :param text: The message.
   * :return: {ok: false, reason, field} or {ok: true, verdict, verdictText, score, reasons, advice, accounts}.
   */
  static analyzeMessage(store, text) {
    const message = String(text || "").trim();
    if (message.length < 5) {
      return {ok: false, reason: "Paste the message you want checked.", field: "message"};
    }
    if (message.length > 4000) {
      return {ok: false, reason: "Paste at most 4000 characters.", field: "message"};
    }
    const count = (number) => store.filter((report) => report.accountNumber === number).length;
    const result = Engine.screen(message, count, store.map((report) => report.description));
    const verdictText = {
      dont_pay: "Don't pay",
      careful: "Be careful",
      no_scam_signs: "No scam signs found",
    }[result.verdict];
    return {
      ok: true,
      verdict: result.verdict,
      verdictText: verdictText,
      riskScore: result.score,
      reasons: result.reasons.slice(0, 6).map((r) => ({label: r.label, evidence: r.evidence})),
      advice: result.advice,
      matchedScam: result.matchedPlaybook ? result.matchedPlaybook.title : null,
      found: {
        accountNumbers: result.entities.accounts,
        phones: result.entities.phones,
        websites: result.entities.domains,
        emails: result.entities.emails,
      },
      accounts: result.entities.accounts.map((number) => Registry.checkAccount(store, number, "")),
      note: result.verdict === "no_scam_signs" ? "The scanner looks for known patterns only. It cannot prove a message is safe." : "",
    };
  }

  /**
   * Check a new report without saving it.
   *
   * :param input: {bank, accountNumber, category, amountNaira?, happenedOn?, description}.
   * :return: {ok: false, reason, field} or {ok: true, report} with the cleaned report.
   */
  static checkReport(input) {
    const bank = Registry.bank(input.bank);
    if (!bank) {
      return {ok: false, reason: "Pick the bank of the account you paid.", field: "bank"};
    }
    const number = Registry.digits(input.accountNumber);
    if (!/^\d{10}$/.test(number)) {
      return {ok: false, reason: "An account number has exactly 10 digits.", field: "accountNumber"};
    }
    const category = Registry.category(input.category);
    if (!category) {
      return {ok: false, reason: "Pick what kind of scam it was.", field: "category"};
    }
    let amount = null;
    if (input.amountNaira !== undefined && input.amountNaira !== null && input.amountNaira !== "") {
      amount = Number(input.amountNaira);
      if (!Number.isInteger(amount) || amount < 0 || amount > LIMITS.amountMax) {
        return {ok: false, reason: `The amount is whole naira from 0 to ${Registry.naira(LIMITS.amountMax)}.`, field: "amountNaira"};
      }
    }
    let happenedOn = null;
    if (input.happenedOn) {
      happenedOn = String(input.happenedOn).trim();
      if (!/^\d{4}-\d{2}-\d{2}$/.test(happenedOn) || Number.isNaN(Date.parse(happenedOn))) {
        return {ok: false, reason: "Give the date as YYYY-MM-DD.", field: "happenedOn"};
      }
      if (happenedOn > Registry.today().iso) {
        return {ok: false, reason: "The date cannot be in the future.", field: "happenedOn"};
      }
    }
    const description = String(input.description || "").trim().replace(/\s+/g, " ");
    if (description.length < LIMITS.descriptionMin) {
      return {ok: false, reason: `Describe what happened in at least ${LIMITS.descriptionMin} characters.`, field: "description"};
    }
    if (description.length > LIMITS.descriptionMax) {
      return {ok: false, reason: `Keep the description under ${LIMITS.descriptionMax} characters.`, field: "description"};
    }
    return {
      ok: true,
      report: {
        bank: bank.id,
        accountNumber: number,
        category: category.id,
        amountNaira: amount,
        happenedOn: happenedOn,
        description: description,
      },
      bankName: bank.name,
      categoryLabel: category.label,
      amountText: amount === null ? "Not given" : Registry.naira(amount),
      dateText: happenedOn ? Registry.dateLabel(happenedOn) : "Not given",
    };
  }

  /**
   * Describe a stored report as the page and the actions show it.
   *
   * :param report: A stored report.
   * :return: The readable report.
   */
  static describe(report) {
    return {
      id: report.id,
      bank: Registry.bank(report.bank).name,
      accountNumber: report.accountNumber,
      category: Registry.category(report.category).label,
      amount: report.amountNaira === null ? "Not given" : Registry.naira(report.amountNaira),
      happenedOn: report.happenedOn ? Registry.dateLabel(report.happenedOn) : "Not given",
      description: report.description,
      reportedOn: Registry.dateLabel(report.reportedOn),
    };
  }

  /**
   * Counts for the page's header.
   *
   * :param store: The reports.
   * :return: {reportedAccounts, totalReports}.
   */
  static stats(store) {
    const keys = new Set(store.map((report) => `${report.bank}:${report.accountNumber}`));
    return {reportedAccounts: keys.size, totalReports: store.length};
  }
}
