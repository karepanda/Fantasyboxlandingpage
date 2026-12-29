// @vitest-environment jsdom
// Protects the payload contract with Google Apps Script (docs/database.md).
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import i18next from "i18next";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import "../i18n/config";
import { AestheticSection } from "@/app/components/landing";
import { ProductsSection } from "@/app/components/landing";

const fetchMock = vi.fn();
const reply = (status: string) => ({ ok: true, json: async () => ({ status }) });

class ObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}

beforeAll(async () => {
  vi.stubGlobal("IntersectionObserver", ObserverStub);
  vi.stubGlobal("ResizeObserver", ObserverStub);
  vi.stubGlobal("matchMedia", () => ({ matches: false, addEventListener() {}, removeEventListener() {} }));
  Element.prototype.scrollIntoView = () => {};
  // Spanish UI: identifiers sent to the script must still be the English ones.
  await i18next.changeLanguage("es");
});

beforeEach(() => {
  fetchMock.mockReset().mockResolvedValue(reply("success"));
  vi.stubGlobal("fetch", fetchMock);
});

afterEach(cleanup);

const customer = {
  fullName: "Test Reader",
  email: "reader@example.com",
  shippingAddress: "Calle Falsa 1",
  city: "Madrid",
  zipCode: "28001",
  phoneNumber: "600000000",
};

const basePayload = {
  name: customer.fullName,
  email: customer.email,
  address: customer.shippingAddress,
  city: customer.city,
  zip: customer.zipCode,
  phone: customer.phoneNumber,
  comments: "",
  readerType: "physical",
};

async function openForm(index: number, buttonName: string): Promise<HTMLFormElement> {
  fireEvent.click(screen.getAllByRole("button", { name: buttonName })[index]);
  await waitFor(() => expect(document.querySelector("form")).not.toBeNull());
  return document.querySelector("form") as HTMLFormElement;
}

function fill(form: HTMLFormElement, values: Record<string, string>) {
  for (const [id, value] of Object.entries(values)) {
    fireEvent.input(form.querySelector(`#${id}`) as HTMLElement, { target: { value } });
  }
}

async function sentPayload(form: HTMLFormElement) {
  fireEvent.submit(form);
  await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
  return JSON.parse(fetchMock.mock.calls[0][1].body as string);
}

const productButton = (key: string) => i18next.t(key, { ns: "products" });

describe("catalog requests", () => {
  const renderCatalog = () => render(<ProductsSection onRequestBox={() => {}} />);

  it.each([
    ["FantasyBox Classic", 0],
    ["FantasyBox Cozy", 1],
  ])("sends %s with the chosen book", async (productType, index) => {
    renderCatalog();
    const form = await openForm(index, productButton("buttonText"));
    fill(form, { ...customer, bookTitle: "Any book" });

    expect(await sentPayload(form)).toEqual({ ...basePayload, productType, color: "Black", specifics: "Any book" });
  });

  it("sends the bookmark set with its collection", async () => {
    renderCatalog();
    const form = await openForm(0, productButton("bookmarks.buttonText"));
    fill(form, customer);

    expect(await sentPayload(form)).toEqual({ ...basePayload, productType: "BookMarks", color: "Winter set" });
  });

  it("sends tote bags to their own sheet with the design", async () => {
    renderCatalog();
    const form = await openForm(0, productButton("toteBags.buttonText"));
    fill(form, customer);
    const design = "Tote 1 - En este momento prefiero estar leyendo";

    expect(await sentPayload(form)).toEqual({
      ...basePayload, productType: "Tote Bags", sheetName: "tote bags", color: design, design,
    });
  });

  it("sends a custom knitted sleeve with the device type", async () => {
    renderCatalog();
    const form = await openForm(0, productButton("sleeve.buttonText"));
    fill(form, customer);

    expect(await sentPayload(form)).toEqual({
      ...basePayload, productType: "Knitted Sleeve", color: "Black", deviceType: "physical - ",
    });
  });
});

describe("finished sleeve requests", () => {
  it.each([
    [0, "Knitted Sleeve - Gray scale", "gray, black and white", "physical"],
    [1, "Knitted Sleeve - Red and White", "Brown, Green & Natural", "physical"],
    [2, "Knitted Sleeve - Pink & Brown", "Pink & Brown", "physical"],
    [3, "Knitted Sleeve - Violet, Mint & Beige Kindle", "Violet, Mint & Beige", "electronic"],
  ])("sends finished sleeve %i", async (index, productType, color, readerType) => {
    render(<AestheticSection />);
    const form = await openForm(index, i18next.t("finishedProducts.orderButton", { ns: "aesthetic" }));
    fill(form, customer);

    expect(await sentPayload(form)).toEqual({
      ...basePayload, productType, color, readerType, deviceType: `${readerType} - `,
    });
  });

  it("asks only for shipping data and comments, without scrolling the page", async () => {
    const scroll = vi.spyOn(Element.prototype, "scrollIntoView");
    render(<AestheticSection />);
    const form = await openForm(0, i18next.t("finishedProducts.orderButton", { ns: "aesthetic" }));

    expect(form.querySelectorAll('input[type="radio"]')).toHaveLength(0);
    expect(form.querySelector("#bookTitle")).toBeNull();
    expect(form.querySelectorAll("textarea")).toHaveLength(1);
    expect(scroll).not.toHaveBeenCalled();
    scroll.mockRestore();
  });
});

describe("submission", () => {
  it("sends only once on repeated submits", async () => {
    fetchMock.mockReturnValue(new Promise(() => {}));
    render(<ProductsSection onRequestBox={() => {}} />);
    const form = await openForm(0, productButton("toteBags.buttonText"));
    fill(form, customer);
    fireEvent.submit(form);
    fireEvent.submit(form);

    await waitFor(() => expect(fetchMock).toHaveBeenCalled());
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("does not send an empty form", async () => {
    render(<ProductsSection onRequestBox={() => {}} />);
    const form = await openForm(0, productButton("toteBags.buttonText"));
    fireEvent.submit(form);

    await screen.findByText(i18next.t("fields.fullName.required", { ns: "requestForm" }));
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("server response", () => {
  async function submitTote() {
    render(<ProductsSection onRequestBox={() => {}} />);
    const form = await openForm(0, productButton("toteBags.buttonText"));
    fill(form, customer);
    fireEvent.submit(form);
  }
  const text = (key: string) => i18next.t(key, { ns: "requestForm" });

  it("shows success only when the script accepts", async () => {
    await submitTote();
    await screen.findByText(text("success.title"));
  });

  it.each([
    ["the script rejects", () => fetchMock.mockResolvedValue(reply("error"))],
    ["the network fails", () => fetchMock.mockRejectedValue(new TypeError("offline"))],
  ])("shows an error when %s", async (_name, arrange) => {
    arrange();
    vi.spyOn(console, "error").mockImplementation(() => {});
    await submitTote();
    await screen.findByText(text("errors.submit"));
    expect(screen.queryByText(text("success.title"))).toBeNull();
  });
});
