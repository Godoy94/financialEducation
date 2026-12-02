import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("App", () => {
  it("mostra a página da calculadora", () => {
    render(<App />);

    expect(screen.getByRole("heading", { name: "Cálculo de educação financeira" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "Calcular" })).toBeTruthy();
    expect(screen.getByRole("heading", { name: "A regra usada aqui" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "Código no GitHub" })).toHaveProperty(
      "href",
      "https://github.com/Godoy94/financialEducation",
    );
    expect(screen.getByText(/o resultado aparece aqui/i)).toBeTruthy();
  });

  it("percorre o fluxo principal da página", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(screen.getByRole("textbox", { name: "Nome" }), "Maria");
    await user.type(screen.getByRole("textbox", { name: /custo fixo mensal/i }), "2.500,00");
    await user.click(screen.getByRole("button", { name: "Calcular" }));

    const result = screen.getByRole("region", { name: "Resultado do cálculo" });
    const text = result.textContent?.replaceAll("\u00a0", " ") ?? "";
    expect(text).toContain("Olá, Maria,");
    expect(text).toMatch(/R\$\s*7\.500,00/);

    await user.click(screen.getByRole("button", { name: "Limpar" }));
    expect(screen.queryByRole("region", { name: "Resultado do cálculo" })).toBeNull();
  });
});
