import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import data1 from '../../data/posts.json';
import { CardItemComponent } from '../../components/card-item/card-item.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, CardItemComponent],
  templateUrl: './home.component.html'
})
export class HomeComponent {
  mail = '';
  ok = false;

  cats = data1.categories;
  featArr = data1.posts.filter((x) => x.featured).slice(0, 3);
  latestArr = data1.posts.slice(0, 6);

  sendMail() {
    if (!this.mail.trim()) return;
    this.ok = true;
    this.mail = '';
  }
}
