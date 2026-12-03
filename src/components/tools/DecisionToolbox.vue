<script setup lang="ts">
import { ref, computed } from 'vue';
import brandsData from '../../data/brands.json';
import plansData from '../../data/plans.json';
import clientsData from '../../data/clients.json';

const activeTab = ref<'matcher' | 'calculator' | 'traffic' | 'compare' | 'clients' | 'troubleshoot'>('matcher');

// 1. Matcher state
const maxBudget = ref(40);
const minTraffic = ref(100);
const reqThirdParty = ref('all');
const reqRoute = ref('all');

const activeBrandMap = new Map(brandsData.map((b) => [b.slug, b]));

const matchedPlans = computed(() => {
  return plansData
    .filter((p) => {
      const brand = activeBrandMap.get(p.brandSlug);
      if (!brand || brand.status === 'Historical' || p.isCustom) return false;
      const monthlyPrice = p.monthlyEquivalentCNY ?? p.priceCNY;
      if (monthlyPrice > maxBudget.value) return false;
      if ((p.trafficGB ?? 0) < minTraffic.value) return false;
      if (reqThirdParty.value === 'Both' && brand.clientMode !== 'Both') return false;
      if (reqThirdParty.value === 'Proprietary' && brand.clientMode !== 'Proprietary Only') return false;
      if (reqRoute.value !== 'all' && !brand.routeTypes.includes(reqRoute.value)) return false;
      return true;
    })
    .sort((a, b) => (a.monthlyEquivalentCNY ?? a.priceCNY) - (b.monthlyEquivalentCNY ?? b.priceCNY))
    .slice(0, 24);
});

// 2. Price / Cost-per-GB / Annual vs Monthly calculator
const calcPrice = ref(99);
const calcMonths = ref(12);
const calcTrafficGB = ref(69);
const calcIsOnetime = ref(false);

const calcMonthlyEq = computed(() => {
  if (calcIsOnetime.value || calcMonths.value <= 0) return null;
  return Math.round((calcPrice.value / calcMonths.value) * 100) / 100;
});

const calcCostPerGB = computed(() => {
  if (calcTrafficGB.value <= 0) return null;
  if (calcIsOnetime.value) {
    return Math.round((calcPrice.value / calcTrafficGB.value) * 1000) / 1000;
  }
  const m = calcMonthlyEq.value ?? calcPrice.value;
  return Math.round((m / calcTrafficGB.value) * 1000) / 1000;
});

function loadPresetPlan(plan: (typeof plansData)[number]) {
  calcPrice.value = plan.priceCNY;
  calcIsOnetime.value = plan.isOnetime;
  calcMonths.value =
    plan.billingCycle === 'annual' ? 12 :
    plan.billingCycle === 'quarterly' ? 3 :
    plan.billingCycle === 'semiannual' ? 6 : 1;
  calcTrafficGB.value = plan.trafficGB ?? 60;
}

// 3. Traffic Estimator
const hours4k = ref(0.5);
const hoursHD = ref(1.5);
const hoursWork = ref(4);
const extraDownloadGB = ref(15);

const estimatedMonthlyGB = computed(() => {
  const dailyGB = hours4k.value * 7.2 + hoursHD.value * 2.0 + hoursWork.value * 0.15;
  return Math.round(dailyGB * 30 + extraDownloadGB.value);
});

// 4. Brand Comparator
const compareA = ref('guangsuyun');
const compareB = ref('muguang');
const compareC = ref('feimaoyun');

const comparedBrands = computed(() => {
  return [compareA.value, compareB.value, compareC.value]
    .map((slug) => activeBrandMap.get(slug))
    .filter((b): b is NonNullable<typeof b> => Boolean(b));
});

// 5. Client Query
const clientOS = ref('Windows');
const clientProto = ref('VLESS');

const filteredClients = computed(() => {
  return clientsData.filter((c) => {
    const osOk = clientOS.value === 'all' || c.platforms.includes(clientOS.value);
    const protoOk = clientProto.value === 'all' || c.protocols.includes(clientProto.value);
    return osOk && protoOk;
  });
});

