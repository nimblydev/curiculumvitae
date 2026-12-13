import { Component } from '@angular/core';
import { CV_DATA } from '../../core/data/cv.data';

@Component({
  selector: 'app-agility',
  templateUrl: './agility.html',
  styleUrl: './agility.scss',
})
export class AgilityComponent {
  readonly scopes = CV_DATA.agility;
}
