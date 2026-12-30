import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  imports: [CommonModule],
  selector: 'app-pros-cons-stream-page',
  standalone: true,
  templateUrl: './pros-cons-stream-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class ProsConsStreamPage {}
