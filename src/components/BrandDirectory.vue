<script setup lang="ts">
import { ref, computed } from 'vue';
import brandsData from '../data/brands.json';
import plansData from '../data/plans.json';

const query = ref('');
const statusFilter = ref('all');
const clientFilter = ref('all');
const routeFilter = ref('all');
const sortMode = ref<'display' | 'archive' | 'price'>('display');

const planPriceMap = new Map<string, number>();
for (const p of plansData) {
  if (p.isCustom || p.monthlyEquivalentCNY === null) continue;
  const cur = planPriceMap.get(p.brandSlug);
  if (cur === undefined || p.monthlyEquivalentCNY < cur) {
    planPriceMap.set(p.brandSlug, p.monthlyEquivalentCNY);
  }
}

const filteredBrands = computed(() => {
  const q = query.value.trim().toLowerCase();
  const list = brandsData.filter((b) => {
    if (q) {
      const hit = b.name.toLowerCase().includes(q) || b.aliases.some((a) => a.toLowerCase().includes(q)) || b.slug.includes(q);
      if (!hit) return false;
    }
    if (statusFilter.value === 'commercial' && !b.displayOrder) return false;
    if (statusFilter.value === 'Active' && b.status !== 'Active') return false;
    if (statusFilter.value === 'Conflicting' && b.status !== 'Conflicting') return false;
    if (statusFilter.value === 'Historical' && b.status !== 'Historical') return false;
    if (clientFilter.value !== 'all' && b.clientMode !== clientFilter.value) return false;
    if (routeFilter.value !== 'all' && !b.routeTypes.includes(routeFilter.value)) return false;
    return true;
  });

  return list.sort((a, b) => {
    if (sortMode.value === 'display') {
      const da = a.displayOrder ?? 999;
      const db = b.displayOrder ?? 999;
      if (da !== db) return da - db;
      return a.archiveOrder - b.archiveOrder;
    }
    if (sortMode.value === 'price') {
      const pa = planPriceMap.get(a.slug) ?? 9999;
      const pb = planPriceMap.get(b.slug) ?? 9999;
      return pa - pb;
    }
    return a.archiveOrder - b.archiveOrder;
  });
});

function resetFilters() {
  query.value = '';
  statusFilter.value = 'all';
  clientFilter.value = 'all';
  routeFilter.value = 'all';
  sortMode.value = 'display';
}
</script>

