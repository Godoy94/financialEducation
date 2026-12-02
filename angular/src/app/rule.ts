import { Component } from '@angular/core';
import { SALARY_MULTIPLIER } from './lib/salary';

@Component({
  selector: 'app-rule',
  templateUrl: './rule.html',
  styles: ':host { display: block; }',
})
export class Rule {
  protected readonly multiplier = SALARY_MULTIPLIER;
}
