<script setup>
import { computed, ref } from 'vue'

defineProps({ theme: { type: String, default: 'light' } })
defineEmits(['toggle-theme'])

const activeTab = ref('loan')
const tabs = [
  ['loan', '房贷月供'], ['tax', '个税 / 年终奖'], ['fx', '汇率换算'],
  ['deal', '折扣比价'], ['unit', '单位换算'], ['calc', '计算器']
]

const loanAmount = ref(100)
const loanRate = ref(3.5)
const loanYears = ref(30)
const loanType = ref('bx')
const loanPrepay = ref('')
const loanPrepayMonth = ref(36)
const loanPrepayMode = ref('less')
const loanResult = ref(null)

function money(value, digits = 2) {
  if (!Number.isFinite(value)) return '-'
  return value.toLocaleString('zh-CN', { minimumFractionDigits: digits, maximumFractionDigits: digits })
}

function calculateLoan() {
  const principal = Number(loanAmount.value) * 10000
  const months = Math.round(Number(loanYears.value) * 12)
  const rate = Number(loanRate.value) / 100 / 12
  if (!(principal > 0) || !(months > 0)) return
  let balance = principal
  let interestTotal = 0
  let paidTotal = 0
  let firstPayment = 0
  const rows = []
  let monthly = loanType.value === 'bx'
    ? (rate === 0 ? principal / months : principal * rate * (1 + rate) ** months / ((1 + rate) ** months - 1))
    : principal / months
  for (let month = 1; month <= months && balance > .01; month++) {
    const interest = balance * rate
    let principalPart = loanType.value === 'bx' ? monthly - interest : monthly
    principalPart = Math.min(principalPart, balance)
    const prepay = Number(loanPrepay.value)
    if (prepay > 0 && month === Number(loanPrepayMonth.value) && balance > 0) {
      const extra = Math.min(prepay * 10000, balance - principalPart)
      principalPart += extra
    }
    if (month === 1) firstPayment = principalPart + interest
    const payment = principalPart + interest
    balance -= principalPart
    interestTotal += interest
    paidTotal += payment
    if (month % 12 === 0 || month === months || balance <= .01) {
      rows.push({ year: Math.ceil(month / 12), payment, principal: principalPart, interest, balance: Math.max(0, balance) })
    }
  }
  loanResult.value = {
    firstPayment, interestTotal, paidTotal,
    months: rows.at(-1)?.year * 12 || months,
    rows
  }
}

const salary = ref(15000)
const bonus = ref('')
const socialRate = ref(22.5)
const taxResult = ref(null)

function taxAmount(income) {
  const brackets = [[36000,.03,0],[144000,.10,2520],[300000,.20,16920],[420000,.25,31920],[660000,.30,52920],[960000,.35,85920],[Infinity,.45,181920]]
  for (const [limit, rate, quick] of brackets) if (income <= limit) return Math.max(0, income * rate - quick)
  return 0
}

function calculateTax() {
  const monthlySalary = Number(salary.value)
  const social = monthlySalary * Number(socialRate.value) / 100
  const monthly = []
  let cumulativeTax = 0
  let netTotal = 0
  for (let month = 1; month <= 12; month++) {
    const taxable = Math.max(0, monthlySalary * month - 5000 * month - social * month)
    const totalTax = taxAmount(taxable)
    const monthlyTax = Math.max(0, totalTax - cumulativeTax)
    cumulativeTax = totalTax
    const net = monthlySalary - social - monthlyTax
    netTotal += net
    monthly.push({ month, gross: monthlySalary, social, tax: monthlyTax, net })
  }
  const award = Math.max(0, Number(bonus.value) || 0)
  let bonusTax = 0
  if (award) {
    const base = award / 12
    const bracket = base <= 3000 ? [.03,0] : base <= 12000 ? [.10,210] : base <= 25000 ? [.20,1410] : base <= 35000 ? [.25,2660] : base <= 55000 ? [.30,4410] : base <= 80000 ? [.35,7160] : [.45,15160]
    bonusTax = Math.max(0, award * bracket[0] - bracket[1])
  }
  taxResult.value = { monthly, social, bonusTax, netTotal: netTotal + award - bonusTax, yearTax: cumulativeTax + bonusTax }
}

