import fs from 'node:fs';
import path from 'node:path';

const sourcePath = 'C:\\Users\\Pro User\\Desktop\\机场品牌信息\\推广机场品牌清单.txt';
const raw = fs.readFileSync(sourcePath, 'utf-8').replace(/\r\n/g, '\n');

const commercialOrderMap = {
  '光速云': 1,
  '暮光加速': 2,
  '飞猫云': 3,
  '微风网络': 4,
  '大佬云': 5,
  '星岛梦': 6,
  '速界': 7,
  '隐形人': 8,
  'U1S1': 9,
  '唯兔云': 10,
  '光年梯': 11,
  '快狸': 12,
  '二猫云': 13,
  '小明 Cloud': 14
};

const slugMap = {
  '光速云': 'guangsuyun',
  '暮光加速': 'muguang',
  '飞猫云': 'feimaoyun',
  '微风网络': 'weifeng',
  '大佬云': 'dalaoyun',
  '星岛梦': 'xingdaomeng',
  '速界': 'sujie',
  '隐形人': 'yinxingren',
  'U1S1': 'u1s1',
  '唯兔云': 'weituyun',
  '小明 Cloud': 'xiaoming-cloud',
  '二猫云': 'ermaoyun',
  '快狸': 'kuaili',
  '无忧链接': 'wuyou-link',
  'Firefly': 'firefly',
  '宇宙云': 'yuzhouyun',
  '灵猫网络': 'lingmao',
  '极连云': 'jilianyun',
  '光年梯': 'guangnianti',
  '一翻云': 'yifanyun',
  'SOGO云': 'sogoyun',
  '可信云': 'kexinyun',
  '闪跃': 'shanyue',
  '全球云': 'quanqiuyun',
  '闪电鼠': 'shandianshu',
  '云界线': 'yunjiexian',
  '榴莲云': 'liulianyun',
  '神行加速': 'shenxing',
  '环球梯': 'huanqiuti',
  '梯子云': 'tiziyun',
  '灵动云': 'lingdongyun',
  '浪网': 'langwang',
  '边缘节点': 'bianyuan'
};

const accentPalette = [
  '#1D63ED', '#0EA5E9', '#10B981', '#6366F1', '#F59E0B', '#EC4899', '#8B5CF6',
  '#14B8A6', '#EA580C', '#06B6D4', '#3B82F6', '#D97706', '#059669', '#7C3AED',
  '#2563EB', '#4F46E5', '#64748B', '#0891B2', '#16A34A', '#9333EA', '#0284C7',
  '#475569', '#E11D48', '#0D9488', '#CA8A04', '#4338CA', '#65A30D', '#B45309',
  '#0369A1', '#7E22CE', '#78716C', '#6B7280', '#57534E'
];

const sections = raw.split(/\n---\n/).slice(1);

const brands = [];
const plans = [];
const historicalPlans = [];

function parseSizeToGB(str) {
  if (!str) return null;
  const s = str.trim().toUpperCase();
  const tbMatch = s.match(/([\d.]+)\s*T(?:B)?/);
  if (tbMatch) return Math.round(parseFloat(tbMatch[1]) * 1024 * 100) / 100;
  const gbMatch = s.match(/([\d.]+)\s*G(?:B)?/);
  if (gbMatch) return parseFloat(gbMatch[1]);
  return null;
}

function normalizeCycle(cycle) {
  const c = (cycle || '').trim();
  if (c.includes('月')) return 'monthly';
  if (c.includes('季')) return 'quarterly';
  if (c.includes('半年')) return 'semiannual';
  if (c.includes('两年')) return 'biennial';
  if (c.includes('三年')) return 'triennial';
  if (c.includes('年') || c.includes('365')) return 'annual';
  if (c.includes('一次')) return 'onetime';
  return 'other';
}

