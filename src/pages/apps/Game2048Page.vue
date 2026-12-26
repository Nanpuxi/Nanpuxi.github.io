<script setup>
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

const size = 4
const grid = ref(createGrid())
const score = ref(0)
const best = ref(Number(localStorage.getItem('2048-best-score') || 0))
const won = ref(false)
const over = ref(false)
let startX = 0
let startY = 0

function createGrid() {
  return Array.from({ length: size }, () => Array(size).fill(0))
}

function addRandomTile() {
  const empty = []
  grid.value.forEach((row, r) => row.forEach((value, c) => {
    if (!value) empty.push([r, c])
  }))
  if (!empty.length) return
  const [r, c] = empty[Math.floor(Math.random() * empty.length)]
  grid.value[r][c] = Math.random() < 0.9 ? 2 : 4
}

function newGame() {
  grid.value = createGrid()
  score.value = 0
  won.value = false
  over.value = false
  addRandomTile()
  addRandomTile()
}

function rotateCW(matrix) {
  return matrix[0].map((_, c) => matrix.map(row => row[c]).reverse())
}

function rotateCCW(matrix) {
  return matrix[0].map((_, c) => matrix.map(row => row[size - 1 - c]))
}

function slideRow(row) {
  const values = row.filter(Boolean)
  let gained = 0
  for (let i = 0; i < values.length - 1; i++) {
    if (values[i] === values[i + 1]) {
      values[i] *= 2
      gained += values[i]
      values.splice(i + 1, 1)
    }
  }
  return { row: [...values, ...Array(size - values.length).fill(0)], gained }
}

function canMove() {
  for (let r = 0; r < size; r++) for (let c = 0; c < size; c++) {
    if (!grid.value[r][c]) return true
    if (c < size - 1 && grid.value[r][c] === grid.value[r][c + 1]) return true
    if (r < size - 1 && grid.value[r][c] === grid.value[r + 1][c]) return true
  }
  return false
}

function move(direction) {
  if (over.value) return
  const before = JSON.stringify(grid.value)
  let next = grid.value.map(row => [...row])
  const rotations = { left: 0, up: 1, right: 2, down: 3 }[direction]
  for (let i = 0; i < rotations; i++) next = rotateCW(next)
  let gained = 0
  next = next.map(row => {
    const result = slideRow(row)
    gained += result.gained
    return result.row
  })
  for (let i = 0; i < rotations; i++) next = rotateCCW(next)
  grid.value = next
  if (gained) {
    score.value += gained
    if (score.value > best.value) {
      best.value = score.value
      localStorage.setItem('2048-best-score', String(best.value))
    }
  }
  if (JSON.stringify(grid.value) !== before) addRandomTile()
  if (grid.value.some(row => row.includes(2048))) won.value = true
  if (!canMove()) over.value = true
}

function keydown(event) {
  const map = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' }
  if (map[event.key]) {
    event.preventEventDefault?.()
    event.preventDefault()
    move(map[event.key])
  }
}

function touchStart(event) {
  startX = event.touches[0].clientX
  startY = event.touches[0].clientY
}

function touchEnd(event) {
  const dx = event.changedTouches[0].clientX - startX
  const dy = event.changedTouches[0].clientY - startY
  if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return
  move(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'))
}

function tileClass(value) {
  return value <= 2048 ? `tile-${value}` : 'tile-super'
}

const cells = computed(() => grid.value.flat())

onMounted(() => {
  newGame()
  window.addEventListener('keydown', keydown)
})
onBeforeUnmount(() => window.removeEventListener('keydown', keydown))
</script>

<template>
  <main class="game2048-page">
    <div class="game2048">
      <header class="game2048-header">
        <div class="game2048-title-row">
          <h1>2048</h1>
          <RouterLink to="/" class="game2048-home">返回主站</RouterLink>
        </div>
        <div class="game2048-scores">
          <div><span>分数</span><strong>{{ score }}</strong></div>
          <div><span>最高分</span><strong>{{ best }}</strong></div>
        </div>
      </header>
      <div class="game2048-sub">
        <p>合并相同数字，拼出 <strong>2048</strong>！</p>
        <button type="button" @click="newGame">新游戏</button>
      </div>
      <div class="game2048-board" @touchstart.passive="touchStart" @touchend.passive="touchEnd">
        <div v-for="(value, index) in cells" :key="index" class="game2048-cell">
          <div v-if="value" class="game2048-tile" :class="tileClass(value)">{{ value }}</div>
        </div>
        <div v-if="won" class="game2048-overlay">
          <p>你赢了！🎉</p>
          <button type="button" @click="won = false">继续挑战</button>
        </div>
        <div v-else-if="over" class="game2048-overlay">
          <p>游戏结束</p>
          <span>最终得分：{{ score }}</span>
          <button type="button" @click="newGame">重新开始</button>
        </div>
      </div>
      <footer>使用方向键或滑动屏幕移动方块</footer>
    </div>
  </main>
</template>
