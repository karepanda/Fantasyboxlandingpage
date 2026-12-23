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
  it.each([
    ["", "FantasyBox"],
    ["productos", "Productos · FantasyBox"],
    ["como-funciona", "Cómo funciona · FantasyBox"],
  ])("renders /%s with its title", (path, title) => {
    open(path);
    expect(document.title).toBe(title);
    expect(screen.queryByText("Página no encontrada")).toBeNull();
  });

  it("shows the not found page", () => {
    open("nada");
    expect(screen.getByText("Página no encontrada")).toBeTruthy();
  });

  it("opens the menu, navigates and closes it", () => {
    open("");
    const toggle = screen.getByRole("button", { name: "Menú" });
    fireEvent.click(toggle);
    expect(toggle.getAttribute("aria-expanded")).toBe("true");
    fireEvent.click(screen.getByRole("link", { name: "Cómo funciona" }));
    expect(window.location.pathname.endsWith("/como-funciona")).toBe(true);
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
  });
});
