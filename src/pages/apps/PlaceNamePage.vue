<script setup>
import { computed, ref } from 'vue'

defineProps({ theme: { type: String, default: 'light' } })
defineEmits(['toggle-theme'])

const suffixList = '坪坡坑塘圩埠埔坝墩垅坊场城堡溪港湾湖池洼沟洲渠涧河滘洞沙山岗岛屿岭集棚楼桥村矶口园围府庄店庙巷路街陂陵寺祠寨营苑郢铺堂镇角里台户丘井屯门卫甸'.split('')
const suffixes = ref(suffixList.map((value, index) => ({ id: index, value, checked: true })))
const count = ref(10)
const placeType = ref('1')
const customType = ref('2')
const customSuffix = ref('')
const results = ref([])
const total = ref(0)
const error = ref('')
const toast = ref(false)

const selectedSuffixes = computed(() => suffixes.value.filter(item => item.checked).map(item => item.value))
const customMode = computed(() => placeType.value === '4')

const sourceChars = '黄岛崂山区李沧区城阳区即墨胶州平度莱州龙口招远海阳中山西岗沙河甘井旅顺金普瓦房庄河长海古塔凌河太和凌海北镇义东岚五莲莒县环翠荣成云龙贾汪泉铜新沂邳丰沛睢宁崇川通海门如皋启东海安如东红花汇川播赤水仁怀桐梓绥阳正凤冈湄潭余庆习水道真秦都杨陵渭兴平彬三原泾乾礼泉永寿长旬邑淳化武功天元芦淞荷塘石峰渌口醴攸茶陵炎陵雨岳湘韶琅南谯天长明光来全椒定凤镜鸠弋湾无为南陵涧西工瀍洛龙偃孟新栾嵩汝宜洛伊古冶开丰润曹妃甸遵迁滦乐亭迁玉田都匀福泉荔波贵定瓮独平塘罗甸顺龙惠三都凯黄施秉三穗镇岑天锦剑台黎榕从雷麻丹兴仁晴贞望册安新华运河泊任黄骅河间沧青东光海兴盐肃献孟梁溪锡惠滨新吴江阴宜兴钟楼武进金坛溧京丹徒扬句秀峰叠彩象雁临桂阳朔灵川灌龙胜资源平乐恭城荔浦鱼鹿融三江万秀长洲龙岑苍藤蒙西昌会理木里盐源德会东宁普金昭喜冕越甘美雷尧侯马霍曲翼襄洪古浮吉乡大宁隰永蒲汾章贡南康赣瑞龙南信大余崇义安远定全宁于兴石康泸丹九龙雅道炉新德白石理稻得邯丛复肥永武临成大涉磁邱鸡广馆魏曲周襄都任南宫沙临内柏隆宁巨鹿新广宗平威清临越柯桥上虞诸暨嵊新浔濂柴桑庐武修永德都湖彭广丰广信玉铅横弋余干鄱万婺昌珠乐浮椒黄路温临玉环三门天仙海高姜兴化靖泰广邗仪宝应竞莲池满清徐涿安高碑蠡涞阜唐容涞望安易博雄顺桃冀深枣武饶安故景阜桥宣下花万崇张康沽尚蔚阳怀涿赤清英连佛阳连端鼎高四广怀封德禅南顺三赤霞坡麻廉吴徐茂电白高化信海吉天涯崖婺金兰义东永武浦磐海江北仑镇奉余慈象宁城关七里西安红永皋榆兴庆西夏灵永贺青云谱新红谷滩安进姑虎丘吴相张家昆太芙蓉天岳开雨望长沙宁浏五华盘龙官西东呈晋富宜石嵩禄寻南明云岩花乌白观清开息修兴青江良邕武横隆马上宾秀英龙琼美鼓台仓晋长福清闽连罗永平瑶庐蜀包富巢小店迎泽杏尖万清阳古交原二惠管上新登密荥巩中桥新华裕井藧鹿辛晋正深无极赵高元赞皇平灵行历槐天历章济莱钢平商道南岗外松香阿双尚木兰方宾通延和沈铁皇浑于辽新康南关宽朝绿双九农榆德江汉硚武洪青蔡江黄新汉桐淳建上下拱江西萧余临锦青武侯成龙泉驿青白新温金堂双流郫大邑蒲新崇彭邛碑莲雁未灞阎临长高周蓝田罗福南宝龙盐坪光荔越海珠天白黄番禺花都南从增万黔涪渝江南北渝长寿永川南川璧铜潼荣开梁武城丰垫云奉巫巫溪秀酉彭和平南开红东西津北武宝静宁蓟浦徐黄杨虹闵嘉松青奉崇静长普阳丰海房通顺昌大怀平密延荃屯元大西沙葵离玄秦建鼓浦栖六合溧高淳南京上海北京天津重庆安庆蚌埠亳池滁阜合肥淮黄山宿铜芜宣常德郴衡怀娄邵湘益永岳株固原吴忠银川中卫花莲基隆嘉义金连苗南澎屏台桃新竹宜云彰龙南宁莆泉三厦漳保沧承德邯衡廊唐邢白城四松通滨德东营菏泽济聊临日泰威潍烟枣淄昌林白银定甘嘉峪金酒兰临陇平庆武张潮东莞佛河惠江揭茂梅汕韶阳云湛肇中珠安鹤济焦开洛漯许周抚赣吉九萍上新鹰安宝汉商铜渭咸延榆太晋临吕朔忻阳运鞍本朝丹抚阜葫锦辽盘铁营鹤黑鸡绥百北崇贵桂河贺来柳钦玉安毕铜遵鄂恩黄荆潜十随天仙咸襄孝仙昌哈和田昆塔巴成都达广甘凉眉泸绵内遂雅资自杭湖嘉丽衢绍台温舟保楚大理德红昆丽临怒普曲文玉昭白沙保昌澄儋定东方乐临陵琼三屯万果黄西宁玉常淮南京南苏宿泰无锡徐盐扬镇'.split('')

