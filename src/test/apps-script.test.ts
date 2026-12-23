import { beforeEach, describe, expect, it, vi } from "vitest";
import source from "../../google-apps-script/Code.gs?raw";

const headers = ["Date", "Full Name", "Email", "Product Type", "Shipping Address", "City", "ZIP", "Phone", "Design", "Doubts or Comments"];
const appendRow = vi.fn();
const sendEmail = vi.fn();
const cache = new Map<string, string>();

const sheet = {
  appendRow,
  getLastColumn: () => headers.length,
  getRange: () => ({ getValues: () => [headers] }),
};

const services = {
  SpreadsheetApp: { getActiveSpreadsheet: () => ({ getSheetByName: () => sheet }) },
  CacheService: { getScriptCache: () => ({ get: (key: string) => cache.get(key) ?? null, put: (key: string, value: string) => cache.set(key, value) }) },
  MailApp: { sendEmail },
  ContentService: { MimeType: { JSON: "json" }, createTextOutput: (body: string) => ({ setMimeType: () => JSON.parse(body) }) },
  console: { log() {}, error() {} },
};

const doPost = new Function(...Object.keys(services), `${source}\nreturn doPost;`)(...Object.values(services));
const send = (data: unknown) => doPost({ postData: { contents: JSON.stringify(data) } });

const valid = {
  name: "Test Reader",
  email: "reader@example.com",
  address: "Calle Falsa 1",
  city: "Madrid",
  zip: "28001",
  phone: "600000000",
  productType: "Tote Bags",
  comments: "",
};

describe("Code.gs", () => {
  beforeEach(() => {
    appendRow.mockReset();
    sendEmail.mockReset();
    cache.clear();
  });

  it.each(["FantasyBox Classic", "FantasyBox Cozy", "BookMarks", "Tote Bags", "Knitted Sleeve", "Knitted Sleeve - Gray scale"])(
    "stores a %s request", (productType) => {
      expect(send({ ...valid, productType })).toEqual({ status: "success" });
      expect(appendRow).toHaveBeenCalledTimes(1);
    });

  it("stores formulas as text", () => {
    send({ ...valid, name: "=1+1", phone: "+34 600 000 000", comments: "@cmd" });
    const row = appendRow.mock.calls[0][0];
    expect([row[1], row[7], row[9]]).toEqual(["'=1+1", "'+34 600 000 000", "'@cmd"]);
  });

  it.each([
    ["a missing field", { name: "   " }],
    ["a bad email", { email: "nope" }],
    ["an unknown product", { productType: "Other" }],
    ["a text that is too long", { comments: "x".repeat(2001) }],
    ["a non-text value", { city: 5 }],
  ])("rejects %s", (_name, change) => {
    expect(send({ ...valid, ...change })).toEqual({ status: "error", message: "invalid_request" });
    expect(appendRow).not.toHaveBeenCalled();
  });

  it("ignores bots silently", () => {
    expect(send({ ...valid, fbExtra: "spam" })).toEqual({ status: "success" });
    expect(appendRow).not.toHaveBeenCalled();
    expect(sendEmail).not.toHaveBeenCalled();
  });

  it("limits requests per hour", () => {
    for (let i = 0; i < 30; i++) send(valid);
    expect(send(valid)).toEqual({ status: "error", message: "too_many_requests" });
    expect(appendRow).toHaveBeenCalledTimes(30);
  });

  it("hides internal errors", () => {
    appendRow.mockImplementation(() => { throw new Error("secret detail"); });
    expect(send(valid)).toEqual({ status: "error", message: "server_error" });
  });
});
