import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  imports: [CommonModule],
  selector: 'app-audio-to-text-page',
  standalone: true,
  templateUrl: './audio-to-text-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class AudioToTextPage {}