const fxAmount = ref(100)
const fxFrom = ref('USD')
const fxTo = ref('CNY')
const fxRates = ref({
  CNY: 1, USD: 6.7351, EUR: 7.6215, JPY: .042727, HKD: .858420, GBP: 8.8918,
  AUD: 4.6959, SGD: 5.2607, CHF: 8.0608, CAD: 4.7341, KRW: .004958,
  NZD: 3.7899, MOP: .832986, MYR: 1.6483, RUB: .079958, ZAR: .410004
})
const fxNames = { CNY:'人民币',USD:'美元',EUR:'欧元',JPY:'日元',HKD:'港元',GBP:'英镑',AUD:'澳元',SGD:'新加坡元',CHF:'瑞士法郎',CAD:'加元',KRW:'韩元',NZD:'新西兰元',MOP:'澳门元',MYR:'林吉特',RUB:'卢布',ZAR:'兰特' }
const fxCurrencyCodes = computed(() => Object.keys(fxRates.value))
const fxResult = computed(() => Number(fxAmount.value || 0) * fxRates.value[fxFrom.value] / fxRates.value[fxTo.value])

function swapFx() {
  const from = fxFrom.value
  fxFrom.value = fxTo.value
  fxTo.value = from
}

async function updateFx() {
  try {
    const response = await fetch('https://open.er-api.com/v6/latest/CNY')
    const data = await response.json()
    let count = 0
    for (const code of fxCurrencyCodes.value) {
      if (code !== 'CNY' && data.rates?.[code] > 0) {
        fxRates.value[code] = 1 / data.rates[code]
        count++
      }
    }
  } catch {
    // 失败时保留内置汇率
  }
}

const originalPrice = ref(599)
const plans = ref([
  { name: '官方店：直接打折', discount: 8.5, full: '', coupon: '' },
  { name: '平台：满减叠加', discount: 10, full: '满300减50,满600减120', coupon: '满200减20' }
])
const dealResult = ref([])
function parseFull(text, price) {
  let cut = 0
  for (const match of String(text).matchAll(/满\s*([\d.]+)\s*减\s*([\d.]+)/g)) {
    if (price >= Number(match[1])) cut = Math.max(cut, Number(match[2]))
  }
  return cut
}
function parseCoupon(text) {
  const match = String(text).replace(/\s/g, '').match(/^(?:满([\d.]+))?减([\d.]+)$/)
  return match ? { limit: Number(match[1] || 0), cut: Number(match[2]) } : null
}
function calculateDeals() {
  const price = Number(originalPrice.value)
  if (!(price > 0)) return
  dealResult.value = plans.value.map(plan => {
    const discounted = price * (plan.discount > 0 && plan.discount <= 10 ? plan.discount / 10 : 1)
    const fullCut = parseFull(plan.full, discounted)
    const afterFull = discounted - fullCut
    const coupon = parseCoupon(plan.coupon)
    const couponCut = coupon && afterFull >= coupon.limit ? coupon.cut : 0
    const final = Math.max(0, afterFull - couponCut)
    return { ...plan, discounted, fullCut, couponCut, final, discountRate: final / price * 10 }
  }).sort((a,b) => a.final - b.final)
}
function addPlan() { plans.value.push({ name: '新方案', discount: 10, full: '', coupon: '' }) }

const unitCategories = {
  长度: [['米',1],['千米',1000],['厘米',.01],['毫米',.001],['英寸',.0254],['英尺',.3048],['市里',500]],
  重量: [['千克',1],['克',.001],['吨',1000],['磅',.45359237],['市斤',.5]],
  面积: [['平方米',1],['平方千米',1e6],['公顷',10000],['亩',666.6666667],['英亩',4046.8564224]],
  体积: [['升',1],['毫升',.001],['立方米',1000],['立方英尺',28.316846592]],
  时间: [['秒',1],['分钟',60],['小时',3600],['天',86400],['周',604800]],
  温度: [['摄氏度',null],['华氏度',null],['开尔文',null]]
}
const unitCategory = ref('长度')
const unitFrom = ref('米')
const unitTo = ref('千米')
const unitValue = ref(1)
const unitUnits = computed(() => unitCategories[unitCategory.value])
const unitResult = computed(() => {
  const from = unitUnits.value.find(unit => unit[0] === unitFrom.value)
  const to = unitUnits.value.find(unit => unit[0] === unitTo.value)
  if (unitCategory.value === '温度') {
    let c = unitFrom.value === '摄氏度' ? Number(unitValue.value) : unitFrom.value === '华氏度' ? (Number(unitValue.value)-32)*5/9 : Number(unitValue.value)-273.15
    return unitTo.value === '摄氏度' ? c : unitTo.value === '华氏度' ? c*9/5+32 : c+273.15
  }
  return Number(unitValue.value) * from[1] / to[1]
})
function changeUnitCategory() {
  const units = unitUnits.value
  unitFrom.value = units[0][0]
  unitTo.value = units[1]?.[0] || units[0][0]
}
function swapUnits() { [unitFrom.value, unitTo.value] = [unitTo.value, unitFrom.value] }

