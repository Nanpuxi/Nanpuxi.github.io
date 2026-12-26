<script setup>
import { computed, ref } from 'vue'

const expression = ref('')
const display = computed(() => expression.value || '0')

function appendValue(value) {
  const operators = ['+', '-', '*', '/']
  const last = expression.value.slice(-1)
  if (operators.includes(value)) {
    if (!expression.value) {
      if (value === '-') expression.value = '-'
    } else if (operators.includes(last)) {
      expression.value = expression.value.slice(0, -1) + value
    } else {
      expression.value += value
    }
  } else if (value === '.') {
    const current = expression.value.split(/[+\-*/]/).pop()
    if (!current.includes('.')) expression.value += expression.value && !operators.includes(last) ? '.' : '0.'
  } else {
    if (expression.value === '0') expression.value = ''
    expression.value += value
  }
}

function calculate() {
  if (!expression.value) return
  try {
    if (!/^[-+*/\d.\s]+$/.test(expression.value)) throw new Error()
    const result = Function(`"use strict"; return (${expression.value})`)()
    if (!Number.isFinite(result)) throw new Error()
    expression.value = String(Number.parseFloat(result.toFixed(10)))
  } catch {
    expression.value = ''
  }
}
</script>

<template>
  <main class="calculator-page">
    <RouterLink to="/" class="calculator-back">← 返回主站</RouterLink>
    <div class="calculator" aria-label="计算器">
      <div class="calculator-display" aria-live="polite">{{ display }}</div>
      <div class="calculator-keys">
        <button class="calculator-key clear" @click="expression = ''">C</button>
        <button class="calculator-key" @click="expression = expression.slice(0,-1)">⌫</button>
        <button class="calculator-key operator" @click="appendValue('/')">÷</button>
        <button class="calculator-key operator" @click="appendValue('*')">×</button>
        <button v-for="n in [7,8,9]" :key="n" class="calculator-key" @click="appendValue(String(n))">{{ n }}</button>
        <button class="calculator-key operator" @click="appendValue('-')">−</button>
        <button v-for="n in [4,5,6]" :key="n" class="calculator-key" @click="appendValue(String(n))">{{ n }}</button>
        <button class="calculator-key operator" @click="appendValue('+')">+</button>
        <button v-for="n in [1,2,3]" :key="n" class="calculator-key" @click="appendValue(String(n))">{{ n }}</button>
        <button class="calculator-key equals" @click="calculate">=</button>
        <button class="calculator-key zero" @click="appendValue('0')">0</button>
        <button class="calculator-key" @click="appendValue('.')">.</button>
      </div>
    </div>
  </main>
</template>
