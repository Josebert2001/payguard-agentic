// Registers PayGuard's operations with the agent runtime. Each one wraps the method the
// page's own forms call on App.page; the rules live in js/registry.js and js/engine.js.
// agent-manifest.json loads this module through "actions.module".
import { App } from "./js/app.js";

const ACCOUNT = {
  type: "string",
  minLength: 1,
  maxLength: 14,
  description: "The 10-digit account number the visitor gave. Spaces and dashes are fine.",
};

/**
 * PayGuard's site actions.
 */
class SiteActions {
  /**
   * Register every action.
   *
   * :param actions: The runtime registry facade with a register(definition) method.
   */
  static registerActions(actions) {
    actions.register(SiteActions.readState());
    actions.register(SiteActions.checkAccount());
    actions.register(SiteActions.scanMessage());
    actions.register(SiteActions.showCheck());
    actions.register(SiteActions.submitReport());
  }

  static readState() {
    return {
      name: "get_site_state",
      description: "Read today's date, the banks and scam categories reports use, the red flags the scanner knows, what to do after paying a scammer (with links), the demo notice, report counts, the visitor's own reports and the check shown on the page. Call it before answering about these, and again in each turn that needs it.",
      effect: "read",
      inputSchema: {type: "object", properties: {}, additionalProperties: false},
      execute: () => App.page.getState(),
    };
  }

  static checkAccount() {
    return {
      name: "check_account",
      description: "Check a bank account number against PayGuard's scam reports. Returns the verdict (no_reports, caution, high_risk), report counts by kind, reported losses, dates and recent stories, per bank. Changes nothing. Call it whenever the visitor gives an account number they may pay. No reports does not mean safe: always say so.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["accountNumber"],
        properties: {
          accountNumber: ACCOUNT,
          bank: {type: "string", enum: App.bankIds(), description: "Bank id from website_get_site_state, if the visitor named the bank. Leave out to search every bank."},
        },
      },
      execute: (args) => App.page.checkAccount(args.accountNumber, args.bank),
    };
  }

  static scanMessage() {
    return {
      name: "scan_message",
      description: "Scan a seller's chat, SMS or email, as the visitor pasted it, with PayGuard's engine: red-flag rules, look-alike websites, known scam playbooks, Nigerian scam examples and reported accounts. Returns the verdict (dont_pay, careful, no_scam_signs), a 0-100 risk score, reasons, advice and any account numbers found with their checks. Changes nothing. Pass the visitor's message word for word.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["message"],
        properties: {
          message: {type: "string", minLength: 1, maxLength: 4000, description: "The message, exactly as the visitor gave it."},
        },
      },
      execute: (args) => App.page.analyzeMessage(args.message),
    };
  }

  static showCheck() {
    return {
      name: "show_check",
      description: "Call it only when the visitor asks to see a check on the page. Checks an account number and shows the result in the page's 'Check an account number' panel, replacing what it showed. Returns the result, or ok false with a reason.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["accountNumber"],
        properties: {
          accountNumber: ACCOUNT,
          bank: {type: "string", enum: App.bankIds(), description: "Bank id from website_get_site_state, if known."},
        },
      },
      execute: (args) => App.page.showCheck(args.accountNumber, args.bank),
    };
  }

  static submitReport() {
    return {
      name: "submit_report",
      description: "Save a scam report on an account, so other people are warned. First ask for the bank, the account number, the kind of scam and what happened; amount and date are optional. Read the bank and category ids from website_get_site_state in the same turn. Never put the visitor's name, phone or other personal details in the description. The browser asks the visitor to confirm. Reports stay in this browser in the demo. Returns the receipt and the account's new check.",
      effect: "irreversible",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["bank", "accountNumber", "category", "description"],
        properties: {
          bank: {type: "string", enum: App.bankIds(), description: "Bank id from website_get_site_state."},
          accountNumber: ACCOUNT,
          category: {type: "string", enum: App.categoryIds(), description: "Category id from website_get_site_state."},
          amountNaira: {type: "integer", minimum: 0, maximum: 100000000, description: "Naira lost, if the visitor said."},
          happenedOn: {type: "string", maxLength: 10, description: "Date it happened, YYYY-MM-DD, if the visitor said. Not after today."},
          description: {type: "string", minLength: 1, maxLength: 500, description: "What happened, in the visitor's words, without personal details."},
        },
      },
      execute: (args) => App.page.submitReport(args),
    };
  }
}

export const registerActions = SiteActions.registerActions;