function cycleMonths(normCycle) {
  switch (normCycle) {
    case 'monthly': return 1;
    case 'quarterly': return 3;
    case 'semiannual': return 6;
    case 'annual': return 12;
    case 'biennial': return 24;
    case 'triennial': return 36;
    default: return null;
  }
}

sections.forEach((sec, idx) => {
  const headingMatch = sec.match(/^##\s*(\d+)\.\s*([^\n｜|]+)/m);
  if (!headingMatch) return;
  const archiveIndex = parseInt(headingMatch[1], 10);
  const name = headingMatch[2].trim();
  const slug = slugMap[name] || `brand-${archiveIndex}`;
  const isHistorical = ['宇宙云', '灵动云', '浪网', '边缘节点'].includes(name);

  const origMatch = sec.match(/原始档案序号：(\d+)/);
  const originalArchiveRef = origMatch ? origMatch[1].padStart(2, '0') : null;
  const recordId = String(archiveIndex).padStart(2, '0');
  const entityId = `brand-${recordId}`;

  // Promo URL
  let promoUrl = '';
  const urlMatch = sec.match(/\*\*(?:注册链接|推广入口A|历史注册链接)：\*\*\s*`([^`]+)`/);
  if (urlMatch) {
    promoUrl = urlMatch[1].trim();
  }
  if (name === '光速云') {
    promoUrl = 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y';
  }
  if (name === '快狸') {
    promoUrl = 'https://work.kuailicloud.cc/#/?code=AiqyM8oG';
  }

  let promoUrlAlt = null;
  if (name === 'Firefly') {
    promoUrlAlt = 'https://vip02.fireflyaff.com/#/?code=jTp9wSgZ';
  } else if (name === '云界线') {
    promoUrlAlt = 'https://qwerty.yunjiexianaff.com/?code=HBaZ91c6';
  }

  // Promo code
  let promoCode = null;
  let promoCodeAlt = [];
  const codeBacktick = sec.match(/优惠码\s*`([^`]+)`/);
  const codePlain = sec.match(/优惠码[：:]\s*([A-Za-z0-9]+)/);
  if (name === '光速云') promoCode = 'AMM';
  else if (name === '隐形人') { promoCode = 'yxr888'; promoCodeAlt = ['moon80']; }
  else if (name === '灵猫网络') { promoCode = 'lmao888'; promoCodeAlt = ['lingmao']; }
  else if (name === 'SOGO云') { promoCode = 'SOGO10000'; promoCodeAlt = ['sss777']; }
  else if (name === '全球云') { promoCode = 'qq88'; promoCodeAlt = ['qqy7777']; }
  else if (name === '快狸') { promoCode = 'kl888'; promoCodeAlt = ['kuaili101']; }
  else if (codeBacktick) promoCode = codeBacktick[1].trim();
  else if (codePlain && codePlain[1] !== '未提供') promoCode = codePlain[1].trim();

  // Founded year
  const yearMatch = sec.match(/(202\d)\s*年(?:运营|开业|起运营)/);
  const foundedYear = yearMatch ? parseInt(yearMatch[1], 10) : null;

  // Protocols
  const protocols = [];
  if (/VLESS/i.test(sec)) protocols.push('VLESS');
  if (/Trojan/i.test(sec)) protocols.push('Trojan');
  if (/Shadowsocks/i.test(sec)) protocols.push('Shadowsocks');
  if (/Hysteria\s*2/i.test(sec)) protocols.push('Hysteria 2');

  // Route types
  const routeTypes = [];
  if (/IEPL/i.test(sec)) routeTypes.push('IEPL');
  if (/IPLC/i.test(sec)) routeTypes.push('IPLC');
  if (/BGP/i.test(sec)) routeTypes.push('BGP');
  if (/内网(?:穿透)?专线/.test(sec)) routeTypes.push('内网专线');
  if (/三网(?:精品|优化)/.test(sec)) routeTypes.push('三网优化');
  if (/直连/.test(sec)) routeTypes.push('直连');

  // Client mode
  let clientMode = 'Unknown';
  if (/不提供订阅链接|不提供第三方订阅|不用配订阅/.test(sec) && !/第三方订阅导入|支持通用订阅/.test(sec)) {
    clientMode = 'Proprietary Only';
  } else if (/自研.*客户端.*第三方|自研.*\+.*第三方|自研客户端和通用订阅|支持自研客户端.*Clash/.test(sec)) {
    clientMode = 'Both';
  } else if (/支持第三方订阅导入|支持第三方客户端/.test(sec)) {
    clientMode = 'Both';
  } else if (name === '无忧链接') {
    clientMode = 'Conflicting';
  }

  // Speed table parsing
  const speedRegions = [];
  const speedBlockMatch = sec.match(/### 历史测速资料[\s\S]*?\n\|[^\n]+\|\n\|[-:| ]+\|\n([\s\S]*?)(?:\n\n|\n###)/);
  if (speedBlockMatch) {
    const rows = speedBlockMatch[1].trim().split('\n');
    for (const r of rows) {
      const cols = r.split('|').map(c => c.trim()).filter(Boolean);
      if (cols.length >= 3 && cols[0] !== '暂无测速数据') {
        const lat = parseInt(cols[1].replace(/[^\d]/g, ''), 10);
        const spd = parseInt(cols[2].replace(/[^\d]/g, ''), 10);
        if (!isNaN(lat) || !isNaN(spd)) {
          speedRegions.push({
            region: cols[0],
            latencyMs: isNaN(lat) ? null : lat,
            downloadMbps: isNaN(spd) ? null : spd
          });
        }
      }
    }
  }

  // AI & Streaming
  let aiSupported = [];
  let aiConditional = [];
  const supMatch = sec.match(/资料记载支持：([^\n]+)/);
  if (supMatch) aiSupported = supMatch[1].split(/[、,，]/).map(s => s.trim()).filter(Boolean);
  const condMatch = sec.match(/资料记载视节点而定：([^\n]+)/);
  if (condMatch) aiConditional = condMatch[1].split(/[、,，]/).map(s => s.trim()).filter(Boolean);

  // Intro summary
  const introMatch = sec.match(/### 介绍说明[^\n]*\n+([\s\S]*?)(?:\n\n###|\n\n主推定位|\n\n---|$)/);
  const summary = introMatch ? introMatch[1].trim().replace(/\n+/g, ' ') : `${name} 品牌档案。`;

  // Plans parsing
  const planTables = [...sec.matchAll(/### (套餐价格[^\n]*|历史补充套餐[^\n]*)\n+(?:[^\n]*\n)?\| 套餐名称[\s\S]*?\n\|[-:| ]+\|\n([\s\S]*?)(?:\n\n|\n###|$)/g)];
  for (const pt of planTables) {
    const isHistTable = pt[1].includes('历史补充') || isHistorical;
    const rows = pt[2].trim().split('\n');
    rows.forEach((r, rIdx) => {
      const cols = r.split('|').map(c => c.trim());
      // cols[0] is empty before first |
      const pName = cols[1] || '';
      const pCycleRaw = cols[2] || '';
      const pPriceRaw = cols[3] || '';
      const pTrafficRaw = cols[4] || '';
      const pResetRaw = cols[5] || '';
      const price = parseFloat(pPriceRaw.replace(/[^\d.]/g, ''));
      if (!pName || isNaN(price)) return;

      const normCycle = normalizeCycle(pCycleRaw);
      const months = cycleMonths(normCycle);
      const trafficGB = parseSizeToGB(pTrafficRaw);
      const monthlyEquivalent = months ? Math.round((price / months) * 100) / 100 : null;
      const isOnetime = normCycle === 'onetime';
      let costPerGB = null;
      if (trafficGB && trafficGB > 0) {
        if (isOnetime) {
          costPerGB = Math.round((price / trafficGB) * 1000) / 1000;
        } else if (monthlyEquivalent !== null) {
          // If reset is monthly, monthlyEquivalent / trafficGB
          if (pResetRaw.includes('1年')) {
            costPerGB = Math.round((price / trafficGB) * 1000) / 1000;
          } else {
            costPerGB = Math.round((monthlyEquivalent / trafficGB) * 1000) / 1000;
          }
        }
      }

      const planObj = {
        planId: `${slug}-${isHistTable ? 'hist-' : ''}${rIdx + 1}`,
        brandSlug: slug,
        brandName: name,
        planName: pName,
        billingCycleRaw: pCycleRaw,
        billingCycle: normCycle,
        priceCNY: price,
        monthlyEquivalentCNY: monthlyEquivalent,
        trafficRaw: pTrafficRaw || '未标注',
        trafficGB,
        resetCycle: pResetRaw || '未注明',
        costPerGB,
        isOnetime,
        isCustom: pName.includes('定制'),
        dataStatus: isHistTable ? 'Historical' : 'Vendor Data',
        source: isHistTable ? '2026-08-09 历史记录' : '推广机场品牌清单'
      };

      if (isHistTable) {
        historicalPlans.push(planObj);
      } else {
        plans.push(planObj);
      }
    });
  }

  const status = isHistorical
    ? 'Historical'
    : (['无忧链接', 'Firefly', '隐形人', '灵猫网络', '微风网络', '快狸', '云界线'].includes(name) ? 'Conflicting' : 'Active');

  brands.push({
    recordId,
    originalArchiveRef,
    archiveOrder: archiveIndex,
    entityId,
    slug,
    name,
    aliases: name === 'Firefly' ? ['萤火虫'] : name === '快狸' ? ['KuaiLi'] : name === '光速云' ? ['GSY'] : [],
    accentColor: accentPalette[idx % accentPalette.length],
    displayOrder: commercialOrderMap[name] || null,
    editorialRank: null,
    status,
    foundedYear,
    promoUrl,
    promoUrlAlt,
    promoCode,
    promoCodeAlt,
    paymentMethods: name === '光速云' ? ['支付宝', '微信', 'USDT'] : (isHistorical && name !== '浪网' ? ['支付宝', 'USDT'] : ['待核实']),
    clientMode,
    protocols,
    routeTypes,
    speedData: {
      status: speedRegions.length > 0 ? (isHistorical ? 'Historical' : 'User Supplied Record') : 'Not Tested',
      testDate: speedRegions.length > 0 ? '2026-10-19' : null,
      peakHour: false,
      note: speedRegions.length > 0
        ? '用户提供文字记录（2026-10-19 非晚高峰），未获原始测试证据，不作独立实测排名依据。'
        : '未提供逐地区测速记录。',
      regions: speedRegions
    },
    aiStreaming: {
      status: aiSupported.length > 0 ? 'User Supplied Record' : 'Not Tested',
      supported: aiSupported,
      conditional: aiConditional,
      note: aiSupported.length > 0
        ? '基于品牌与历史记录整理，具体可用性受节点地区与目标平台风控策略影响。'
        : '未提供统一逐项测试数据。'
    },
    summary,
    sources: name === '光速云' ? ['主推光速云品牌信息.txt', '推广机场品牌清单.txt'] : ['推广机场品牌清单.txt'],
    verifiedDate: '2026-12-03',
    updatedDate: '2026-12-03'
  });
});

fs.mkdirSync('src/data', { recursive: true });
fs.writeFileSync('src/data/brands.json', JSON.stringify(brands, null, 2), 'utf-8');
fs.writeFileSync('src/data/plans.json', JSON.stringify(plans, null, 2), 'utf-8');
fs.writeFileSync('src/data/historical-plans.json', JSON.stringify(historicalPlans, null, 2), 'utf-8');

console.log(`Extracted ${brands.length} brands, ${plans.length} active plans, ${historicalPlans.length} historical plans.`);
