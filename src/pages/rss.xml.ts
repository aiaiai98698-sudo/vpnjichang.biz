import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getCommercialBrands } from '../utils/data';

export function GET(context: APIContext) {
  const commercial = getCommercialBrands();
  return rss({
    title: 'VPN机场 (VPN Airport Atlas) — 品牌档案与网络知识更新',
    description: '机场品牌数据库、套餐价格变动、代理客户端教程与线路技术知识更新订阅源。',
    site: context.site ?? 'https://vpnjichang.biz',
    items: [
      {
        title: '光速云（第一主推）完整档案与七档套餐边界核实',
        pubDate: new Date('2026-12-03'),
        description: '整理光速云 7 档套餐、优惠码 AMM、IEPL/IPLC 线路与口径边界说明。',
        link: '/brands/guangsuyun/'
      },
      ...commercial.slice(1, 6).map((b) => ({
        title: `${b.name} 品牌档案与套餐记录`,
        pubDate: new Date(b.updatedDate),
        description: b.summary.slice(0, 140),
        link: `/brands/${b.slug}/`
      }))
    ],
    customData: '<language>zh-cn</language>'
  });
}