const reality = new Set(['河北','河南','河西','河东','湖北','湖南','湖东','湖西','江北','江南','江西','江东','山西','山东','山南','山北','南京','成都','北京','上海','南昌','九江','长沙','西宁','天津','长春','金华','广东','广西','玉林','北海','南海','东海','西海','海东','海西','海南','海北','海口','湖口','河口','南宁','深圳','江宁','怀化','吉林','四川','江苏','白云','开平','天水','济宁','青岛','昌江','昌吉','昌平','大同','德昌','清河','运河','韶关','黄河','长江','宜昌','许昌','文昌','荣昌','云南','青海','宁夏','重庆','桂林','东京','大连','宁波','贵州','广州','苏州','福州','抚州','湖州','沧州','朔州','忻州','锦州','徐州','常州','温州','衢州','滁州','宿州','亳州','池州','泉州','漳州','赣州','德州','滨州','鄂州','荆州','随州','梅州','惠州','潮州','柳州','扬州','杭州','永州','贺州','台州','泰州','兰州','郑州','梧州','钦州','泸州','达州','伊州','原州','瓜州','肃州','甘州','凉州','秦州','商州','华州','耀州','播州','盘州','巴州','叙州','利州','安州','崇州','彭州','开州','万州','儋州','崖州','龙州','江州','象州','宜州','玉州','全州','横州','连州','端州','化州','高州','雷州','靖州','黄州','襄州','邓州','陕州','禹州','孟州','林州','汝州','兖州','青州','莱州','滕州','胶州','信州','袁州','吉州','宣州','徽州','鄞州','润州','海州','通州','邳州','肇州','银州','盖州','金州','霍州','泽州','潞州','云州','深州','冀州','霸州','定州','涿州','滦州','晋州','蓟州','安庆','西安','宝安','庆安','延安','新安','兴安','泰安','永安','长安','海安','定安','吉安','广安','六安','雅安','淮安','东安','大安','北安','南安','江安','瑞安','武安','雄安','迁安','平安','阳江','丹阳','山阳','江阳','南阳','庆阳','沈阳','贵阳','德阳','安阳','洛阳','揭阳','辽阳','朝阳','信阳','濮阳','襄阳','衡阳','岳阳','绵阳','资阳','紫阳','咸阳','溧阳','射阳','沭阳','东阳','富阳','阜阳','松阳','鄱阳','浏阳','汉阳','邵阳','简阳','合阳','华山','山上','高山','秀山','登山','中山','黄山','乐山','江山','大山','唐山','文山','韶山','青山','南山','东山','深山','阳山','天山','惠山','珠山','长山','泰山','白山','钟山','潜山','嵩山','鞍山','西山','昆山','新山','洋山','花山','房山','骊山','金山','舟山','眉山','宝山','保山','庐山','台山','鹤山','铅山','合山','含山','密山','乳山','梁山','凉山','佛山'])

function randomChar() {
  return sourceChars[Math.floor(Math.random() * sourceChars.length)]
}

