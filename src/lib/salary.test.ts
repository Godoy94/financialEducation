import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { displayName, estimateSalary, formatBrl, parseMonthlyCost } from "./salary.ts";

describe("displayName", () => {
  it("usa Visitante quando o nome fica vazio", () => {
    assert.equal(displayName(""), "Visitante");
    assert.equal(displayName("   "), "Visitante");
  });

  it("preserva o nome informado", () => {
    assert.equal(displayName("  Ana  "), "Ana");
  });
});

describe("parseMonthlyCost", () => {
  it("trata vazio como zero reconhecido", () => {
    assert.deepEqual(parseMonthlyCost(""), { value: 0, recognized: true });
    assert.deepEqual(parseMonthlyCost("   "), { value: 0, recognized: true });
  });

  it("aceita inteiros, decimal com ponto e formato brasileiro", () => {
    assert.equal(parseMonthlyCost("2500").value, 2500);
    assert.equal(parseMonthlyCost("2500.50").value, 2500.5);
    assert.equal(parseMonthlyCost("2.500").value, 2500);
    assert.equal(parseMonthlyCost("1.500,50").value, 1500.5);
    assert.equal(parseMonthlyCost("R$ 2.500,00").value, 2500);
    assert.equal(parseMonthlyCost("2,5").value, 2.5);
  });

  it("mantém números negativos", () => {
    assert.equal(parseMonthlyCost("-10").value, -10);
    assert.equal(parseMonthlyCost("-2.500,00").value, -2500);
  });

  it("zera valores que não são números", () => {
    assert.deepEqual(parseMonthlyCost("abc"), { value: 0, recognized: false });
    assert.deepEqual(parseMonthlyCost("12a"), { value: 0, recognized: false });
  });
});

describe("estimateSalary", () => {
  it("multiplica o custo fixo por três", () => {
    const result = estimateSalary("Maria", "2000");
    assert.equal(result.name, "Maria");
    assert.equal(result.monthlyCost, 2000);
    assert.equal(result.suggestedSalary, 6000);
    assert.equal(result.costRecognized, true);
  });

  it("usa Visitante e zero quando os campos vêm vazios", () => {
    const result = estimateSalary("", "");
    assert.equal(result.name, "Visitante");
    assert.equal(result.suggestedSalary, 0);
  });
});

describe("formatBrl", () => {
  it("formata em real brasileiro", () => {
    assert.match(formatBrl(7500), /R\$\s*7\.500,00/);
    assert.match(formatBrl(0), /R\$\s*0,00/);
  });
});
