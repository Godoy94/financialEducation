import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Calculator } from "./Calculator";

function nameField() {
  return screen.getByRole("textbox", { name: "Nome" });
}

function costField() {
  return screen.getByRole("textbox", { name: /custo fixo mensal/i });
}

function resultRegion() {
  return screen.getByRole("region", { name: "Resultado do cálculo" });
}

function expectGreeting(name: string, amount: RegExp) {
  const result = resultRegion();
  const text = result.textContent?.replaceAll("\u00a0", " ") ?? "";
  expect(text).toContain(`Olá, ${name},`);
  expect(text).toContain("seu salário mensal deveria ser");
  expect(text).toMatch(amount);
  return text;
}

describe("Calculator", () => {
  it("mostra o espaço do resultado antes de calcular", () => {
    render(<Calculator />);
    expect(screen.getByText(/o resultado aparece aqui/i)).toBeTruthy();
    expect(screen.queryByRole("region", { name: "Resultado do cálculo" })).toBeNull();
  });

  it("calcula o salário, mostra o valor e esvazia os campos", async () => {
    const user = userEvent.setup();
    render(<Calculator />);

    await user.type(nameField(), "Maria");
    await user.type(costField(), "2500");
    await user.click(screen.getByRole("button", { name: "Calcular" }));

    expectGreeting("Maria", /R\$\s*7\.500,00/);
    expect(resultRegion().textContent?.replaceAll("\u00a0", " ")).toMatch(/R\$\s*2\.500,00/);
    expect(nameField()).toHaveProperty("value", "");
    expect(costField()).toHaveProperty("value", "");
    expect(document.activeElement).toBe(resultRegion());
  });

  it("usa Visitante quando o nome fica vazio ou só tem espaços", async () => {
    const user = userEvent.setup();
    render(<Calculator />);

    await user.type(costField(), "100");
    await user.click(screen.getByRole("button", { name: "Calcular" }));
    expectGreeting("Visitante", /R\$\s*300,00/);

    await user.type(nameField(), "   ");
    await user.type(costField(), "100");
    await user.click(screen.getByRole("button", { name: "Calcular" }));
    expectGreeting("Visitante", /R\$\s*300,00/);
  });

  it("trata custo vazio como zero, sem aviso de leitura", async () => {
    const user = userEvent.setup();
    render(<Calculator />);

    await user.type(nameField(), "Ana");
    await user.click(screen.getByRole("button", { name: "Calcular" }));

    const text = expectGreeting("Ana", /R\$\s*0,00/);
    expect(text).not.toMatch(/não foi possível ler o custo/i);
    expect(screen.queryByRole("note")).toBeNull();
  });

  it("trata custo zero como zero reconhecido", async () => {
    const user = userEvent.setup();
    render(<Calculator />);

    await user.type(nameField(), "Ana");
    await user.type(costField(), "0");
    await user.click(screen.getByRole("button", { name: "Calcular" }));

    expectGreeting("Ana", /R\$\s*0,00/);
    expect(screen.queryByRole("note")).toBeNull();
  });

  it("aceita o formato brasileiro e custo negativo", async () => {
    const user = userEvent.setup();
    render(<Calculator />);

    await user.type(nameField(), "Ana");
    await user.type(costField(), "1.500,50");
    await user.click(screen.getByRole("button", { name: "Calcular" }));
    expectGreeting("Ana", /R\$\s*4\.501,50/);

    await user.type(nameField(), "Lia");
    await user.type(costField(), "-10");
    await user.click(screen.getByRole("button", { name: "Calcular" }));
    expectGreeting("Lia", /-R\$\s*30,00/);
    expect(screen.queryByRole("note")).toBeNull();
  });

  it("avisa quando o custo não é um número e usa zero", async () => {
    const user = userEvent.setup();
    render(<Calculator />);

    await user.type(nameField(), "Lia");
    await user.type(costField(), "abc");
    await user.click(screen.getByRole("button", { name: "Calcular" }));

    const text = expectGreeting("Lia", /R\$\s*0,00/);
    expect(text).toMatch(/não foi possível ler o custo informado/i);
    expect(screen.getByRole("note").textContent?.replaceAll("\u00a0", " ")).toMatch(/R\$\s*0,00/);
  });

  it("substitui o resultado quando a pessoa calcula de novo", async () => {
    const user = userEvent.setup();
    render(<Calculator />);

    await user.type(costField(), "100");
    await user.click(screen.getByRole("button", { name: "Calcular" }));
    expectGreeting("Visitante", /R\$\s*300,00/);

    await user.type(nameField(), "Maria");
    await user.type(costField(), "200");
    await user.click(screen.getByRole("button", { name: "Calcular" }));
    expectGreeting("Maria", /R\$\s*600,00/);
  });

  it("limpa campos e resultado e devolve o foco ao nome", async () => {
    const user = userEvent.setup();
    render(<Calculator />);

    await user.type(nameField(), "Maria");
    await user.type(costField(), "80");
    await user.click(screen.getByRole("button", { name: "Calcular" }));
    expect(resultRegion()).toBeTruthy();

    await user.click(screen.getByRole("button", { name: "Limpar" }));

    expect(screen.queryByRole("region", { name: "Resultado do cálculo" })).toBeNull();
    expect(screen.getByText(/o resultado aparece aqui/i)).toBeTruthy();
    expect(nameField()).toHaveProperty("value", "");
    expect(costField()).toHaveProperty("value", "");
    expect(document.activeElement).toBe(nameField());
  });
});
