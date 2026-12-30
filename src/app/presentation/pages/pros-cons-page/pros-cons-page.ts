import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  imports: [CommonModule],
  selector: 'app-pros-cons-page',
  standalone: true,
  templateUrl: './pros-cons-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class ProsConsPage {}