const calcExpression = ref('')
const calcHistory = ref([])
const calcResult = computed(() => {
  const expression = calcExpression.value.trim()
  if (!expression) return '等待输入'
  if (!/^[-+*/().\d\s]+$/.test(expression)) return '表达式错误'
  try {
    const result = Function(`"use strict"; return (${expression.replace(/×/g,'*').replace(/÷/g,'/')})`)()
    if (!Number.isFinite(result)) return '表达式错误'
    return String(Number(result.toPrecision(15)))
  } catch { return '表达式错误' }
})
function appendCalc(value) {
  if (value === 'C') calcExpression.value = ''
  else if (value === '⌫') calcExpression.value = calcExpression.value.slice(0,-1)
  else if (value === '=') {
    if (calcResult.value !== '表达式错误' && calcResult.value !== '等待输入') {
      calcHistory.value.unshift({ expression: calcExpression.value, result: calcResult.value })
      calcHistory.value = calcHistory.value.slice(0,10)
    }
  } else calcExpression.value += value
}
</script>

<template>
  <main class="tools-page">
    <div class="tools-wrap">
      <header class="tools-header">
        <div><h1>算钱工具箱</h1><p>房贷 · 个税 · 汇率 · 比价 · 单位 · 计算器</p></div>
        <div class="tools-header-actions">
          <RouterLink to="/">↩ 返回主站</RouterLink>
          <button type="button" @click="$emit('toggle-theme')">{{ theme === 'dark' ? '☀️ 浅色' : '🌙 深色' }}</button>
        </div>
      </header>

      <nav class="tools-tabs">
        <button v-for="[id,label] in tabs" :key="id" type="button" :class="{ active: activeTab === id }" @click="activeTab = id">{{ label }}</button>
      </nav>

      <section v-if="activeTab === 'loan'" class="tools-card">
        <h2>房贷月供计算器</h2>
        <p class="tools-hint">支持等额本息、等额本金和提前还款估算。</p>
        <div class="tools-grid tools-grid-3">
          <label>贷款金额（万元）<input v-model.number="loanAmount" type="number"></label>
          <label>年利率（%）<input v-model.number="loanRate" type="number"></label>
          <label>贷款年限<input v-model.number="loanYears" type="number"></label>
        </div>
        <div class="tools-grid tools-grid-2 tools-mt">
          <label>还款方式<select v-model="loanType"><option value="bx">等额本息（月供固定）</option><option value="bj">等额本金（月供递减）</option></select></label>
          <label>提前还款（万元）<input v-model="loanPrepay" type="number" placeholder="可留空"></label>
        </div>
        <div class="tools-grid tools-grid-2 tools-mt">
          <label>提前还款月份<input v-model.number="loanPrepayMonth" type="number"></label>
          <label>提前还款后<select v-model="loanPrepayMode"><option value="less">减少月供</option><option value="short">缩短期限</option></select></label>
        </div>
        <button class="tools-act" type="button" @click="calculateLoan">计算</button>
        <div v-if="loanResult" class="tools-result-grid tools-mt">
          <div><span>首期月供</span><strong>{{ money(loanResult.firstPayment) }} 元</strong></div>
          <div><span>支付利息</span><strong>{{ money(loanResult.interestTotal/10000) }} 万元</strong></div>
          <div><span>本息合计</span><strong>{{ money(loanResult.paidTotal/10000) }} 万元</strong></div>
        </div>
      </section>

      <section v-if="activeTab === 'tax'" class="tools-card">
        <h2>工资个税 / 年终奖计税</h2>
        <p class="tools-hint">按累计预扣法估算月度个税，并单独计算年终奖。</p>
        <div class="tools-grid tools-grid-2">
          <label>税前月薪（元）<input v-model.number="salary" type="number"></label>
          <label>年终奖（元）<input v-model="bonus" type="number"></label>
        </div>
        <label class="tools-mt">五险一金个人比例（%）<input v-model.number="socialRate" type="number"></label>
        <button class="tools-act tools-mt" type="button" @click="calculateTax">计算</button>
        <div v-if="taxResult" class="tools-result-grid tools-mt">
          <div><span>全年到手</span><strong>{{ money(taxResult.netTotal) }} 元</strong></div>
          <div><span>全年个税含年终奖</span><strong>{{ money(taxResult.yearTax) }} 元</strong></div>
          <div><span>年终奖个税</span><strong>{{ money(taxResult.bonusTax) }} 元</strong></div>
        </div>
      </section>

      <section v-if="activeTab === 'fx'" class="tools-card">
        <h2>汇率换算</h2>
        <p class="tools-hint">内置人民币参考汇率，可尝试联网更新。</p>
        <div class="tools-grid tools-grid-3">
          <label>金额<input v-model.number="fxAmount" type="number"></label>
          <label>从<select v-model="fxFrom"><option v-for="code in fxCurrencyCodes" :key="code" :value="code">{{ fxNames[code] }} {{ code }}</option></select></label>
          <label>到<select v-model="fxTo"><option v-for="code in fxCurrencyCodes" :key="code" :value="code">{{ fxNames[code] }} {{ code }}</option></select></label>
        </div>
        <div class="tools-result-grid tools-mt">
          <div><span>{{ fxAmount }} {{ fxFrom }}</span><strong>{{ money(fxResult, fxResult >= 100 ? 2 : 4) }} {{ fxTo }}</strong></div>
        </div>
        <button class="tools-ghost tools-mt" type="button" @click="swapFx">交换货币</button>
        <button class="tools-ghost" type="button" @click="updateFx">联网更新汇率</button>
      </section>

      <section v-if="activeTab === 'deal'" class="tools-card">
        <h2>折扣 / 满减 / 优惠券比价</h2>
        <label>商品原价（元）<input v-model.number="originalPrice" type="number"></label>
        <div v-for="(plan,index) in plans" :key="index" class="deal-plan">
          <input v-model="plan.name" type="text" aria-label="方案名称">
          <div class="tools-grid tools-grid-3">
            <label>折扣<input v-model.number="plan.discount" type="number" placeholder="10 不打折"></label>
            <label>满减<input v-model="plan.full" type="text" placeholder="满300减50"></label>
            <label>优惠券<input v-model="plan.coupon" type="text" placeholder="满200减20"></label>
          </div>
          <button type="button" class="tools-ghost" @click="plans.splice(index,1)">删除</button>
        </div>
        <button class="tools-ghost" type="button" @click="addPlan">+ 添加方案</button>
        <button class="tools-act" type="button" @click="calculateDeals">比价</button>
        <div v-if="dealResult.length" class="tools-table-wrap">
          <table><thead><tr><th>方案</th><th>折后</th><th>满减</th><th>优惠券</th><th>到手价</th></tr></thead><tbody><tr v-for="row in dealResult" :key="row.name"><td>{{ row.name }}</td><td>{{ money(row.discounted) }}</td><td>-{{ money(row.fullCut) }}</td><td>-{{ money(row.couponCut) }}</td><td><b>{{ money(row.final) }}</b></td></tr></tbody></table>
        </div>
      </section>

      <section v-if="activeTab === 'unit'" class="tools-card">
        <h2>单位换算</h2>
        <div class="tools-grid tools-grid-3">
          <label>类别<select v-model="unitCategory" @change="changeUnitCategory"><option v-for="category in Object.keys(unitCategories)" :key="category">{{ category }}</option></select></label>
          <label>从<select v-model="unitFrom"><option v-for="unit in unitUnits" :key="unit[0]">{{ unit[0] }}</option></select></label>
          <label>到<select v-model="unitTo"><option v-for="unit in unitUnits" :key="unit[0]">{{ unit[0] }}</option></select></label>
        </div>
        <div class="tools-grid tools-grid-2 tools-mt">
          <label>{{ unitFrom }}<input v-model.number="unitValue" type="number"></label>
          <label>{{ unitTo }}<input :value="Number(unitResult.toPrecision(10)).toString()" readonly></label>
        </div>
        <button class="tools-ghost tools-mt" type="button" @click="swapUnits">⇄ 交换单位</button>
      </section>

      <section v-if="activeTab === 'calc'" class="tools-card">
        <h2>计算器</h2>
        <input v-model="calcExpression" class="tools-calc-input" type="text" placeholder="输入算式，如 1.5*3+2">
        <div class="tools-calc-result"><strong>{{ calcResult }}</strong></div>
        <div class="tools-keypad">
          <button v-for="key in ['C','⌫','(',')','7','8','9','/','4','5','6','*','1','2','3','-','.','0','=','+']" :key="key" type="button" @click="appendCalc(key)">{{ key }}</button>
        </div>
        <div v-if="calcHistory.length" class="tools-history">
          <button v-for="item in calcHistory" :key="item.expression" type="button" @click="calcExpression = item.expression">{{ item.expression }} = {{ item.result }}</button>
        </div>
      </section>
    </div>
  </main>