// 6. Troubleshooting Wizard
const selectedSymptom = ref('sub_fail');
const symptoms = [
  {
    id: 'sub_fail',
    label: '订阅链接导入失败 / 无法更新',
    causes: [
      '部分品牌（如飞猫云、隐形人、灵猫网络、SOGO云、闪跃、全球云）仅支持专属客户端，不提供第三方订阅链接。',
      '本地网络已开启旧代理或系统代理未关闭，导致拉取订阅请求被自身劫持。',
      '订阅链接复制不完整、包含空格，或客户端 User-Agent 与机场面板不兼容。'
    ],
    actions: [
      '确认品牌数据库中的“客户端模式”是否支持第三方订阅。',
      '关闭系统代理与 TUN 模式后，切换手机热点重试更新订阅。',
      '在 Clash Verge Rev / FlClash 中检查是否需要开启“通过代理更新订阅”或更换 UA。'
    ]
  },
  {
    id: 'connected_no_net',
    label: '节点显示有延迟，但浏览器无法打开网页',
    causes: [
      '仅导入节点但未开启“系统代理（System Proxy）”或“TUN 虚拟网卡模式”。',
      '本机系统时间与标准时间偏差超过 60 秒（会导致 VLESS/Trojan TLS 或 VMess 鉴权失败）。',
      '浏览器开启了“安全 DNS（DoH）”或插件代理冲突（如 SwitchyOmega 规则覆盖）。'
    ],
    actions: [
      '开启系统代理；若桌面端软件/终端仍不走代理，启用 TUN 模式（Windows 需管理员权限）。',
      '同步系统时钟为自动网络对时。',
      '临时关闭第三方浏览器代理扩展后测试访问。'
    ]
  },
  {
    id: 'ai_blocked',
    label: 'ChatGPT / Claude / Gemini 提示地区不可用或风控拦截',
    causes: [
      '当前所选节点地区（如香港）不在目标 AI 服务支持区域内。',
      '共享节点 IP 被大量用户同时请求，触发临时风控验证。',
      'DNS 泄漏导致目标站点识别到本地真实 IP 或非预期地区。'
    ],
    actions: [
      '切换至日本、新加坡、台湾或美国节点（注意：Gemini 对部分节点地区仍有限制）。',
      '开启客户端 Fake-IP 或内置 DNS 防泄漏设置。',
      '避免在短时间内频繁跨大洲切换节点登录同一账号。'
    ]
  }
];

const currentSymptom = computed(() => symptoms.find((s) => s.id === selectedSymptom.value) ?? symptoms[0]);
</script>

