import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { Calculator } from './calculator';

describe('Calculator', () => {
  let fixture: ComponentFixture<Calculator>;

  async function setup(): Promise<void> {
    await TestBed.configureTestingModule({
      imports: [Calculator],
    }).compileComponents();
    fixture = TestBed.createComponent(Calculator);
    await fixture.whenStable();
  }

  function field(name: string): HTMLInputElement {
    const input = fixture.nativeElement.querySelector(`input[name="${name}"]`);
    if (!(input instanceof HTMLInputElement)) {
      throw new Error(`Campo ${name} não encontrado`);
    }
    return input;
  }

  async function type(name: string, value: string): Promise<void> {
    const input = field(name);
    input.value = value;
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
  }

  function button(label: string): HTMLButtonElement {
    const match = [...fixture.nativeElement.querySelectorAll('button')].find(
      (element) => element.textContent?.trim() === label,
    );
    if (!(match instanceof HTMLButtonElement)) {
      throw new Error(`Botão ${label} não encontrado`);
    }
    return match;
  }

  async function click(label: string): Promise<void> {
    button(label).click();
    await fixture.whenStable();
  }

  function region(): HTMLElement {
    const element = fixture.nativeElement.querySelector('[aria-label="Resultado do cálculo"]');
    if (!(element instanceof HTMLElement)) {
      throw new Error('Resultado não encontrado');
    }
    return element;
  }

  function resultText(): string {
    return (region().textContent ?? '').replaceAll('\u00a0', ' ');
  }

  it('mostra o espaço do resultado antes de calcular', async () => {
    await setup();
    expect(fixture.nativeElement.textContent).toContain('O resultado aparece aqui');
    expect(fixture.nativeElement.querySelector('[aria-label="Resultado do cálculo"]')).toBeNull();
  });

  it('calcula o salário, mostra o valor e esvazia os campos', async () => {
    await setup();
    await type('nome', 'Maria');
    await type('custoFixo', '2500');
    await click('Calcular');

    const text = resultText();
    expect(text).toContain('Olá, Maria,');
    expect(text).toContain('seu salário mensal deveria ser');
    expect(text).toMatch(/R\$\s*7\.500,00/);
    expect(text).toMatch(/R\$\s*2\.500,00/);
    expect(field('nome').value).toBe('');
    expect(field('custoFixo').value).toBe('');
    expect(document.activeElement).toBe(region());
  });

  it('usa Visitante quando o nome fica vazio ou só tem espaços', async () => {
    await setup();
    await type('custoFixo', '100');
    await click('Calcular');
    expect(resultText()).toContain('Olá, Visitante,');
    expect(resultText()).toMatch(/R\$\s*300,00/);

    await type('nome', '   ');
    await type('custoFixo', '100');
    await click('Calcular');
    expect(resultText()).toContain('Olá, Visitante,');
  });

  it('trata custo vazio como zero, sem aviso de leitura', async () => {
    await setup();
    await type('nome', 'Ana');
    await click('Calcular');

    const text = resultText();
    expect(text).toContain('Olá, Ana,');
    expect(text).toMatch(/R\$\s*0,00/);
    expect(text).not.toMatch(/não foi possível ler o custo/i);
  });

  it('trata custo zero como zero reconhecido', async () => {
    await setup();
    await type('nome', 'Ana');
    await type('custoFixo', '0');
    await click('Calcular');

    const text = resultText();
    expect(text).toMatch(/R\$\s*0,00/);
    expect(text).not.toMatch(/não foi possível ler o custo/i);
  });

  it('aceita o formato brasileiro e custo negativo', async () => {
    await setup();
    await type('nome', 'Ana');
    await type('custoFixo', '1.500,50');
    await click('Calcular');
    expect(resultText()).toMatch(/R\$\s*4\.501,50/);

    await type('nome', 'Lia');
    await type('custoFixo', '-10');
    await click('Calcular');
    const text = resultText();
    expect(text).toContain('Olá, Lia,');
    expect(text).toMatch(/-R\$\s*30,00/);
    expect(text).not.toMatch(/não foi possível ler o custo/i);
  });

  it('avisa quando o custo não é um número e usa zero', async () => {
    await setup();
    await type('nome', 'Lia');
    await type('custoFixo', 'abc');
    await click('Calcular');

    const text = resultText();
    expect(text).toContain('Olá, Lia,');
    expect(text).toMatch(/R\$\s*0,00/);
    expect(text).toMatch(/não foi possível ler o custo informado/i);
  });

  it('substitui o resultado quando a pessoa calcula de novo', async () => {
    await setup();
    await type('custoFixo', '100');
    await click('Calcular');
    expect(resultText()).toMatch(/R\$\s*300,00/);

    await type('nome', 'Maria');
    await type('custoFixo', '200');
    await click('Calcular');
    const text = resultText();
    expect(text).toContain('Olá, Maria,');
    expect(text).toMatch(/R\$\s*600,00/);
  });

  it('limpa campos e resultado e devolve o foco ao nome', async () => {
    await setup();
    await type('nome', 'Maria');
    await type('custoFixo', '80');
    await click('Calcular');
    expect(region()).toBeTruthy();

    await click('Limpar');

    expect(fixture.nativeElement.querySelector('[aria-label="Resultado do cálculo"]')).toBeNull();
    expect(fixture.nativeElement.textContent).toContain('O resultado aparece aqui');
    expect(field('nome').value).toBe('');
    expect(field('custoFixo').value).toBe('');
    expect(document.activeElement).toBe(field('nome'));
  });
});
