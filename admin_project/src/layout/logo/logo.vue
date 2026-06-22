<template>
  <div class="logo" v-if="setting.logoHidden">
    <img :src="setting.logo" alt="" class="logo_img" />
    <span class="typewriter" v-if="!fold">
      {{ displayedTitle }}
      <span v-if="typing" class="cursor">|</span>
    </span>
  </div>
</template>

<script setup lang="ts" name="Logo">
defineOptions({
  name: 'Logo',
})
import setting from '@/setting'
import useLayoutSettingStore from '@/store/modules/layout_setting'
import { storeToRefs } from 'pinia'
import { ref, watch } from 'vue'

const layoutSettingStore = useLayoutSettingStore()
const { fold } = storeToRefs(layoutSettingStore)

const displayedTitle = ref(fold.value ? '' : setting.title)
const typing = ref(false)
let timer: ReturnType<typeof setInterval> | null = null

const startTypewriter = () => {
  displayedTitle.value = ''
  typing.value = true
  let i = 0
  const charCount = setting.title.length
  const interval = charCount <= 4 ? 140 : 600 / charCount
  timer = setInterval(() => {
    if (i < charCount) {
      displayedTitle.value += setting.title[i]
      i++
    } else {
      if (timer) clearInterval(timer)
      typing.value = false
    }
  }, interval)
}

watch(fold, (val) => {
  if (timer) clearInterval(timer)
  if (val) {
    displayedTitle.value = ''
    typing.value = false
  } else {
    startTypewriter()
  }
})
</script>

<style lang="scss" scoped>
.logo {
  width: 100%;
  height: 50px;
  color: #F5F0E8;
  display: flex;
  align-items: center;
  padding: 5px;
  margin-left: 5px;
  border-bottom: 1px solid rgba(143, 168, 138, 0.15);

  .logo_img {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    border: 1px solid rgba(196, 114, 94, 0.4);
    transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);

    &:hover {
      transform: rotate(180deg) scale(1.05);
    }
  }

  .typewriter {
    white-space: nowrap;
    margin-left: 8px;
    font-size: 18px;
    font-weight: 500;
    letter-spacing: 2px;
    font-family: 'Cormorant Garamond', 'Noto Serif SC', serif;
  }

  .cursor {
    display: inline-block;
    animation: blink 0.8s step-end infinite;
    margin-left: 2px;
    font-weight: 100;
    color: $terracotta;
  }

  @keyframes blink {
    50% {
      opacity: 0;
    }
  }
}
</style>
