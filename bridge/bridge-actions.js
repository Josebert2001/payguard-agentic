// The reads PayGuard shares with other agent sites, through its action bridge.
// When another site's assistant (a marketplace, say) calls PayGuard's network, the bridge
// loads this file in a hidden frame on PayGuard's origin. It uses the registry with the
// published reports only: never a visitor's own reports, and never the page.
import { BANKS, CATEGORIES, HELP, RED_FLAGS, Registry, SEED_REPORTS } from "../js/registry.js";

/**
 * Shares PayGuard's account check, message scan and public facts with every agent site.
 * Each read returns only what the public page shows anyone, so callerOrigins is "*".
 */
class BridgeActions {
  static EVERY_SITE = ["*"];

  static registerActions(actions) {
    actions.register(BridgeActions.readState());
    actions.register(BridgeActions.checkAccount());
    actions.register(BridgeActions.scanMessage());
  }

  /**
   * A fresh store: the published reports, as a fresh page shows them.
   */
  static store() {
    return SEED_REPORTS.slice();
  }

  static readState() {
    return {
      name: "get_site_state",
      description: "Read today's date, the banks and scam categories, the red flags the scanner knows, what to do after paying a scammer (with links), the demo notice and report counts. Changes nothing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.EVERY_SITE,
      inputSchema: {type: "object", properties: {}, additionalProperties: false},
      execute: () => {
        const today = Registry.today();
        return {
          today: today.iso,
          todayLabel: today.label,
          banks: BANKS.map((bank) => ({...bank})),
          categories: CATEGORIES.map((category) => ({...category})),
          redFlags: RED_FLAGS.map((flag) => flag.label),
          help: JSON.parse(JSON.stringify(HELP)),
          stats: Registry.stats(BridgeActions.store()),
          site: new URL("../index.html", import.meta.url).href,
        };
      },
    };
  }

  static checkAccount() {
    return {
      name: "check_account",
      description: "Check a bank account number against PayGuard's scam reports. Returns the verdict (no_reports, caution, high_risk), report counts by kind, reported losses, dates and recent stories, per bank. Changes nothing. No reports does not mean safe: always say so.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.EVERY_SITE,
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["accountNumber"],
        properties: {
          accountNumber: {type: "string", minLength: 1, maxLength: 14, description: "The 10-digit account number."},
          bank: {type: "string", enum: BANKS.map((bank) => bank.id), description: "Bank id, if known. Leave out to search every bank."},
        },
      },
      execute: (args) => Registry.checkAccount(BridgeActions.store(), args.accountNumber, args.bank || ""),
    };
  }

  static scanMessage() {
    return {
      name: "scan_message",
      description: "Scan a seller's chat, SMS or email with PayGuard's engine. Returns the verdict (dont_pay, careful, no_scam_signs), a 0-100 risk score, reasons, advice and any account numbers found with their checks. Changes nothing. Pass the message word for word.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.EVERY_SITE,
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["message"],
        properties: {
          message: {type: "string", minLength: 1, maxLength: 4000, description: "The message, exactly as given."},
        },
      },
      execute: (args) => Registry.analyzeMessage(BridgeActions.store(), args.message),
    };
  }
}

export const registerActions = BridgeActions.registerActions;
