import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { BookText } from 'lucide-react';

export const githubUrl = 'https://github.com/syno-sy';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <>
          <span className="rounded-md bg-[#fd366e] px-1.5 text-sm font-extrabold text-[#1a0610]">SY</span>
          <span className="font-bold">Docs</span>
        </>
      ),
      url: '/',
    },
    githubUrl,
    links: [{ type: 'main', text: 'Documentation', url: '/docs', icon: <BookText />, on: 'all' }],
  };
}
