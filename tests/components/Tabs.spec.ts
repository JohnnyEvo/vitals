import { render, screen } from '@testing-library/vue'
import { userEvent } from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import Tabs from '../../src/components/Tabs.vue'
import { i18n } from '../../src/plugins/i18n'

describe('Tabs', () => {
  const mockTabs = [
    { label: 'Tab 1', value: 'tab1' },
    { label: 'Tab 2', value: 'tab2' },
    { label: 'Tab 3', value: 'tab3' },
  ]

  describe('Accessibility', () => {
    it('uses proper ARIA role for tablist', () => {
      const { container } = render(Tabs, {
        props: { tabs: mockTabs },
        global: { plugins: [i18n] },
      })

      const tablist = container.querySelector('[role="tablist"]')
      expect(tablist).toBeInTheDocument()
    })

    it('uses proper ARIA role for tab buttons', () => {
      const { container } = render(Tabs, {
        props: { tabs: mockTabs },
        global: { plugins: [i18n] },
      })

      const tabs = container.querySelectorAll('[role="tab"]')
      expect(tabs).toHaveLength(mockTabs.length)
    })

    it('marks first tab as active by default', () => {
      const { container } = render(Tabs, {
        props: { tabs: mockTabs },
        global: { plugins: [i18n] },
      })

      const firstTab = container.querySelector('[role="tab"]')
      expect(firstTab).toHaveClass('tab-active')
    })

    it('uses button elements for proper keyboard navigation', () => {
      const { getAllByRole } = render(Tabs, {
        props: { tabs: mockTabs },
        global: { plugins: [i18n] },
      })

      const buttons = getAllByRole('tab')
      buttons.forEach(button => {
        expect(button.tagName).toBe('BUTTON')
      })
    })

    it('disables tab buttons when disabled prop is true', () => {
      const disabledTabs = [
        { label: 'Tab 1', value: 'tab1' },
        { label: 'Tab 2', value: 'tab2', disabled: true },
      ]

      const { getAllByRole } = render(Tabs, {
        props: { tabs: disabledTabs },
        global: { plugins: [i18n] },
      })

      const buttons = getAllByRole('tab')
      expect(buttons[0]).not.toBeDisabled()
      expect(buttons[1]).toBeDisabled()
    })
  })

  describe('Content Rendering', () => {
    it('renders all tabs', () => {
      const { getAllByRole } = render(Tabs, {
        props: { tabs: mockTabs },
        global: { plugins: [i18n] },
      })

      const tabs = getAllByRole('tab')
      expect(tabs).toHaveLength(mockTabs.length)
    })

    it('displays correct labels', () => {
      const { getByText } = render(Tabs, {
        props: { tabs: mockTabs },
        global: { plugins: [i18n] },
      })

      mockTabs.forEach(tab => {
        expect(getByText(tab.label)).toBeInTheDocument()
      })
    })

    it('maintains tab order', () => {
      const { getAllByRole } = render(Tabs, {
        props: { tabs: mockTabs },
        global: { plugins: [i18n] },
      })

      const tabs = getAllByRole('tab')
      tabs.forEach((tab, index) => {
        expect(tab).toHaveTextContent(mockTabs[index].label)
      })
    })
  })

  describe('User Interaction', () => {
    it('changes active tab when clicked', async () => {
      const user = userEvent.setup()
      render(Tabs, {
        props: { tabs: mockTabs },
        global: { plugins: [i18n] },
      })

      const secondTab = screen.getByRole('tab', { name: 'Tab 2' })
      await user.click(secondTab)

      expect(secondTab).toHaveClass('tab-active')
    })

    it('removes active class from previously active tab', async () => {
      const user = userEvent.setup()
      const { container } = render(Tabs, {
        props: { tabs: mockTabs },
        global: { plugins: [i18n] },
      })

      const firstTab = screen.getByRole('tab', { name: 'Tab 1' })
      const secondTab = screen.getByRole('tab', { name: 'Tab 2' })

      expect(firstTab).toHaveClass('tab-active')

      await user.click(secondTab)

      expect(firstTab).not.toHaveClass('tab-active')
      expect(secondTab).toHaveClass('tab-active')
    })

    it('emits update:modelValue when tab is clicked', async () => {
      const user = userEvent.setup()
      const { emitted } = render(Tabs, {
        props: { tabs: mockTabs },
        global: { plugins: [i18n] },
      })

      const secondTab = screen.getByRole('tab', { name: 'Tab 2' })
      await user.click(secondTab)

      expect(emitted('update:modelValue')).toBeTruthy()
      expect(emitted('update:modelValue')?.[0]).toEqual(['tab2'])
    })

    it('does not change tab when disabled tab is clicked', async () => {
      const user = userEvent.setup()
      const disabledTabs = [
        { label: 'Tab 1', value: 'tab1' },
        { label: 'Tab 2', value: 'tab2', disabled: true },
      ]

      render(Tabs, {
        props: { tabs: disabledTabs },
        global: { plugins: [i18n] },
      })

      const firstTab = screen.getByRole('tab', { name: 'Tab 1' })
      const disabledTab = screen.getByRole('tab', { name: 'Tab 2' })

      expect(firstTab).toHaveClass('tab-active')

      await user.click(disabledTab)

      expect(firstTab).toHaveClass('tab-active')
      expect(disabledTab).not.toHaveClass('tab-active')
    })
  })

  describe('v-model Integration', () => {
    it('sets initial active tab from modelValue', () => {
      render(Tabs, {
        props: {
          tabs: mockTabs,
          modelValue: 'tab2',
        },
        global: { plugins: [i18n] },
      })

      const secondTab = screen.getByRole('tab', { name: 'Tab 2' })
      expect(secondTab).toHaveClass('tab-active')
    })

    it('updates active tab when modelValue changes', async () => {
      const { rerender } = render(Tabs, {
        props: {
          tabs: mockTabs,
          modelValue: 'tab1',
        },
        global: { plugins: [i18n] },
      })

      let firstTab = screen.getByRole('tab', { name: 'Tab 1' })
      expect(firstTab).toHaveClass('tab-active')

      await rerender({
        tabs: mockTabs,
        modelValue: 'tab3',
      })

      const thirdTab = screen.getByRole('tab', { name: 'Tab 3' })
      expect(thirdTab).toHaveClass('tab-active')
    })

    it('emits update:modelValue with correct value', async () => {
      const user = userEvent.setup()
      const { emitted } = render(Tabs, {
        props: { tabs: mockTabs },
        global: { plugins: [i18n] },
      })

      const thirdTab = screen.getByRole('tab', { name: 'Tab 3' })
      await user.click(thirdTab)

      expect(emitted('update:modelValue')?.[0]).toEqual(['tab3'])
    })
  })

  describe('Edge Cases', () => {
    it('handles single tab', () => {
      const singleTab = [{ label: 'Only Tab', value: 'single' }]
      const { getByRole } = render(Tabs, {
        props: { tabs: singleTab },
        global: { plugins: [i18n] },
      })

      const tab = getByRole('tab', { name: 'Only Tab' })
      expect(tab).toBeInTheDocument()
      expect(tab).toHaveClass('tab-active')
    })

    it('handles many tabs', () => {
      const manyTabs = Array.from({ length: 10 }, (_, i) => ({
        label: `Tab ${i + 1}`,
        value: `tab${i + 1}`,
      }))

      const { getAllByRole } = render(Tabs, {
        props: { tabs: manyTabs },
        global: { plugins: [i18n] },
      })

      const tabs = getAllByRole('tab')
      expect(tabs).toHaveLength(10)
    })

    it('handles long tab labels', () => {
      const longLabelTabs = [
        {
          label: 'This is a very long tab label that might cause layout issues',
          value: 'long',
        },
      ]

      const { getByText } = render(Tabs, {
        props: { tabs: longLabelTabs },
        global: { plugins: [i18n] },
      })

      expect(getByText('This is a very long tab label that might cause layout issues')).toBeInTheDocument()
    })

    it('handles special characters in labels', () => {
      const specialTabs = [
        { label: 'Tab & <Special> "Chars"', value: 'special' },
      ]

      const { getByText } = render(Tabs, {
        props: { tabs: specialTabs },
        global: { plugins: [i18n] },
      })

      expect(getByText('Tab & <Special> "Chars"')).toBeInTheDocument()
    })
  })

  describe('Styling', () => {
    it('applies correct styling classes', () => {
      const { container } = render(Tabs, {
        props: { tabs: mockTabs },
        global: { plugins: [i18n] },
      })

      const tablist = container.querySelector('[role="tablist"]')
      expect(tablist).toHaveClass('tabs', 'tabs-box', 'my-4')
    })

    it('applies tab class to all buttons', () => {
      const { getAllByRole } = render(Tabs, {
        props: { tabs: mockTabs },
        global: { plugins: [i18n] },
      })

      const tabs = getAllByRole('tab')
      tabs.forEach(tab => {
        expect(tab).toHaveClass('tab')
      })
    })

    it('applies tab-active class only to active tab', () => {
      const { getAllByRole } = render(Tabs, {
        props: { tabs: mockTabs },
        global: { plugins: [i18n] },
      })

      const tabs = getAllByRole('tab')
      expect(tabs[0]).toHaveClass('tab-active')
      expect(tabs[1]).not.toHaveClass('tab-active')
      expect(tabs[2]).not.toHaveClass('tab-active')
    })
  })

  describe('Generic Type Support', () => {
    it('works with string values', async () => {
      const user = userEvent.setup()
      const { emitted } = render(Tabs, {
        props: { tabs: mockTabs },
        global: { plugins: [i18n] },
      })

      const secondTab = screen.getByRole('tab', { name: 'Tab 2' })
      await user.click(secondTab)

      expect(emitted('update:modelValue')?.[0]).toEqual(['tab2'])
    })

    it('works with numeric values', async () => {
      const user = userEvent.setup()
      const numericTabs = [
        { label: 'One', value: 1 },
        { label: 'Two', value: 2 },
      ]

      const { emitted } = render(Tabs, {
        props: { tabs: numericTabs },
        global: { plugins: [i18n] },
      })

      const secondTab = screen.getByRole('tab', { name: 'Two' })
      await user.click(secondTab)

      expect(emitted('update:modelValue')?.[0]).toEqual([2])
    })
  })
})

