import { Component } from '@angular/core';
import { SALARY_MULTIPLIER } from './lib/salary';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  styles: ':host { display: block; }',
})
export class Header {
  protected readonly multiplier = SALARY_MULTIPLIER;
}
