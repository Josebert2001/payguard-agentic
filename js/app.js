// PayGuard Account Check: the page. One page object, App.page, that the page's own forms,
// the assistant (site-actions.js) and the dialog (site.js) all use.
import { BANKS, CATEGORIES, HELP, LIMITS, RED_FLAGS, Registry, SEED_REPORTS } from "./registry.js";

/**
 * Keeps the reports the visitor adds, in this browser only.
 */
class ReportStore {
  static KEY = "payguard.reports.v1";

  /**
   * Load the visitor's own reports. Storage can be missing or blocked.
   *
   * :return: The stored reports.
   */
  static load() {
    try {
      const raw = globalThis.localStorage ? globalThis.localStorage.getItem(ReportStore.KEY) : null;
      const list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (error) {
      return [];
    }
  }

  /**
   * Save the visitor's own reports, if the browser allows it.
   *
   * :param reports: The visitor's reports.
   */
  static save(reports) {
    try {
      if (globalThis.localStorage) {
        globalThis.localStorage.setItem(ReportStore.KEY, JSON.stringify(reports));
      }
    } catch (error) {
      // Storage is full or blocked: the report stays for this visit.
    }
  }
}

/**
 * The page object.
 */
export class App {
  static page = null;

  constructor() {
    this.mine = ReportStore.load();
    this.shownCheck = null;
    this.el = (id) => document.getElementById(id);
  }

  /**
   * Every report: the demo reports and the visitor's own.
   *
   * :return: The store.
   */
  store() {
    return SEED_REPORTS.concat(this.mine);
  }

  /**
   * Bank ids, for the actions' enums.
   */
  static bankIds() {
    return BANKS.map((bank) => bank.id);
  }

  /**
   * Category ids, for the actions' enums.
   */
  static categoryIds() {
    return CATEGORIES.map((category) => category.id);
  }

  /**
   * The page's data and state as plain JSON.
   *
   * :return: Today, banks, categories, red flags, help with links, counts, the visitor's
   *   reports and the check shown on the page.
   */
  getState() {
    const today = Registry.today();
    return {
      today: today.iso,
      todayLabel: today.label,
      banks: BANKS.map((bank) => ({...bank})),
      categories: CATEGORIES.map((category) => ({...category})),
      redFlags: RED_FLAGS.map((flag) => flag.label),
      help: JSON.parse(JSON.stringify(HELP)),
      stats: Registry.stats(this.store()),
      yourReports: this.mine.map(Registry.describe),
      shownCheck: this.shownCheck ? JSON.parse(JSON.stringify(this.shownCheck)) : null,
    };
  }

  /**
   * Check an account number. Changes nothing on the page.
   */
  checkAccount(accountNumber, bank) {
    return Registry.checkAccount(this.store(), accountNumber, bank || "");
  }

  /**
   * Check an account number and show the result in the page's result panel.
   *
   * :return: {ok: true, shown} or the refusal.
   */
  showCheck(accountNumber, bank) {
    const result = this.checkAccount(accountNumber, bank);
    if (!result.ok) {
      return result;
    }
    this.el("check-error").textContent = "";
    this.shownCheck = result;
    this.renderCheck(result);
    return {ok: true, shown: result};
  }

  /**
   * Scan a message. Changes nothing on the page.
   */
  analyzeMessage(text) {
    return Registry.analyzeMessage(this.store(), text);
  }

  /**
   * Check a report without saving it.
   */
  checkReport(input) {
    return Registry.checkReport(input);
  }

  /**
   * Save a report, the same way for the page's form and the assistant.
   *
   * :param input: {bank, accountNumber, category, amountNaira?, happenedOn?, description}.
   * :return: {ok: true, receipt, check} or the refusal, with nothing changed.
   */
  submitReport(input) {
    const check = this.checkReport(input);
    if (!check.ok) {
      return check;
    }
    const report = {
      ...check.report,
      id: `PG-${String(SEED_REPORTS.length + this.mine.length + 1).padStart(4, "0")}`,
      reportedOn: Registry.today().iso,
    };
    this.mine.push(report);
    ReportStore.save(this.mine);
    this.el("report-error").textContent = "";
    this.render();
    const receipt = Registry.describe(report);
    this.el("report-receipt").textContent = `Thank you. Report ${receipt.id} on ${receipt.bank} ${receipt.accountNumber} is saved in this browser.`;
    return {ok: true, receipt: receipt, check: this.checkAccount(report.accountNumber, report.bank)};
  }

  /**
   * Build an element with text.
   */
  node(tag, text, className) {
    const element = document.createElement(tag);
    if (text !== undefined) {
      element.textContent = text;
    }
    if (className) {
      element.className = className;
    }
    return element;
  }

