import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import data1 from '../../data/posts.json';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './about.component.html'
})
export class AboutComponent {
  vals = [
    { t: 'الجودة أولاً', d: 'نحرص على تقديم محتوى عملي مدعوم بأمثلة وتجارب حقيقية.' },
    { t: 'تركيز عملي', d: 'كل مقال يحتوي على خطوات واضحة يمكنك تطبيقها بالكاميرا فوراً.' },
    { t: 'المجتمع', d: 'نبني مساحة للمصورين العرب لتبادل الخبرات والنمو معاً.' },
    { t: 'دائماً محدث', d: 'نواكب أحدث الكاميرات والعدسات وتقنيات المعالجة الحديثة.' }
  ];

  authors: any[] = [];

  constructor() {
    const seen: Record<string, boolean> = {};
    data1.posts.forEach((p) => {
      if (!seen[p.author.name]) {
        seen[p.author.name] = true;
        this.authors.push(p.author);
      }
    });
  }
}
