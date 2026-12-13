import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-legal',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './legal.component.html'
})
export class LegalComponent implements OnInit {
  title = 'سياسة الخصوصية';
  list1: { h: string; p: string }[] = [];

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.data.subscribe((d) => {
      const isPriv = d['kind'] === 'privacy';
      this.title = isPriv ? 'سياسة الخصوصية' : 'شروط الخدمة';
      this.list1 = isPriv
        ? [
            { h: 'جمع البيانات', p: 'نجمع فقط المعلومات التي تقدمها طوعاً مثل البريد الإلكتروني عند الاشتراك في النشرة.' },
            { h: 'استخدام المعلومات', p: 'نستخدم بريدك الإلكتروني لإرسال المقالات والتحديثات المتعلقة بالتصوير الفوتوغرافي.' },
            { h: 'حماية الخصوصية', p: 'لا نبيع أو نشارك بياناتك الشخصية مع أي أطراف خارجية.' }
          ]
        : [
            { h: 'استخدام المحتوى', p: 'جميع المقالات والدروس المنشورة مخصصة للاستخدام الشخصي والتعليمي.' },
            { h: 'حقوق النشر', p: 'يُمنع إعادة نشر المحتوى بالكامل دون الإشارة إلى المصدر أو أخذ إذن مسبق.' },
            { h: 'تحديث الشروط', p: 'قد نقوم بتحديث هذه الشروط من وقت لآخر وسيتم نشر أي تعديل هنا.' }
          ];
    });
  }
}
