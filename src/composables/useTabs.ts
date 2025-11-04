import { ref, computed } from 'vue'

export type Tab<T = string> = {
  label: string
  value: T
  disabled?: boolean
}

export function useTabs<T = string>(tabs: Tab<T>[], initialValue?: T) {
  const activeValue = ref<T>(initialValue ?? tabs[0]?.value)

  const activeTab = computed(() => tabs.find(tab => tab.value === activeValue.value))

  const selectTab = (value: T) => {
    const tab = tabs.find(t => t.value === value)
    if (tab && !tab.disabled) {
      activeValue.value = value
    }
  }

  const isActive = (value: T) => activeValue.value === value

  return {
    activeValue,
    activeTab,
    selectTab,
    isActive,
  }
}
