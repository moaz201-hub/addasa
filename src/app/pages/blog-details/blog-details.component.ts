import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import data1 from '../../data/posts.json';
import { CardItemComponent } from '../../components/card-item/card-item.component';

@Component({
  selector: 'app-blog-details',
  standalone: true,
  imports: [CommonModule, RouterLink, CardItemComponent],
  templateUrl: './blog-details.component.html'
})
export class BlogDetailsComponent implements OnInit {
  item: any = null;
  rel: any[] = [];
  copied = false;

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.params.subscribe((p) => {
      const slug = p['slug'];
      this.item = data1.posts.find((x) => x.slug === slug || String(x.id) === slug) || null;
      if (this.item) {
        this.rel = data1.posts.filter((x) => x.category === this.item.category && x.id !== this.item.id).slice(0, 3);
      } else {
        this.rel = [];
      }
      window.scrollTo(0, 0);
    });
  }

  copyLink() {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
    }
    this.copied = true;
    setTimeout(() => (this.copied = false), 2000);
  }
}
