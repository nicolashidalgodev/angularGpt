import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  imports: [CommonModule],
  selector: 'app-ortography-page',
  standalone: true,
  templateUrl: './ortography-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class OrtographyPage {}
