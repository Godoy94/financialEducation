import { describe, expect, it } from 'vitest';
import { displayName, estimateSalary, formatBrl, parseMonthlyCost } from './salary';

describe('displayName', () => {
  it('usa Visitante quando o nome fica vazio', () => {
    expect(displayName('')).toBe('Visitante');
    expect(displayName('   ')).toBe('Visitante');
  });

  it('preserva o nome informado', () => {
    expect(displayName('  Ana  ')).toBe('Ana');
  });
});

describe('parseMonthlyCost', () => {
  it('trata vazio como zero reconhecido', () => {
    expect(parseMonthlyCost('')).toEqual({ value: 0, recognized: true });
    expect(parseMonthlyCost('   ')).toEqual({ value: 0, recognized: true });
  });

  it('trata zero explícito como zero reconhecido', () => {
    expect(parseMonthlyCost('0')).toEqual({ value: 0, recognized: true });
    expect(parseMonthlyCost('0,00')).toEqual({ value: 0, recognized: true });
    expect(parseMonthlyCost('R$ 0,00')).toEqual({ value: 0, recognized: true });
  });

  it('aceita inteiros, decimal com ponto e formato brasileiro', () => {
    expect(parseMonthlyCost('2500').value).toBe(2500);
    expect(parseMonthlyCost('2500.50').value).toBe(2500.5);
    expect(parseMonthlyCost('2.500').value).toBe(2500);
    expect(parseMonthlyCost('1.500,50').value).toBe(1500.5);
    expect(parseMonthlyCost('R$ 2.500,00').value).toBe(2500);
    expect(parseMonthlyCost('2,5').value).toBe(2.5);
  });

  it('mantém números negativos', () => {
    expect(parseMonthlyCost('-10').value).toBe(-10);
    expect(parseMonthlyCost('-2.500,00').value).toBe(-2500);
    expect(parseMonthlyCost('-2500.50').value).toBe(-2500.5);
  });

  it('zera valores que não são números', () => {
    expect(parseMonthlyCost('abc')).toEqual({ value: 0, recognized: false });
    expect(parseMonthlyCost('12a')).toEqual({ value: 0, recognized: false });
    expect(parseMonthlyCost('-')).toEqual({ value: 0, recognized: false });
    expect(parseMonthlyCost('R$')).toEqual({ value: 0, recognized: false });
  });
});

describe('estimateSalary', () => {
  it('multiplica o custo fixo por três', () => {
    const result = estimateSalary('Maria', '2000');
    expect(result.name).toBe('Maria');
    expect(result.monthlyCost).toBe(2000);
    expect(result.suggestedSalary).toBe(6000);
    expect(result.costRecognized).toBe(true);
  });

  it('usa Visitante e zero quando os campos vêm vazios', () => {
    const result = estimateSalary('', '');
    expect(result.name).toBe('Visitante');
    expect(result.monthlyCost).toBe(0);
    expect(result.suggestedSalary).toBe(0);
    expect(result.costRecognized).toBe(true);
  });

  it('mantém o salário em zero quando o custo é zero', () => {
    const result = estimateSalary('Ana', '0');
    expect(result.name).toBe('Ana');
    expect(result.suggestedSalary).toBe(0);
    expect(result.costRecognized).toBe(true);
  });

  it('multiplica custo negativo por três', () => {
    const result = estimateSalary('Lia', '-10');
    expect(result.monthlyCost).toBe(-10);
    expect(result.suggestedSalary).toBe(-30);
    expect(result.costRecognized).toBe(true);
  });

  it('zera o salário quando o custo não é um número', () => {
    const result = estimateSalary('Lia', 'abc');
    expect(result.monthlyCost).toBe(0);
    expect(result.suggestedSalary).toBe(0);
    expect(result.costRecognized).toBe(false);
  });
});

describe('formatBrl', () => {
  it('formata em real brasileiro', () => {
    expect(formatBrl(7500).replaceAll('\u00a0', ' ')).toMatch(/R\$\s*7\.500,00/);
    expect(formatBrl(0).replaceAll('\u00a0', ' ')).toMatch(/R\$\s*0,00/);
    expect(formatBrl(-30).replaceAll('\u00a0', ' ')).toMatch(/-R\$\s*30,00/);
  });

  it('trata valor inválido como zero', () => {
    expect(formatBrl(Number.NaN).replaceAll('\u00a0', ' ')).toMatch(/R\$\s*0,00/);
  });
});
