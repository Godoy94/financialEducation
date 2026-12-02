import { Component } from '@angular/core';
import { Calculator } from './calculator';
import { Footer } from './footer';
import { Header } from './header';
import { Intro } from './intro';
import { Rule } from './rule';

@Component({
  selector: 'app-root',
  imports: [Header, Intro, Calculator, Rule, Footer],
  templateUrl: './app.html',
  styles: ':host { display: block; }',
})
export class App {}