function addSuffix() {
  const value = customSuffix.value.trim()
  if (!value) return
  if (suffixes.value.some(item => item.value === value)) {
    customSuffix.value = ''
    return
  }
  suffixes.value.push({ id: Date.now(), value, checked: true })
  customSuffix.value = ''
}

function setAll(checked) {
  suffixes.value.forEach(item => { item.checked = checked })
}

function generate() {
  const amount = Math.floor(Number(count.value))
  if (!Number.isFinite(amount) || amount < 1) {
    error.value = '错误：生成数量必须大于 0'
    return
  }
  if (amount > 1000) {
    error.value = '错误：一次性最多生成 1000 个地名'
    return
  }
  if (customMode.value && selectedSuffixes.value.length === 0) {
    error.value = '请至少选择一个后缀'
    return
  }
  error.value = ''
  const generated = []
  let attempts = 0
  while (generated.length < amount && attempts < amount * 10) {
    attempts++
    const first = randomChar()
    const second = randomChar()
    const suffix = customMode.value
      ? selectedSuffixes.value[Math.floor(Math.random() * selectedSuffixes.value.length)]
      : suffixes.value[Math.floor(Math.random() * suffixes.value.length)].value

    let name
    if (placeType.value === '1') name = first + second
    else if (placeType.value === '2') name = first + suffix
    else if (placeType.value === '3') name = first + second + suffix
    else name = customType.value === '2' ? first + suffix : first + second + suffix

    if (reality.has(name) || first === second) continue
    generated.push(name)
  }
  results.value = generated
  total.value += generated.length
  if (generated.length < amount) error.value = `注意：成功生成 ${generated.length} 个地名`
}

async function copyName(index) {
  const value = results.value[index]
  try {
    await navigator.clipboard.writeText(value)
  } catch {
    const textarea = document.createElement('textarea')
    textarea.value = value
    document.body.appendChild(textarea)
    textarea.select()
    document.execCommand('copy')
    document.body.removeChild(textarea)
  }
  toast.value = true
  setTimeout(() => { toast.value = false }, 600)
}
</script>

<template>
  <main class="place-page">
    <nav class="place-nav">
      <RouterLink to="/" class="place-brand">返回首页</RouterLink>
      <div class="place-nav-links">
        <RouterLink to="/sponsor.html">赞助</RouterLink>
        <button class="theme-toggle" type="button" @click="$emit('toggle-theme')">{{ theme === 'dark' ? '☀️' : '🌙' }}</button>
      </div>
    </nav>
    <div class="place-container">
      <header class="place-header">
        <h1>地名生成器</h1>
        <p>作者：南京精灵的灵芝，南浦Xi</p>
      </header>

      <section class="place-panel">
        <label class="place-field">
          <span>生成数量</span>
          <input v-model.number="count" type="number" min="1" max="1000">
        </label>

        <fieldset class="place-field">
          <legend>地名类型</legend>
          <div class="place-radios">
            <label><input v-model="placeType" type="radio" value="1"> 两字地名（无后缀）</label>
            <label><input v-model="placeType" type="radio" value="2"> 两字地名（有后缀）</label>
            <label><input v-model="placeType" type="radio" value="3"> 三字地名（有后缀）</label>
            <label><input v-model="placeType" type="radio" value="4"> 自定义地名</label>
          </div>
        </fieldset>

        <div v-if="customMode" class="place-suffixes">
          <div class="place-suffix-head">
            <strong>地名后缀</strong>
            <div>
              <button type="button" class="place-mini" @click="setAll(true)">全部选中</button>
              <button type="button" class="place-mini" @click="setAll(false)">取消全部</button>
            </div>
          </div>
          <div class="place-suffix-grid">
            <label v-for="suffix in suffixes" :key="suffix.id"><input v-model="suffix.checked" type="checkbox"> {{ suffix.value }}</label>
          </div>
          <div class="place-add">
            <input v-model="customSuffix" type="text" maxlength="2" placeholder="输入后缀" @keydown.enter.prevent="addSuffix">
            <button type="button" class="place-mini" @click="addSuffix">添加</button>
          </div>
          <p class="place-current">当前后缀：{{ selectedSuffixes.length ? selectedSuffixes.join(' ') : '请至少选择一个后缀' }}</p>
          <div class="place-radios place-custom-type">
            <label><input v-model="customType" type="radio" value="2"> 二字</label>
            <label><input v-model="customType" type="radio" value="3"> 三字</label>
          </div>
        </div>

        <button type="button" class="place-generate" @click="generate">生成地名</button>
        <p v-if="error" class="place-error">{{ error }}</p>
      </section>

      <section class="place-results">
        <div class="place-result-head">
          <h2>生成结果</h2>
          <span>已生成：{{ results.length }} 个</span>
        </div>
        <ol>
          <li v-for="(name, index) in results" :key="`${name}-${index}`" @click="copyName(index)">
            <span>{{ index + 1 }}</span>{{ name }}
          </li>
        </ol>
      </section>
      <div class="place-info">
        <p>本程序由 南京精灵的灵芝 开发，南浦Xi 改编</p>
        <p>该工具使用地名用字和常用后缀生成名称</p>
      </div>
      <p class="place-total">已生成地名总数：{{ total }}</p>
    </div>
    <div class="place-toast" :class="{ show: toast }">已复制</div>
  </main>
