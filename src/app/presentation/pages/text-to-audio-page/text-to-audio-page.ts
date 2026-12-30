import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  imports: [CommonModule],
  selector: 'app-text-to-audio-page',
  standalone: true,
  templateUrl: './text-to-audio-page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class TextToAudioPage {}
