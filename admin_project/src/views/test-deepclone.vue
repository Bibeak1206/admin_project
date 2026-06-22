<template>
  <div class="test-container">
    <h1>深拷贝功能测试</h1>
    <div class="test-results">
      <div v-for="(test, index) in testResults" :key="index" class="test-item">
        <h3>{{ test.name }}</h3>
        <div class="result">
          <span :class="test.passed ? 'passed' : 'failed'">
            {{ test.passed ? '✓ 通过' : '✗ 失败' }}
          </span>
          <div class="details">{{ test.details }}</div>
        </div>
      </div>
    </div>
    <button @click="runTests">运行测试</button>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { deepClone } from '@/store/modules/user'

interface TestResult {
  name: string
  passed: boolean
  details: string
}

const testResults = ref<TestResult[]>([])

function runTests() {
  testResults.value = []

  // 测试 1: 基本类型
  const num = 123
  const clonedNum = deepClone(num)
  testResults.value.push({
    name: '测试 1: 基本类型拷贝',
    passed: num === clonedNum,
    details: `原始值: ${num}, 拷贝值: ${clonedNum}`,
  })

  // 测试 2: 嵌套对象
  const mockRoute = {
    path: '/system',
    name: 'System',
    meta: {
      title: '系统管理',
      icon: 'setting',
    },
    children: [
      {
        path: '/system/user',
        name: 'User',
        meta: { title: '用户管理' },
      },
    ],
  }
  const clonedRoute = deepClone(mockRoute)
  testResults.value.push({
    name: '测试 2: 嵌套对象拷贝',
    passed: mockRoute !== clonedRoute && mockRoute.children !== clonedRoute.children,
    details: `原始对象和拷贝对象是否不同: ${mockRoute !== clonedRoute}`,
  })

  // 测试 3: 修改拷贝对象不影响原始对象
  clonedRoute.name = 'SystemModified'
  testResults.value.push({
    name: '测试 3: 修改拷贝对象不影响原始对象',
    passed: mockRoute.name === 'System',
    details: `原始路由 name: ${mockRoute.name}, 拷贝路由 name: ${clonedRoute.name}`,
  })

  // 测试 4: 循环引用
  const circularObj: any = { name: 'circular' }
  circularObj.self = circularObj
  const clonedCircular = deepClone(circularObj)
  testResults.value.push({
    name: '测试 4: 循环引用处理',
    passed: clonedCircular !== circularObj && clonedCircular.self === clonedCircular,
    details: `循环引用拷贝成功，指向自身`,
  })

  // 测试 5: 特殊对象类型
  const date = new Date('2024-01-01')
  const clonedDate = deepClone(date)
  testResults.value.push({
    name: '测试 5: Date 对象拷贝',
    passed: date.getTime() === clonedDate.getTime(),
    details: `原始时间: ${date.toISOString()}, 拷贝时间: ${clonedDate.toISOString()}`,
  })

  const regex = /test/g
  const clonedRegex = deepClone(regex)
  testResults.value.push({
    name: '测试 6: RegExp 对象拷贝',
    passed: regex.source === clonedRegex.source && regex.flags === clonedRegex.flags,
    details: `原始正则: ${regex}, 拷贝正则: ${clonedRegex}`,
  })

  // 测试 7: Map 对象
  const map = new Map([['key', 'value']])
  const clonedMap = deepClone(map)
  testResults.value.push({
    name: '测试 7: Map 对象拷贝',
    passed: clonedMap.get('key') === 'value',
    details: `Map 拷贝成功，值: ${clonedMap.get('key')}`,
  })

  // 测试 8: Set 对象
  const set = new Set([1, 2, 3])
  const clonedSet = deepClone(set)
  testResults.value.push({
    name: '测试 8: Set 对象拷贝',
    passed: clonedSet.has(1) && clonedSet.has(2) && clonedSet.has(3),
    details: `Set 拷贝成功，包含元素: ${Array.from(clonedSet).join(', ')}`,
  })

  // 测试 9: 原型链
  function Person(name: string) {
    this.name = name
  }
  Person.prototype.greet = function () {
    return `Hello, ${this.name}`
  }
  const person: any = new (Person as any)('Alice')
  const clonedPerson = deepClone(person)
  testResults.value.push({
    name: '测试 9: 原型链保持',
    passed: clonedPerson.greet() === 'Hello, Alice',
    details: `原型方法可访问: ${clonedPerson.greet()}`,
  })

  // 测试 10: 数组拷贝
  const arr = [1, 2, { name: 'test' }]
  const clonedArr = deepClone(arr)
  testResults.value.push({
    name: '测试 10: 数组拷贝',
    passed: arr !== clonedArr && arr[2] !== clonedArr[2],
    details: `数组拷贝成功，嵌套对象也被拷贝`,
  })
}
</script>

<style scoped>
.test-container {
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;
}

h1 {
  color: #333;
  margin-bottom: 20px;
}

.test-results {
  margin-bottom: 20px;
}

.test-item {
  margin-bottom: 15px;
  padding: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

h3 {
  margin: 0 0 5px 0;
  color: #666;
}

.result {
  display: flex;
  align-items: center;
  gap: 10px;
}

.passed {
  color: #4caf50;
  font-weight: bold;
}

.failed {
  color: #f44336;
  font-weight: bold;
}

.details {
  color: #666;
  font-size: 14px;
}

button {
  padding: 10px 20px;
  background: #1976d2;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:hover {
  background: #1565c0;
}
</style>