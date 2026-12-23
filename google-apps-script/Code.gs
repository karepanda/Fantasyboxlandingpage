const MAX_LENGTHS = {
  name: 120,
  email: 160,
  address: 250,
  city: 100,
  zip: 20,
  phone: 30,
  productType: 100,
  sheetName: 30,
  color: 150,
  design: 150,
  specifics: 1000,
  comments: 2000,
  readerType: 20,
  readerModel: 100,
  deviceType: 130,
};
const REQUIRED_FIELDS = ["name", "email", "address", "city", "zip", "phone", "productType"];
const PRODUCT_TYPES = ["FantasyBox Classic", "FantasyBox Cozy", "BookMarks", "Tote Bags", "Knitted Sleeve"];
const MAX_REQUESTS_PER_HOUR = 30;

function jsonResponse(body) {
  return ContentService
    .createTextOutput(JSON.stringify(body))
    .setMimeType(ContentService.MimeType.JSON);
}

function isValidRequest(data) {
  if (!data || typeof data !== "object") return false;

  const fitsLimits = Object.keys(MAX_LENGTHS).every((key) =>
    data[key] === undefined || (typeof data[key] === "string" && data[key].length <= MAX_LENGTHS[key]));
  if (!fitsLimits) return false;

  if (!REQUIRED_FIELDS.every((key) => String(data[key] || "").trim() !== "")) return false;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return false;

  return PRODUCT_TYPES.includes(data.productType) || data.productType.startsWith("Knitted Sleeve - ");
}

function isRateLimited() {
  const cache = CacheService.getScriptCache();
  const key = `requests-${Math.floor(Date.now() / 3600000)}`;
  const count = Number(cache.get(key) || 0);
  if (count >= MAX_REQUESTS_PER_HOUR) return true;
  cache.put(key, String(count + 1), 3600);
  return false;
}

// Sheets reads a leading = + - @ as a formula. The apostrophe keeps the cell as text.
function toCellText(value) {
  if (typeof value !== "string") return value;
  return /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
}

function doPost(e) {
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const data = JSON.parse(e.postData.contents);

    // Honeypot: people never see this field, bots fill it.
    if (data && data.fbExtra) return jsonResponse({ status: "success" });
    if (!isValidRequest(data)) return jsonResponse({ status: "error", message: "invalid_request" });
    if (isRateLimited()) return jsonResponse({ status: "error", message: "too_many_requests" });
    const productType = String(data.productType || "").toLowerCase();
    const requestedSheetName = String(data.sheetName || "").trim().toLowerCase();

    let sheetName = "Boxes";
    if (requestedSheetName === "tote bags" || productType.includes("tote")) {
      sheetName = "tote bags";
    } else if (productType.includes("bookmark")) {
      sheetName = "Bookmarks";
    } else if (productType.includes("sleeve")) {
      sheetName = "Sleeves";
    }

    console.log(`Routing ${data.productType} to sheet: ${sheetName}`);

    let sheet = ss.getSheetByName(sheetName);
    if (!sheet && sheetName === "tote bags") {
      sheet = ss.insertSheet(sheetName);
      sheet.appendRow([
        "Date",
        "Full Name",
        "Email",
        "Product Type",
        "Shipping Address",
        "City",
        "ZIP",
        "Phone",
        "Design",
        "Doubts or Comments",
      ]);
    }

    if (!sheet) {
      throw new Error(`Sheet not found: ${sheetName}`);
    }

    const headers = sheet
      .getRange(1, 1, 1, sheet.getLastColumn())
      .getValues()[0];

    const newRow = headers.map((header) => {
      const h = String(header).toLowerCase().trim();
      if (h.includes("date")) return new Date();
      if (h.includes("full name") || h.includes("name")) return data.name;
      if (h.includes("email")) return data.email;
      if (h.includes("product type")) return data.productType;
      if (h.includes("shipping address") || h.includes("addres")) return data.address;
      if (h.includes("city")) return data.city;
      if (h.includes("zip")) return data.zip;
      if (h.includes("phone")) return data.phone;
      if (h.includes("reader type")) return data.readerType || "";
      if (h.includes("reader model")) return data.readerModel || "";
      if (h.includes("design") || h.includes("color")) return data.design || data.color || "";
      if (h.includes("doubts") || h.includes("comments")) return data.comments;
      if (h.includes("book") || h.includes("specifics")) return data.specifics || "";
      return "";
    });

    sheet.appendRow(newRow.map(toCellText));

    try {
      MailApp.sendEmail({
        to: "fantasyboxspain@gmail.com",
        subject: `✨ New Order: ${data.productType} - ${data.name.replace(/[\r\n]+/g, " ")}`,
        body: `You just received a new request!\n\nCustomer: ${data.name}\nProduct: ${data.productType}\n\nCheck your Google Sheet for full details.`,
      });
    } catch (emailError) {
      console.log(`Email failed to send: ${emailError.toString()}`);
    }

    return jsonResponse({ status: "success" });
  } catch (error) {
    console.error(error);
    return jsonResponse({ status: "error", message: "server_error" });
  }
}
