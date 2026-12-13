import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './footer.component.html'
})
export class FooterComponent {
  mail = '';
  done = false;

  handleSub() {
    if (!this.mail.trim()) return;
    this.done = true;
    this.mail = '';
  }
}
