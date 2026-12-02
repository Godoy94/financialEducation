import {
  afterNextRender,
  Component,
  computed,
  ElementRef,
  inject,
  Injector,
  signal,
  viewChild,
} from '@angular/core';
import { estimateSalary, formatBrl, SALARY_MULTIPLIER, type SalaryEstimate } from './lib/salary';

@Component({
  selector: 'app-calculator',
  templateUrl: './calculator.html',
  styles: ':host { display: block; }',
})
export class Calculator {
  private readonly injector = inject(Injector);
  private readonly resultRegion = viewChild<ElementRef<HTMLElement>>('resultRegion');
  private readonly nameInput = viewChild<ElementRef<HTMLInputElement>>('nameInput');

  protected readonly multiplier = SALARY_MULTIPLIER;
  protected readonly formatBrl = formatBrl;
  protected readonly name = signal('');
  protected readonly cost = signal('');
  protected readonly result = signal<SalaryEstimate | null>(null);
  protected readonly salaryLabel = computed(() => {
    const current = this.result();
    return current ? formatBrl(current.suggestedSalary) : '';
  });

  protected inputValue(event: Event): string {
    const target = event.target;
    return target instanceof HTMLInputElement ? target.value : '';
  }

  protected onSubmit(event: Event): void {
    event.preventDefault();
    this.result.set(estimateSalary(this.name(), this.cost()));
    this.name.set('');
    this.cost.set('');
    afterNextRender(
      () => {
        this.resultRegion()?.nativeElement.focus();
      },
      { injector: this.injector },
    );
  }

  protected onClear(): void {
    this.name.set('');
    this.cost.set('');
    this.result.set(null);
    this.nameInput()?.nativeElement.focus();
  }
}
