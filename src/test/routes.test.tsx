// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import i18next from "i18next";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import "../i18n/config";
import App from "../app/App";

class ObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}

beforeAll(async () => {
  vi.stubGlobal("IntersectionObserver", ObserverStub);
  vi.stubGlobal("ResizeObserver", ObserverStub);
  vi.stubGlobal("matchMedia", () => ({ matches: false, addEventListener() {}, removeEventListener() {} }));
  vi.stubGlobal("scrollTo", () => {});
  Element.prototype.scrollIntoView = () => {};
  await i18next.changeLanguage("es");
});

afterEach(cleanup);

const base = import.meta.env.BASE_URL;
const open = (path: string) => {
  window.history.pushState({}, "", base + path);
  render(<App />);
};

describe("routes", () => {
  // [path, title, page h1, section headings]
  it.each([
    ["", "FantasyBox", "FantasyBox", ["Nuestros productos", "Productos terminados"]],
    ["productos", "Productos · FantasyBox", "Nuestros productos", ["Productos terminados"]],
    ["como-funciona", "Cómo funciona · FantasyBox", "Cómo funciona", ["Gastos de envío", "Preguntas frecuentes"]],
  ])("renders /%s with its content", (path, title, h1, sections) => {
    open(path);
    expect(document.title).toBe(title);
    expect(screen.getAllByRole("heading", { level: 1 }).map((node) => node.textContent)).toEqual([h1]);
    for (const name of sections) expect(screen.getByRole("heading", { name })).toBeTruthy();
  });

  it("shows the not found page", () => {
    open("nada");
    expect(screen.getByText("Página no encontrada")).toBeTruthy();
  });

  it("opens the menu, navigates, closes it and focuses the new title", () => {
    open("");
    const toggle = screen.getByRole("button", { name: "Menú" });
    fireEvent.click(toggle);
    expect(toggle.getAttribute("aria-expanded")).toBe("true");
    fireEvent.click(screen.getByRole("link", { name: "Cómo funciona" }));
    expect(window.location.pathname.endsWith("/como-funciona")).toBe(true);
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement?.textContent).toBe("Cómo funciona");
  });

  it("returns focus to the menu button on Escape", () => {
    open("");
    const toggle = screen.getByRole("button", { name: "Menú" });
    fireEvent.click(toggle);
    screen.getByRole("link", { name: "Productos" }).focus();
    fireEvent.keyDown(document.activeElement!, { key: "Escape" });
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(toggle);
  });
});