<template>
  <div class="toolbox">
    <div class="tab-bar" role="tablist">
      <button type="button" :class="{ active: activeTab === 'matcher' }" @click="activeTab = 'matcher'">套餐匹配器</button>
      <button type="button" :class="{ active: activeTab === 'calculator' }" @click="activeTab = 'calculator'">单GB与年/月计算</button>
      <button type="button" :class="{ active: activeTab === 'traffic' }" @click="activeTab = 'traffic'">流量消耗估算</button>
      <button type="button" :class="{ active: activeTab === 'compare' }" @click="activeTab = 'compare'">品牌横向对比</button>
      <button type="button" :class="{ active: activeTab === 'clients' }" @click="activeTab = 'clients'">客户端兼容查询</button>
      <button type="button" :class="{ active: activeTab === 'troubleshoot' }" @click="activeTab = 'troubleshoot'">订阅故障诊断</button>
    </div>

    <!-- 1. Matcher -->
    <div v-if="activeTab === 'matcher'" class="tool-panel">
      <div class="controls-grid">
        <label>
          <span>折算月均预算上限：<strong>¥{{ maxBudget }}</strong></span>
          <input type="range" min="5" max="200" step="5" v-model.number="maxBudget" />
        </label>
        <label>
          <span>最低月流量需求：<strong>{{ minTraffic }} GB</strong></span>
          <input type="range" min="30" max="1000" step="10" v-model.number="minTraffic" />
        </label>
        <label>
          <span>客户端兼容需求</span>
          <select v-model="reqThirdParty">
            <option value="all">不限</option>
            <option value="Both">必须支持第三方订阅 (Clash/小火箭)</option>
            <option value="Proprietary">仅专属客户端</option>
          </select>
        </label>
        <label>
          <span>线路类型筛选</span>
          <select v-model="reqRoute">
            <option value="all">全部线路</option>
            <option value="IEPL">IEPL</option>
            <option value="IPLC">IPLC</option>
            <option value="BGP">BGP</option>
          </select>
        </label>
      </div>

      <p class="tool-note">
        条件说明：已自动排除 <code>Historical</code> 历史档案品牌及 <code>定制套餐</code>，结果按真实数据库 <code>plans.json</code> 中的折算月均价格升序排列（不含优惠码折上折）。
      </p>

      <div class="table-wrap" v-if="matchedPlans.length">
        <table>
          <thead>
            <tr>
              <th>品牌</th>
              <th>套餐名称</th>
              <th>计费方式</th>
              <th>实际付款</th>
              <th>折算月均</th>
              <th>流量</th>
              <th>单GB参考</th>
              <th>详情</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="p in matchedPlans" :key="p.planId">
              <td><strong>{{ p.brandName }}</strong></td>
              <td>{{ p.planName }}</td>
              <td>{{ p.billingCycleRaw }}</td>
              <td class="mono">¥{{ p.priceCNY }}</td>
              <td class="mono">{{ p.monthlyEquivalentCNY ? `¥${p.monthlyEquivalentCNY}` : '一次性' }}</td>
              <td class="mono">{{ p.trafficRaw }}（{{ p.resetCycle }}）</td>
              <td class="mono">{{ p.costPerGB ? `¥${p.costPerGB}/GB` : '—' }}</td>
              <td><a :href="`/brands/${p.brandSlug}/`">档案 →</a></td>
            </tr>
          </tbody>
        </table>
      </div>
      <p v-else class="empty-msg">当前筛选条件下暂无匹配套餐，请适当放宽预算或流量限制。</p>
    </div>

    <!-- 2. Calculator -->
    <div v-if="activeTab === 'calculator'" class="tool-panel">
      <div class="preset-row">
        <span class="preset-label">快速载入光速云实录套餐：</span>
        <button
          v-for="p in plansData.filter((x) => x.brandSlug === 'guangsuyun' && !x.isCustom)"
          :key="p.planId"
          type="button"
          class="btn btn-outline btn-xs"
          @click="loadPresetPlan(p)"
        >
          {{ p.planName.replace('光速云·', '') }} (¥{{ p.priceCNY }})
        </button>
      </div>

      <div class="controls-grid">
        <label>
          <span>实际付款总额 (CNY)</span>
          <input type="number" min="1" v-model.number="calcPrice" />
        </label>
        <label>
          <span>流量额度 (GB)</span>
          <input type="number" min="1" v-model.number="calcTrafficGB" />
        </label>
        <label>
          <span>计费周期</span>
          <select v-model="calcIsOnetime">
            <option :value="false">周期重置（月付/季付/年付）</option>
            <option :value="true">一次性总量（不限时长）</option>
          </select>
        </label>
        <label v-if="!calcIsOnetime">
          <span>周期月数（月=1，年=12）</span>
          <input type="number" min="1" max="36" v-model.number="calcMonths" />
        </label>
      </div>

      <div class="calc-results">
        <div class="calc-card">
          <span>折算月均成本</span>
          <strong class="mono">{{ calcMonthlyEq !== null ? `¥${calcMonthlyEq.toFixed(2)} / 月` : '一次性买断无月均' }}</strong>
        </div>
        <div class="calc-card">
          <span>单 GB 流量成本</span>
          <strong class="mono">{{ calcCostPerGB !== null ? `¥${calcCostPerGB.toFixed(3)} / GB` : '—' }}</strong>
        </div>
      </div>
      <p class="tool-note">
        计算边界：周期套餐按“折算月均 ÷ 每月重置流量”计算；一次性流量包按“总价 ÷ 总流量”计算。实际使用中若存在节点倍率（非 1x），有效流量会相应减少。
      </p>
    </div>

    <!-- 3. Traffic Estimator -->
    <div v-if="activeTab === 'traffic'" class="tool-panel">
      <div class="controls-grid">
        <label>
          <span>每日 4K 流媒体时长：<strong>{{ hours4k }} 小时</strong></span>
          <input type="range" min="0" max="6" step="0.5" v-model.number="hours4k" />
        </label>
        <label>
          <span>每日 1080P 视频时长：<strong>{{ hoursHD }} 小时</strong></span>
          <input type="range" min="0" max="8" step="0.5" v-model.number="hoursWork" v-show="false" />
          <input type="range" min="0" max="8" step="0.5" v-model.number="hoursHD" />
        </label>
        <label>
          <span>每日 AI / 网页办公时长：<strong>{{ hoursWork }} 小时</strong></span>
          <input type="range" min="0" max="12" step="1" v-model.number="hoursWork" />
        </label>
        <label>
          <span>每月大文件/镜像下载 (GB)：<strong>{{ extraDownloadGB }} GB</strong></span>
          <input type="range" min="0" max="300" step="10" v-model.number="extraDownloadGB" />
        </label>
      </div>
      <div class="calc-results">
        <div class="calc-card">
          <span>估算月度所需流量</span>
          <strong class="mono">约 {{ estimatedMonthlyGB }} GB / 月</strong>
        </div>
        <div class="calc-card">
          <span>建议选择档位（含 20% 冗余）</span>
          <strong class="mono">{{ Math.ceil((estimatedMonthlyGB * 1.2) / 50) * 50 }} GB+ / 月</strong>
        </div>
      </div>
      <p class="tool-note">估算基准：4K 视频约 7.2GB/h，1080P 约 2.0GB/h，网页与 AI 文本/代码约 0.15GB/h；未计入系统更新与云盘同步。</p>
    </div>

    <!-- 4. Brand Comparator -->
    <div v-if="activeTab === 'compare'" class="tool-panel">
      <div class="controls-grid">
        <label>
          <span>品牌 A</span>
          <select v-model="compareA">
            <option v-for="b in brandsData" :key="b.slug" :value="b.slug">{{ b.name }} ({{ b.status }})</option>
          </select>
        </label>
        <label>
          <span>品牌 B</span>
          <select v-model="compareB">
            <option v-for="b in brandsData" :key="b.slug" :value="b.slug">{{ b.name }} ({{ b.status }})</option>
          </select>
        </label>
        <label>
          <span>品牌 C</span>
          <select v-model="compareC">
            <option v-for="b in brandsData" :key="b.slug" :value="b.slug">{{ b.name }} ({{ b.status }})</option>
          </select>
        </label>
      </div>

      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>对比维度</th>
              <th v-for="b in comparedBrands" :key="b.slug">{{ b.name }}</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>档案状态</td>
              <td v-for="b in comparedBrands" :key="b.slug"><span class="mono">{{ b.status }}</span></td>
            </tr>
            <tr>
              <td>商业展示序</td>
              <td v-for="b in comparedBrands" :key="b.slug" class="mono">{{ b.displayOrder ? `#${b.displayOrder}` : '未列入主推' }}</td>
            </tr>
            <tr>
              <td>客户端模式</td>
              <td v-for="b in comparedBrands" :key="b.slug">{{ b.clientMode }}</td>
            </tr>
            <tr>
              <td>记载协议</td>
              <td v-for="b in comparedBrands" :key="b.slug" class="mono">{{ b.protocols.join(', ') || '未标注' }}</td>
            </tr>
            <tr>
              <td>记载线路</td>
              <td v-for="b in comparedBrands" :key="b.slug">{{ b.routeTypes.join(', ') || '未标注' }}</td>
            </tr>
            <tr>
              <td>测速记录状态</td>
              <td v-for="b in comparedBrands" :key="b.slug" class="mono">{{ b.speedData.status }}</td>
            </tr>
            <tr>
              <td>优惠码</td>
              <td v-for="b in comparedBrands" :key="b.slug" class="mono">{{ b.promoCode || '无' }}</td>
            </tr>
            <tr>
              <td>详情页</td>
              <td v-for="b in comparedBrands" :key="b.slug"><a :href="`/brands/${b.slug}/`">查看完整档案 →</a></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- 5. Client Query -->
    <div v-if="activeTab === 'clients'" class="tool-panel">
      <div class="controls-grid">
        <label>
          <span>操作系统</span>
          <select v-model="clientOS">
            <option value="all">全部平台</option>
            <option value="Windows">Windows</option>
            <option value="Android">Android</option>
            <option value="iOS">iOS / iPadOS</option>
            <option value="macOS">macOS</option>
            <option value="Linux">Linux</option>
            <option value="OpenWrt">OpenWrt 软路由</option>
          </select>
        </label>
        <label>
          <span>需要支持的协议</span>
          <select v-model="clientProto">
            <option value="all">全部协议</option>
            <option value="VLESS">VLESS</option>
            <option value="Trojan">Trojan</option>
            <option value="Shadowsocks">Shadowsocks</option>
            <option value="Hysteria 2">Hysteria 2</option>
          </select>
        </label>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>客户端</th>
              <th>内核</th>
              <th>维护状态</th>
              <th>订阅格式</th>
              <th>费用</th>
              <th>教程/详情</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="c in filteredClients" :key="c.slug">
              <td><strong>{{ c.name }}</strong></td>
              <td class="mono">{{ c.core }}</td>
              <td class="mono">{{ c.maintenanceStatus }}</td>
              <td>{{ c.subscriptionFormats.join(' / ') }}</td>
              <td>{{ c.pricing }}</td>
              <td><a :href="`/clients/${c.slug}/`">查看 →</a></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- 6. Troubleshooting -->
    <div v-if="activeTab === 'troubleshoot'" class="tool-panel">
      <div class="symptom-tabs">
        <button
          v-for="s in symptoms"
          :key="s.id"
          type="button"
          :class="['btn', selectedSymptom === s.id ? 'btn-primary' : 'btn-outline']"
          @click="selectedSymptom = s.id"
        >
          {{ s.label }}
        </button>
      </div>
      <div class="diag-grid">
        <div class="card">
          <h4>常见原因</h4>
          <ul>
            <li v-for="(c, i) in currentSymptom.causes" :key="i">{{ c }}</li>
          </ul>
        </div>
        <div class="card">
          <h4>排查步骤</h4>
          <ol>
            <li v-for="(a, i) in currentSymptom.actions" :key="i">{{ a }}</li>
          </ol>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
  .toolbox {
    background: var(--bg-card);
    border: 1px solid var(--border-light);
    border-radius: var(--radius-lg);
    padding: 1.5rem;
    box-shadow: var(--shadow-sm);
  }
  .tab-bar {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    border-bottom: 1px solid var(--border-light);
    padding-bottom: 1rem;
    margin-bottom: 1.25rem;
  }
  .tab-bar button {
    padding: 0.5rem 0.9rem;
    border-radius: var(--radius-sm);
    border: 1px solid var(--border-subtle);
    background: var(--bg-mist);
    color: var(--ink-slate);
    font-weight: 600;
    font-size: 0.88rem;
    cursor: pointer;
  }
  .tab-bar button.active {
    background: var(--accent-blue);
    color: #fff;
    border-color: var(--accent-blue);
  }
  .controls-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
    gap: 1rem;
    margin-bottom: 1rem;
  }
  label { display: flex; flex-direction: column; gap: 0.35rem; font-size: 0.86rem; color: var(--ink-slate); }
  input[type="number"], select {
    padding: 0.5rem 0.65rem;
    border: 1px solid var(--border-subtle);
    border-radius: var(--radius-sm);
    font-size: 0.9rem;
    background: #fff;
  }
  .preset-row { display: flex; flex-wrap: wrap; align-items: center; gap: 0.45rem; margin-bottom: 1rem; }
  .preset-label { font-size: 0.84rem; font-weight: 600; color: var(--ink-slate); }
  .btn-xs { padding: 0.3rem 0.6rem; font-size: 0.78rem; }
  .calc-results { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; margin: 1rem 0; }
  .calc-card {
    background: var(--obs-bg);
    color: var(--obs-ink);
    padding: 1rem 1.2rem;
    border-radius: var(--radius-md);
    display: flex;
    flex-direction: column;
    gap: 0.3rem;
  }
  .calc-card span { font-size: 0.78rem; color: var(--obs-muted); }
  .calc-card strong { font-size: 1.35rem; color: #60A5FA; }
  .tool-note { font-size: 0.82rem; color: var(--ink-muted); margin: 0.5rem 0 1rem; }
  .empty-msg { padding: 1.5rem; text-align: center; background: var(--bg-mist); border-radius: var(--radius-md); color: var(--ink-slate); }
  .symptom-tabs { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1rem; }
  .diag-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1rem; }
  .diag-grid h4 { margin: 0 0 0.6rem; }
  .diag-grid ul, .diag-grid ol { margin: 0; padding-left: 1.25rem; display: flex; flex-direction: column; gap: 0.45rem; font-size: 0.9rem; }
</style>
