import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import data1 from '../../data/posts.json';
import { CardItemComponent } from '../../components/card-item/card-item.component';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule, FormsModule, CardItemComponent],
  templateUrl: './blog.component.html'
})
export class BlogComponent implements OnInit {
  inp = '';
  cat = 'الكل';
  v: 'g' | 'l' = 'g';
  pg = 1;
  perPg = 6;

  cats = ['الكل', ...data1.categories.map((x) => x.name)];

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      this.cat = params['category'] || 'الكل';
      this.pg = 1;
    });
  }

  get res() {
    const q = this.inp.trim().toLowerCase();
    return data1.posts.filter((x) => {
      const matchCat = this.cat === 'الكل' || x.category === this.cat;
      const matchTxt =
        !q ||
        x.title.toLowerCase().includes(q) ||
        x.excerpt.toLowerCase().includes(q) ||
        x.tags.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchTxt;
    });
  }

  get totalPg() {
    return Math.max(1, Math.ceil(this.res.length / this.perPg));
  }

  get curPg() {
    return this.pg > this.totalPg ? 1 : this.pg;
  }

  get shown() {
    const start = (this.curPg - 1) * this.perPg;
    return this.res.slice(start, start + this.perPg);
  }

  get nums() {
    const arr = [];
    for (let i = 1; i <= this.totalPg; i++) {
      arr.push(i);
    }
    return arr;
  }

  pickCat(c: string) {
    this.cat = c;
    this.pg = 1;
    if (c === 'الكل') {
      this.router.navigate(['/blog']);
    } else {
      this.router.navigate(['/blog'], { queryParams: { category: c } });
    }
  }

  onType() {
    this.pg = 1;
  }

  resetAll() {
    this.inp = '';
    this.pickCat('الكل');
  }
}