</template>

<style scoped>
.tools-page { min-height: 100vh; background: var(--bg); color: var(--text); }
.tools-wrap { max-width: 980px; margin: 0 auto; padding: 28px 20px 70px; }
.tools-header { display: flex; justify-content: space-between; align-items: center; gap: 16px; flex-wrap: wrap; }
.tools-header h1 { margin: 0; font-size: 22px; }
.tools-header p { margin-top: 4px; color: var(--text-mute); font-size: 13px; }
.tools-header-actions { display: flex; gap: 8px; }
.tools-header-actions a, .tools-header-actions button { padding: 7px 14px; border: 1px solid var(--card-border); border-radius: 999px; background: var(--card-bg); color: var(--text); text-decoration: none; cursor: pointer; }
.tools-tabs { display: flex; flex-wrap: wrap; gap: 8px; margin: 24px 0 18px; }
.tools-tabs button { padding: 7px 15px; border: 1px solid var(--card-border); border-radius: 999px; background: transparent; color: var(--text-mute); cursor: pointer; }
.tools-tabs button.active { border-color: var(--accent); background: var(--tag-bg); color: var(--text); font-weight: 700; }
.tools-card { margin-bottom: 16px; padding: 18px; border: 1px solid var(--card-border); border-radius: 12px; background: var(--card-bg); }
.tools-card h2 { margin-bottom: 4px; font-size: 16px; }
.tools-hint { margin-bottom: 14px; color: var(--text-mute); font-size: 13px; }
.tools-grid { display: grid; gap: 14px; }
.tools-grid-2 { grid-template-columns: repeat(2,1fr); }
.tools-grid-3 { grid-template-columns: repeat(3,1fr); }
.tools-grid label, .tools-card > label { display: flex; flex-direction: column; gap: 6px; color: var(--text-mute); font-size: 12px; }
.tools-grid input, .tools-grid select, .tools-card > label input { width: 100%; padding: 9px 11px; border: 1px solid var(--card-border); border-radius: 8px; background: var(--bg); color: var(--text); outline: none; }
.tools-mt { margin-top: 14px; }
.tools-act, .tools-ghost { margin-top: 12px; margin-right: 8px; padding: 8px 16px; border-radius: 8px; cursor: pointer; }
.tools-act { border: 0; background: var(--accent); color: #fff; }
.tools-ghost { border: 1px solid var(--card-border); background: transparent; color: var(--text); }
.tools-result-grid { display: grid; grid-template-columns: repeat(auto-fit,minmax(160px,1fr)); gap: 12px; }
.tools-result-grid div { padding: 12px 14px; border-radius: 10px; background: var(--tag-bg); }
.tools-result-grid span { display: block; color: var(--text-mute); font-size: 12px; }
.tools-result-grid strong { display: block; margin-top: 3px; font-size: 18px; }
.deal-plan { margin-top: 14px; margin-bottom: 10px; padding: 12px; border: 1px solid var(--card-border); border-radius: 10px; }
.deal-plan > input { width: 100%; margin-bottom: 10px; padding: 8px 10px; border: 1px solid var(--card-border); border-radius: 8px; background: var(--bg); color: var(--text); }
.tools-table-wrap { max-height: 340px; margin-top: 14px; overflow: auto; border: 1px solid var(--card-border); border-radius: 10px; }
.tools-table-wrap table { width: 100%; border-collapse: collapse; font-size: 13px; }
.tools-table-wrap th, .tools-table-wrap td { padding: 7px 10px; border-bottom: 1px solid var(--card-border); text-align: right; white-space: nowrap; }
.tools-table-wrap th:first-child, .tools-table-wrap td:first-child { text-align: left; }
.tools-calc-input { width: 100%; padding: 14px 16px; border: 2px solid var(--card-border); border-radius: 10px; background: var(--bg); color: var(--text); font-family: monospace; }
.tools-calc-result { margin: 12px 0; padding: 14px 16px; border-radius: 10px; background: var(--tag-bg); color: var(--accent); font-size: 22px; }
.tools-keypad { display: grid; grid-template-columns: repeat(4,1fr); gap: 8px; }
.tools-keypad button { height: 46px; border: 1px solid var(--card-border); border-radius: 10px; background: var(--bg); color: var(--text); cursor: pointer; }
.tools-history { display: grid; gap: 4px; margin-top: 12px; }
.tools-history button { padding: 7px 10px; border: 0; border-radius: 6px; background: var(--tag-bg); color: var(--text); text-align: left; cursor: pointer; }
@media (max-width: 760px) { .tools-grid-2, .tools-grid-3 { grid-template-columns: 1fr; } .tools-header { align-items: flex-start; } }
</style>
