import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  imports: [CommonModule],
  selector: 'app-image-tunning-page',
  standalone: true,
  templateUrl: './image-tunning-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class ImageTunningPage {}
