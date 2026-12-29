import { createFileRoute } from '@tanstack/react-router';
import { BrandConcept } from '@/components/brand-preview/BrandConcept';

export const Route = createFileRoute('/brand-preview')({
  head: () => ({ meta: [
    { title: 'قِرى | تصور بصري — ذاكرة الرافدين' },
    { name: 'description', content: 'دراسة بصرية مستقلة لهوية قِرى: لازورد وفيروز وطين، دعوات تصورية وتجربة حضور محلية فقط.' },
    { property: 'og:title', content: 'قِرى | ذاكرة الرافدين بلغة معاصرة' },
    { property: 'og:description', content: 'تصور بصري مستقل، وليس خدمة طلب أو مناسبة فعلية.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'robots', content: 'noindex, nofollow' },
  ] }),
  component: BrandConcept,
});