</template>

<style scoped>
.place-page { min-height: 100vh; }
.place-nav { max-width: 960px; margin: 0 auto; padding: 20px 48px; display: flex; justify-content: space-between; align-items: center; }
.place-brand { color: var(--text); font-size: 18px; font-weight: 800; text-decoration: none; }
.place-nav-links { display: flex; align-items: center; gap: 16px; }
.place-nav-links a { color: var(--text); font-size: 14px; font-weight: 700; text-decoration: none; }
.place-container { max-width: 800px; margin: 0 auto; padding: 40px 24px 60px; }
.place-header { margin-bottom: 32px; text-align: center; }
.place-header h1 { margin-bottom: 8px; font-size: 36px; }
.place-header p { color: var(--text-mute); }
.place-panel, .place-results { margin-bottom: 24px; padding: 24px; border: 1px solid var(--card-border); border-radius: 14px; background: var(--card-bg); text-align: left; }
.place-field { display: block; margin-bottom: 18px; border: 0; }
.place-field > span, .place-field legend { display: block; margin-bottom: 8px; color: var(--text); font-size: 14px; font-weight: 700; }
.place-field input[type="number"], .place-field input[type="text"], .place-add input { width: 100%; padding: 10px 14px; border: 1.5px solid var(--card-border); border-radius: 10px; background: var(--bg); color: var(--text); }
.place-radios { display: flex; flex-wrap: wrap; gap: 10px 20px; }
.place-radios label { display: flex; align-items: center; gap: 6px; color: var(--text-soft); cursor: pointer; }
.place-radios input { accent-color: var(--accent); }
.place-suffixes { margin-bottom: 18px; padding: 12px; border: 1px solid var(--card-border); border-radius: 10px; background: var(--tag-bg); }
.place-suffix-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
.place-mini { padding: 4px 10px; border: 1px solid var(--card-border); border-radius: 8px; background: var(--bg); color: var(--text); cursor: pointer; }
.place-suffix-grid { max-height: 200px; display: grid; grid-template-columns: repeat(auto-fill, minmax(72px, 1fr)); gap: 6px; overflow-y: auto; }
.place-suffix-grid label { color: var(--text-soft); font-size: 13px; }
.place-add { display: flex; gap: 8px; margin-top: 12px; }
.place-add input { flex: 1; }
.place-current { margin-top: 10px; color: var(--text-mute); font-size: 13px; }
.place-custom-type { justify-content: center; margin-top: 8px; }
.place-generate { width: 100%; padding: 12px; border: 0; border-radius: 10px; background: var(--accent); color: #fff; cursor: pointer; font-weight: 800; }
.place-error { margin-top: 10px; color: var(--badge-red-fg); font-size: 13px; }
.place-result-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
.place-results ol { max-height: 440px; overflow-y: auto; list-style: none; }
.place-results li { display: flex; align-items: center; gap: 12px; padding: 10px 12px; border-bottom: 1px solid var(--card-border); cursor: pointer; }
.place-results li:hover { background: var(--tag-bg); }
.place-results li span { color: var(--text-faint); font-size: 12px; }
.place-info { color: var(--text-mute); font-size: 13px; text-align: center; }
.place-total { position: fixed; right: 16px; bottom: 16px; padding: 6px 12px; border: 1px solid var(--card-border); border-radius: 20px; background: var(--card-bg); color: var(--text-mute); font-size: 12px; }
.place-toast { position: fixed; left: 50%; bottom: 40px; z-index: 999; padding: 10px 22px; border-radius: 8px; background: #333; color: #fff; opacity: 0; transform: translate(-50%,20px); transition: .25s; }
.place-toast.show { opacity: 1; transform: translate(-50%,0); }
@media (max-width: 700px) { .place-nav { padding-inline: 20px; } .place-container { padding-inline: 16px; } .place-suffix-head { align-items: flex-start; gap: 8px; } }
</style>