  /**
   * Show an account check in the result panel.
   */
  renderCheck(result) {
    const panel = this.el("check-result");
    const items = [this.node("p", `${result.verdictText} · ${result.bank} ${result.accountNumber}`, `verdict ${result.verdict}`)];
    for (const account of result.accounts) {
      const lines = [`${account.bank}: ${account.reportCount} report${account.reportCount === 1 ? "" : "s"}, ${account.totalReportedLoss} reported lost.`];
      lines.push(Object.entries(account.categories).map(([label, n]) => `${label} (${n})`).join(", "));
      if (account.lastReported) {
        lines.push(`Last reported: ${account.lastReported}.`);
      }
      items.push(this.node("p", lines.join(" ")));
    }
    if (!result.accounts.length) {
      items.push(this.node("p", result.note));
    }
    panel.replaceChildren(...items);
    panel.hidden = false;
  }

  /**
   * Show a message scan in its panel.
   */
  renderScan(result) {
    const panel = this.el("scan-result");
    const items = [this.node("p", `${result.verdictText} · risk ${result.riskScore}/100`, `verdict ${result.verdict}`)];
    if (result.reasons.length) {
      const list = this.node("ul");
      list.append(...result.reasons.map((reason) => this.node("li", reason.label)));
      items.push(list);
    }
    for (const tip of result.advice) {
      items.push(this.node("p", tip, "tip"));
    }
    if (result.note) {
      items.push(this.node("p", result.note));
    }
    panel.replaceChildren(...items);
    panel.hidden = false;
  }

  /**
   * Fill the lists and counts that change.
   */
  render() {
    const stats = Registry.stats(this.store());
    this.el("stat-accounts").textContent = String(stats.reportedAccounts);
    this.el("stat-reports").textContent = String(stats.totalReports);
    const list = this.el("your-reports");
    list.replaceChildren(...this.mine.map((report) => {
      const r = Registry.describe(report);
      return this.node("li", `${r.id} · ${r.bank} ${r.accountNumber} · ${r.category} · ${r.amount}`);
    }));
    this.el("your-reports-empty").hidden = this.mine.length > 0;
  }

  /**
   * Fill the page once: selects, red flags, help, notices, counts.
   */
  mount() {
    for (const id of ["check-bank", "report-bank"]) {
      const select = this.el(id);
      if (id === "check-bank") {
        select.append(new Option("Any bank", ""));
      } else {
        select.append(new Option("Choose a bank", ""));
      }
      for (const bank of BANKS) {
        select.append(new Option(bank.name, bank.id));
      }
    }
    const category = this.el("report-category");
    category.append(new Option("Choose a kind", ""));
    for (const item of CATEGORIES) {
      category.append(new Option(item.label, item.id));
    }
    this.el("report-description").setAttribute("maxlength", String(LIMITS.descriptionMax));
    this.el("report-date").setAttribute("max", Registry.today().iso);
    this.el("flag-list").replaceChildren(...RED_FLAGS.map((flag) => this.node("li", flag.label)));
    this.el("help-steps").replaceChildren(...HELP.steps.map((step) => this.node("li", step)));
    this.el("help-links").replaceChildren(...HELP.links.map((link) => {
      const item = this.node("li");
      const anchor = this.node("a", link.label);
      anchor.setAttribute("href", link.href);
      anchor.setAttribute("rel", "noopener");
      item.append(anchor);
      return item;
    }));
    this.el("demo-notice").textContent = HELP.demoNotice;
    this.render();
    this.el("check-form").addEventListener("submit", (event) => this.onCheck(event));
    this.el("scan-form").addEventListener("submit", (event) => this.onScan(event));
    this.el("report-form").addEventListener("submit", (event) => this.onReport(event));
  }

  /**
   * The check form's handler.
   */
  onCheck(event) {
    event.preventDefault();
    const result = this.showCheck(this.el("check-account").value, this.el("check-bank").value);
    if (!result.ok) {
      this.el("check-error").textContent = result.reason;
      this.el(result.field === "bank" ? "check-bank" : "check-account").focus();
    }
  }

  /**
   * The scan form's handler.
   */
  onScan(event) {
    event.preventDefault();
    const result = this.analyzeMessage(this.el("scan-text").value);
    if (!result.ok) {
      this.el("scan-error").textContent = result.reason;
      this.el("scan-text").focus();
      return;
    }
    this.el("scan-error").textContent = "";
    this.renderScan(result);
  }

  /**
   * The report form's handler.
   */
  onReport(event) {
    event.preventDefault();
    const fields = {
      bank: "report-bank", accountNumber: "report-account", category: "report-category",
      amountNaira: "report-amount", happenedOn: "report-date", description: "report-description",
    };
    const input = {};
    for (const [key, id] of Object.entries(fields)) {
      input[key] = this.el(id).value;
    }
    const result = this.submitReport(input);
    if (!result.ok) {
      this.el("report-error").textContent = result.reason;
      this.el(fields[result.field] || "report-description").focus();
      return;
    }
    this.el("report-form").reset();
    this.el("report-receipt").focus();
  }
}

App.page = new App();
App.page.mount();
