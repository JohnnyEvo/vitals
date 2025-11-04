import { describe, it, expect } from 'vitest'
import { useTabs, type Tab } from '../../src/composables/useTabs'
import { nextTick } from 'vue'

describe('useTabs', () => {
  const mockTabs: Tab[] = [
    { label: 'Tab 1', value: 'tab1' },
    { label: 'Tab 2', value: 'tab2' },
    { label: 'Tab 3', value: 'tab3' },
  ]

  describe('Initialization', () => {
    it('initializes with first tab as active by default', () => {
      const { activeValue, activeTab } = useTabs(mockTabs)

      expect(activeValue.value).toBe('tab1')
      expect(activeTab.value).toEqual(mockTabs[0])
    })

    it('initializes with provided initial value', () => {
      const { activeValue, activeTab } = useTabs(mockTabs, 'tab2')

      expect(activeValue.value).toBe('tab2')
      expect(activeTab.value).toEqual(mockTabs[1])
    })

    it('handles empty tabs array gracefully', () => {
      const { activeValue, activeTab } = useTabs([])

      expect(activeValue.value).toBeUndefined()
      expect(activeTab.value).toBeUndefined()
    })
  })

  describe('selectTab', () => {
    it('changes active tab when selecting a valid tab', async () => {
      const { activeValue, selectTab } = useTabs(mockTabs)

      selectTab('tab2')
      await nextTick()

      expect(activeValue.value).toBe('tab2')
    })

    it('updates activeTab computed property', async () => {
      const { activeTab, selectTab } = useTabs(mockTabs)

      selectTab('tab3')
      await nextTick()

      expect(activeTab.value).toEqual(mockTabs[2])
    })

    it('does not change tab when selecting disabled tab', async () => {
      const tabsWithDisabled: Tab[] = [
        { label: 'Tab 1', value: 'tab1' },
        { label: 'Tab 2', value: 'tab2', disabled: true },
        { label: 'Tab 3', value: 'tab3' },
      ]

      const { activeValue, selectTab } = useTabs(tabsWithDisabled)

      selectTab('tab2')
      await nextTick()

      expect(activeValue.value).toBe('tab1')
    })

    it('does not change tab when selecting non-existent tab', async () => {
      const { activeValue, selectTab } = useTabs(mockTabs)

      selectTab('nonexistent' as any)
      await nextTick()

      expect(activeValue.value).toBe('tab1')
    })

    it('can select multiple tabs sequentially', async () => {
      const { activeValue, selectTab } = useTabs(mockTabs)

      selectTab('tab2')
      await nextTick()
      expect(activeValue.value).toBe('tab2')

      selectTab('tab3')
      await nextTick()
      expect(activeValue.value).toBe('tab3')

      selectTab('tab1')
      await nextTick()
      expect(activeValue.value).toBe('tab1')
    })
  })

  describe('isActive', () => {
    it('returns true for active tab', () => {
      const { isActive } = useTabs(mockTabs)

      expect(isActive('tab1')).toBe(true)
    })

    it('returns false for inactive tabs', () => {
      const { isActive } = useTabs(mockTabs)

      expect(isActive('tab2')).toBe(false)
      expect(isActive('tab3')).toBe(false)
    })

    it('updates when active tab changes', async () => {
      const { isActive, selectTab } = useTabs(mockTabs)

      expect(isActive('tab1')).toBe(true)
      expect(isActive('tab2')).toBe(false)

      selectTab('tab2')
      await nextTick()

      expect(isActive('tab1')).toBe(false)
      expect(isActive('tab2')).toBe(true)
    })

    it('returns false for non-existent tab', () => {
      const { isActive } = useTabs(mockTabs)

      expect(isActive('nonexistent' as any)).toBe(false)
    })
  })

  describe('activeValue reactivity', () => {
    it('activeValue is reactive', async () => {
      const { activeValue, selectTab } = useTabs(mockTabs)

      expect(activeValue.value).toBe('tab1')

      selectTab('tab3')
      await nextTick()

      expect(activeValue.value).toBe('tab3')
    })

    it('can be watched for changes', async () => {
      const { activeValue, selectTab } = useTabs(mockTabs)
      const values: string[] = []

      values.push(activeValue.value)

      selectTab('tab2')
      await nextTick()
      values.push(activeValue.value)

      selectTab('tab3')
      await nextTick()
      values.push(activeValue.value)

      expect(values).toEqual(['tab1', 'tab2', 'tab3'])
    })
  })

  describe('activeTab computed', () => {
    it('returns correct tab object', () => {
      const { activeTab } = useTabs(mockTabs)

      expect(activeTab.value).toEqual(mockTabs[0])
    })

    it('updates when active value changes', async () => {
      const { activeTab, selectTab } = useTabs(mockTabs)

      selectTab('tab2')
      await nextTick()

      expect(activeTab.value).toEqual(mockTabs[1])
    })

    it('returns undefined when no matching tab', () => {
      const { activeValue, activeTab } = useTabs(mockTabs)

      activeValue.value = 'invalid' as any

      expect(activeTab.value).toBeUndefined()
    })
  })

  describe('Edge Cases', () => {
    it('handles single tab', () => {
      const singleTab: Tab[] = [{ label: 'Only Tab', value: 'single' }]
      const { activeValue, activeTab } = useTabs(singleTab)

      expect(activeValue.value).toBe('single')
      expect(activeTab.value).toEqual(singleTab[0])
    })

    it('handles tabs with same labels but different values', async () => {
      const duplicateLabelTabs: Tab[] = [
        { label: 'Same', value: 'value1' },
        { label: 'Same', value: 'value2' },
      ]

      const { activeValue, selectTab } = useTabs(duplicateLabelTabs)

      selectTab('value2')
      await nextTick()

      expect(activeValue.value).toBe('value2')
    })

    it('handles all tabs disabled', async () => {
      const allDisabledTabs: Tab[] = [
        { label: 'Tab 1', value: 'tab1', disabled: true },
        { label: 'Tab 2', value: 'tab2', disabled: true },
      ]

      const { activeValue, selectTab } = useTabs(allDisabledTabs)

      expect(activeValue.value).toBe('tab1')

      selectTab('tab2')
      await nextTick()

      expect(activeValue.value).toBe('tab1')
    })
  })

  describe('Generic Type Support', () => {
    it('works with string values', async () => {
      const { activeValue, selectTab } = useTabs(mockTabs)

      selectTab('tab2')
      await nextTick()

      expect(activeValue.value).toBe('tab2')
    })

    it('works with numeric values', async () => {
      const numericTabs: Tab<number>[] = [
        { label: 'One', value: 1 },
        { label: 'Two', value: 2 },
        { label: 'Three', value: 3 },
      ]

      const { activeValue, selectTab, isActive } = useTabs<number>(numericTabs, 1)

      expect(activeValue.value).toBe(1)
      expect(isActive(1)).toBe(true)

      selectTab(2)
      await nextTick()

      expect(activeValue.value).toBe(2)
      expect(isActive(2)).toBe(true)
      expect(isActive(1)).toBe(false)
    })

    it('works with custom object values', async () => {
      type CustomValue = { id: string; name: string }

      const value1 = { id: '1', name: 'first' }
      const value2 = { id: '2', name: 'second' }

      const customTabs: Tab<CustomValue>[] = [
        { label: 'First', value: value1 },
        { label: 'Second', value: value2 },
      ]

      const { activeValue, selectTab } = useTabs<CustomValue>(customTabs)

      expect(activeValue.value).toStrictEqual(value1)

      selectTab(value2)
      await nextTick()

      expect(activeValue.value).toStrictEqual(value2)
    })
  })

  describe('State Persistence', () => {
    it('maintains state across multiple operations', async () => {
      const { activeValue, selectTab, isActive } = useTabs(mockTabs)

      expect(activeValue.value).toBe('tab1')

      selectTab('tab2')
      await nextTick()
      expect(activeValue.value).toBe('tab2')
      expect(isActive('tab2')).toBe(true)

      selectTab('tab3')
      await nextTick()
      expect(activeValue.value).toBe('tab3')
      expect(isActive('tab3')).toBe(true)
      expect(isActive('tab2')).toBe(false)
    })
  })
})

