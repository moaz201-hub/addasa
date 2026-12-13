import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-card-item',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './card-item.component.html'
})
export class CardItemComponent {
  @Input() item: any;
  @Input() mode: 'g' | 'l' = 'g';
}
