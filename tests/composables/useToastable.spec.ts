import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { useToastable } from '../../src/composables/useToastable'
import { nextTick } from 'vue'

describe('useToastable', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    const { reset } = useToastable()
    reset()
  })

  afterEach(() => {
    vi.restoreAllMocks()
    vi.useRealTimers()
  })

  describe('show', () => {
    it('adds a toast to the toasts array', () => {
      const { show, toasts } = useToastable()

      show('Test message', 'info')

      expect(toasts.value).toHaveLength(1)
      expect(toasts.value[0].message).toBe('Test message')
      expect(toasts.value[0].type).toBe('info')
    })

    it('defaults to info type when no type provided', () => {
      const { show, toasts } = useToastable()

      show('Default type message')

      expect(toasts.value[0].type).toBe('info')
    })

    it('assigns unique IDs to toasts', () => {
      const { show, toasts } = useToastable()

      show('First', 'info')
      show('Second', 'success')
      show('Third', 'warning')

      expect(toasts.value[0].id).toBe(0)
      expect(toasts.value[1].id).toBe(1)
      expect(toasts.value[2].id).toBe(2)
    })

    it('supports all toast types', () => {
      const { show, toasts } = useToastable()

      show('Info', 'info')
      show('Success', 'success')
      show('Warning', 'warning')
      show('Error', 'error')

      expect(toasts.value).toHaveLength(4)
      expect(toasts.value[0].type).toBe('info')
      expect(toasts.value[1].type).toBe('success')
      expect(toasts.value[2].type).toBe('warning')
      expect(toasts.value[3].type).toBe('error')
    })

    it('creates toast with correct structure', () => {
      const { show, toasts } = useToastable()

      show('Test', 'success')

      expect(toasts.value[0]).toHaveProperty('id')
      expect(toasts.value[0]).toHaveProperty('message')
      expect(toasts.value[0]).toHaveProperty('type')
    })
  })

  describe('remove', () => {
    it('removes a toast by ID', () => {
      const { show, remove, toasts } = useToastable()

      show('First', 'info')
      show('Second', 'info')

      const firstId = toasts.value[0].id

      remove(firstId)

      expect(toasts.value).toHaveLength(1)
      expect(toasts.value[0].message).toBe('Second')
    })

    it('handles removing non-existent toast gracefully', () => {
      const { show, remove, toasts } = useToastable()

      show('Test', 'info')

      remove(999)

      expect(toasts.value).toHaveLength(1)
    })

    it('removes correct toast when multiple toasts exist', () => {
      const { show, remove, toasts } = useToastable()

      show('First', 'info')
      show('Second', 'info')
      show('Third', 'info')

      const secondId = toasts.value[1].id

      remove(secondId)

      expect(toasts.value).toHaveLength(2)
      expect(toasts.value[0].message).toBe('First')
      expect(toasts.value[1].message).toBe('Third')
    })

    it('can remove all toasts one by one', () => {
      const { show, remove, toasts } = useToastable()

      show('First', 'info')
      show('Second', 'info')

      const firstId = toasts.value[0].id
      const secondId = toasts.value[1].id

      remove(firstId)
      expect(toasts.value).toHaveLength(1)

      remove(secondId)
      expect(toasts.value).toHaveLength(0)
    })
  })

  describe('reset', () => {
    it('clears all toasts', () => {
      const { show, reset, toasts } = useToastable()

      show('First', 'info')
      show('Second', 'info')
      show('Third', 'info')

      expect(toasts.value).toHaveLength(3)

      reset()

      expect(toasts.value).toHaveLength(0)
    })

    it('resets ID counter', () => {
      const { show, reset, toasts } = useToastable()

      show('First', 'info')
      show('Second', 'info')

      reset()

      show('After reset', 'info')

      expect(toasts.value[0].id).toBe(0)
    })

    it('can be called multiple times', () => {
      const { show, reset, toasts } = useToastable()

      show('Test', 'info')
      reset()
      expect(toasts.value).toHaveLength(0)

      reset()
      expect(toasts.value).toHaveLength(0)
    })
  })

  describe('Auto-removal', () => {
    it('automatically removes toast after timeout', async () => {
      const { show, toasts } = useToastable()

      show('Auto-remove test', 'info')

      expect(toasts.value).toHaveLength(1)

      vi.advanceTimersByTime(5000)
      await nextTick()

      expect(toasts.value).toHaveLength(0)
    })

    it('respects timeout for each toast independently', async () => {
      const { show, toasts } = useToastable()

      show('First', 'info')
      vi.advanceTimersByTime(2500)
      show('Second', 'info')

      expect(toasts.value).toHaveLength(2)

      vi.advanceTimersByTime(2500)
      await nextTick()

      expect(toasts.value).toHaveLength(1)
      expect(toasts.value[0].message).toBe('Second')

      vi.advanceTimersByTime(2500)
      await nextTick()

      expect(toasts.value).toHaveLength(0)
    })

    it('handles multiple toasts with different timings', async () => {
      const { show, toasts } = useToastable()

      show('First', 'info')
      show('Second', 'info')
      show('Third', 'info')

      expect(toasts.value).toHaveLength(3)

      vi.advanceTimersByTime(5000)
      await nextTick()

      expect(toasts.value).toHaveLength(0)
    })
  })

  describe('State Management', () => {
    it('toasts array is reactive', async () => {
      const { show, toasts } = useToastable()

      expect(toasts.value).toHaveLength(0)

      show('Test', 'info')
      await nextTick()

      expect(toasts.value).toHaveLength(1)
    })

    it('maintains toast order', () => {
      const { show, toasts } = useToastable()

      show('First', 'info')
      show('Second', 'success')
      show('Third', 'warning')

      expect(toasts.value[0].message).toBe('First')
      expect(toasts.value[1].message).toBe('Second')
      expect(toasts.value[2].message).toBe('Third')
    })
  })

  describe('Edge Cases', () => {
    it('handles empty message', () => {
      const { show, toasts } = useToastable()

      show('', 'info')

      expect(toasts.value).toHaveLength(1)
      expect(toasts.value[0].message).toBe('')
    })

    it('handles very long messages', () => {
      const { show, toasts } = useToastable()

      const longMessage = 'A'.repeat(1000)
      show(longMessage, 'info')

      expect(toasts.value[0].message).toBe(longMessage)
    })

    it('handles special characters in messages', () => {
      const { show, toasts } = useToastable()

      show('Test & <special> "characters"', 'info')

      expect(toasts.value[0].message).toBe('Test & <special> "characters"')
    })

    it('handles rapid successive calls', () => {
      const { show, toasts } = useToastable()

      for (let i = 0; i < 10; i++) {
        show(`Message ${i}`, 'info')
      }

      expect(toasts.value).toHaveLength(10)
    })
  })

  describe('Integration', () => {
    it('can show, remove manually, and auto-remove toasts', async () => {
      const { show, remove, toasts } = useToastable()

      show('First', 'info')
      show('Second', 'info')
      show('Third', 'info')

      expect(toasts.value).toHaveLength(3)

      const secondId = toasts.value[1].id
      remove(secondId)

      expect(toasts.value).toHaveLength(2)

      vi.advanceTimersByTime(5000)
      await nextTick()

      expect(toasts.value).toHaveLength(0)
    })

    it('multiple composable instances share state', () => {
      const { show: show1, toasts: toasts1 } = useToastable()
      const { show: show2, toasts: toasts2 } = useToastable()

      show1('From first instance', 'info')
      show2('From second instance', 'success')

      expect(toasts1.value).toHaveLength(2)
      expect(toasts2.value).toHaveLength(2)
      expect(toasts1.value).toBe(toasts2.value)
    })

    it('reset affects all instances', () => {
      const { show: show1, toasts: toasts1 } = useToastable()
      const { show: show2, reset, toasts: toasts2 } = useToastable()

      show1('First', 'info')
      show2('Second', 'info')

      expect(toasts1.value).toHaveLength(2)
      expect(toasts2.value).toHaveLength(2)

      reset()

      expect(toasts1.value).toHaveLength(0)
      expect(toasts2.value).toHaveLength(0)
    })
  })

  describe('ID Generation', () => {
    it('generates sequential IDs', () => {
      const { show, toasts } = useToastable()

      show('1', 'info')
      show('2', 'info')
      show('3', 'info')

      expect(toasts.value[0].id).toBe(0)
      expect(toasts.value[1].id).toBe(1)
      expect(toasts.value[2].id).toBe(2)
    })

    it('continues ID sequence after removal', () => {
      const { show, remove, toasts } = useToastable()

      show('1', 'info')
      show('2', 'info')

      remove(toasts.value[0].id)

      show('3', 'info')

      expect(toasts.value.some(t => t.id === 2)).toBe(true)
    })

    it('resets ID sequence after reset', () => {
      const { show, reset, toasts } = useToastable()

      show('1', 'info')
      show('2', 'info')

      reset()

      show('After reset', 'info')

      expect(toasts.value[0].id).toBe(0)
    })
  })
})