<template>
  <div class="dir-wrap">
    <div class="filter-bar">
      <input
        type="search"
        v-model="query"
        placeholder="搜索品牌名称、拼音或别名（如：光速云、Firefly、快狸）..."
        aria-label="搜索机场品牌"
      />
      <select v-model="statusFilter" aria-label="状态筛选">
        <option value="all">全部状态 (33家)</option>
        <option value="commercial">商业重点展示 (14家)</option>
        <option value="Active">正常在档 (Active)</option>
        <option value="Conflicting">存在资料冲突 (Conflicting)</option>
        <option value="Historical">历史档案 (Historical)</option>
      </select>
      <select v-model="clientFilter" aria-label="客户端模式筛选">
        <option value="all">全部客户端模式</option>
        <option value="Both">自研 + 第三方订阅 (Clash/小火箭)</option>
        <option value="Proprietary Only">仅专属客户端</option>
        <option value="Conflicting">订阅政策冲突</option>
      </select>
      <select v-model="routeFilter" aria-label="线路筛选">
        <option value="all">全部线路</option>
        <option value="IEPL">IEPL</option>
        <option value="IPLC">IPLC</option>
        <option value="BGP">BGP</option>
      </select>
      <select v-model="sortMode" aria-label="排序方式">
        <option value="display">按商业展示顺序</option>
        <option value="archive">按档案编号 (01-33)</option>
        <option value="price">按月均参考价升序</option>
      </select>
    </div>

    <div class="dir-meta">
      <span>共匹配 <strong class="mono">{{ filteredBrands.length }}</strong> / {{ brandsData.length }} 个品牌档案</span>
      <button v-if="filteredBrands.length !== brandsData.length" type="button" class="btn-link" @click="resetFilters">重置筛选</button>
    </div>

    <div class="grid grid-3" v-if="filteredBrands.length">
      <article v-for="b in filteredBrands" :key="b.slug" class="card brand-card" :style="`border-top: 3px solid ${b.accentColor};`">
        <div class="bc-head">
          <div>
            <span class="mono bc-id">#{{ b.recordId }}</span>
            <h3><a :href="`/brands/${b.slug}/`">{{ b.name }}</a></h3>
          </div>
          <span :class="[
            'badge',
            b.status === 'Active' ? 'badge-ok' :
            b.status === 'Conflicting' ? 'badge-err' : 'badge-warn'
          ]">
            {{ b.status }}
          </span>
        </div>

        <div class="bc-tags">
          <span v-if="b.displayOrder === 1" class="badge badge-blue">第一主推 · 优惠码 AMM</span>
          <span v-else-if="b.displayOrder" class="badge badge-neutral">重点展示 #{{ b.displayOrder }}</span>
          <span class="badge badge-neutral">{{ b.clientMode === 'Both' ? '支持第三方订阅' : b.clientMode === 'Proprietary Only' ? '仅专属客户端' : b.clientMode }}</span>
        </div>

        <p class="bc-summary">{{ b.summary.slice(0, 92) }}{{ b.summary.length > 92 ? '...' : '' }}</p>

        <div class="bc-specs mono">
          <span>线路：{{ b.routeTypes.slice(0, 2).join('/') || '待核实' }}</span>
          <span>最低月均：{{ planPriceMap.get(b.slug) ? `¥${planPriceMap.get(b.slug)}` : '见详情' }}</span>
        </div>

        <div class="bc-foot">
          <a :href="`/brands/${b.slug}/`" class="btn btn-outline btn-sm">查看档案</a>
          <a
            v-if="b.promoUrl && b.status !== 'Historical'"
            :href="b.promoUrl"
            target="_blank"
            rel="nofollow sponsored noopener"
            class="btn btn-primary btn-sm"
          >
            官网注册 ↗
          </a>
          <span v-else class="mono hist-label">历史归档</span>
        </div>
      </article>
    </div>

    <div v-else class="empty-state">
      <p>未找到符合条件的机场品牌。</p>
      <button type="button" class="btn btn-primary" @click="resetFilters">清空筛选条件</button>
    </div>
  </div>
</template>

<style scoped>
  .filter-bar {
    display: grid;
    grid-template-columns: 1.5fr repeat(4, 1fr);
    gap: 0.75rem;
    background: var(--bg-card);
    padding: 1rem;
    border: 1px solid var(--border-light);
    border-radius: var(--radius-md);
    margin-bottom: 1rem;
  }
  input, select {
    padding: 0.55rem 0.7rem;
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-sm);
    font-size: 0.88rem;
    width: 100%;
    background: #fff;
  }
  .dir-meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1rem;
    font-size: 0.88rem;
    color: var(--ink-slate);
  }
  .btn-link { background: none; border: none; color: var(--accent-blue); cursor: pointer; font-weight: 600; }
  .brand-card { display: flex; flex-direction: column; gap: 0.65rem; }
  .bc-head { display: flex; justify-content: space-between; align-items: flex-start; gap: 0.5rem; }
  .bc-id { font-size: 0.72rem; color: var(--ink-muted); }
  .bc-head h3 { margin: 0.1rem 0 0; font-size: 1.12rem; }
  .bc-head h3 a { color: var(--ink-navy); }
  .bc-tags { display: flex; flex-wrap: wrap; gap: 0.35rem; }
  .bc-summary { margin: 0; font-size: 0.85rem; color: var(--ink-slate); flex: 1; }
  .bc-specs { display: flex; justify-content: space-between; font-size: 0.78rem; color: var(--ink-muted); padding-top: 0.5rem; border-top: 1px solid var(--border-light); }
  .bc-foot { display: flex; gap: 0.5rem; align-items: center; }
  .btn-sm { padding: 0.4rem 0.75rem; font-size: 0.82rem; }
  .hist-label { font-size: 0.78rem; color: var(--status-warn); }
  .empty-state { text-align: center; padding: 3rem 1rem; background: var(--bg-mist); border-radius: var(--radius-md); }
  @media (max-width: 960px) {
    .filter-bar { grid-template-columns: 1fr 1fr; }
    .filter-bar input { grid-column: 1 / -1; }
  }
  @media (max-width: 560px) {
    .filter-bar { grid-template-columns: 1fr; }
  }
</style>
