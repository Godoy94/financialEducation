import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { App } from './app';

describe('App', () => {
  let fixture: ComponentFixture<App>;

  async function setup(): Promise<void> {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
    fixture = TestBed.createComponent(App);
    await fixture.whenStable();
  }

  it('mostra a página da calculadora', async () => {
    await setup();
    const text = fixture.nativeElement.textContent ?? '';
    expect(text).toContain('Cálculo de educação financeira');
    expect(text).toContain('Calcular');
    expect(text).toContain('A regra usada aqui');
    expect(text).toContain('O resultado aparece aqui');

    const link = fixture.nativeElement.querySelector('a[href="https://github.com/Godoy94/financialEducation"]');
    expect(link?.textContent).toContain('Código no GitHub');
  });

  it('percorre o fluxo principal da página', async () => {
    await setup();
    const root = fixture.nativeElement as HTMLElement;
    const name = root.querySelector('input[name="nome"]');
    const cost = root.querySelector('input[name="custoFixo"]');
    if (!(name instanceof HTMLInputElement) || !(cost instanceof HTMLInputElement)) {
      throw new Error('Campos da calculadora não encontrados');
    }

    name.value = 'Maria';
    name.dispatchEvent(new Event('input'));
    cost.value = '2.500,00';
    cost.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    const submit = [...root.querySelectorAll('button')].find(
      (element) => element.textContent?.trim() === 'Calcular',
    );
    if (!(submit instanceof HTMLButtonElement)) {
      throw new Error('Botão Calcular não encontrado');
    }
    submit.click();
    await fixture.whenStable();

    const result = root.querySelector('[aria-label="Resultado do cálculo"]');
    const text = (result?.textContent ?? '').replaceAll('\u00a0', ' ');
    expect(text).toContain('Olá, Maria,');
    expect(text).toMatch(/R\$\s*7\.500,00/);

    const clear = [...root.querySelectorAll('button')].find(
      (element) => element.textContent?.trim() === 'Limpar',
    );
    if (!(clear instanceof HTMLButtonElement)) {
      throw new Error('Botão Limpar não encontrado');
    }
    clear.click();
    await fixture.whenStable();
    expect(root.querySelector('[aria-label="Resultado do cálculo"]')).toBeNull();
  });
});
