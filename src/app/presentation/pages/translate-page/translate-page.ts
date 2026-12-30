import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  imports: [CommonModule],
  selector: 'app-translate-page',
  standalone: true,
  templateUrl: './translate-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class TranslatePage {}
