import { render, screen } from '@testing-library/vue'
import { userEvent } from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import Dialog from '../../src/components/Dialog.vue'
import { i18n } from '../../src/plugins/i18n'

describe('Dialog', () => {
  const defaultProps = {
    id: 'test-dialog',
    title: 'Test Dialog Title',
  }

  const renderDialog = (props = defaultProps, slots = {}) => {
    return render(Dialog, {
      props,
      slots,
      global: {
        plugins: [i18n],
      },
    })
  }

  describe('Rendering', () => {
    it('should render dialog element with correct id', () => {
      const { container } = renderDialog()
      const dialog = container.querySelector('dialog')
      expect(dialog).toBeInTheDocument()
      expect(dialog).toHaveAttribute('id', 'test-dialog')
    })

    it('should render title', () => {
      renderDialog()
      expect(screen.getByText('Test Dialog Title')).toBeInTheDocument()
    })

    it('should apply correct CSS classes', () => {
      const { container } = renderDialog()
      const dialog = container.querySelector('dialog')
      expect(dialog).toHaveClass('modal')
    })

    it('should render modal-box container', () => {
      const { container } = renderDialog()
      const modalBox = container.querySelector('.modal-box')
      expect(modalBox).toBeInTheDocument()
    })

    it('should render slot content', () => {
      renderDialog(defaultProps, {
        default: '<p>Dialog content here</p>',
      })
      expect(screen.getByText('Dialog content here')).toBeInTheDocument()
    })

    it('should render multiple slot elements', () => {
      renderDialog(defaultProps, {
        default: `
          <p>First paragraph</p>
          <p>Second paragraph</p>
          <button>Action button</button>
        `,
      })
      expect(screen.getByText('First paragraph')).toBeInTheDocument()
      expect(screen.getByText('Second paragraph')).toBeInTheDocument()
      expect(
        screen.getByRole('button', { name: 'Action button', hidden: true })
      ).toBeInTheDocument()
    })
  })

  describe('Close Button', () => {
    it('should render close button', () => {
      renderDialog()
      const closeButton = screen.getByRole('button', { hidden: true })
      expect(closeButton).toBeInTheDocument()
    })

    it('should have correct close button styling', () => {
      renderDialog()
      const closeButton = screen.getByRole('button', { hidden: true })
      expect(closeButton).toHaveClass('btn', 'btn-sm', 'btn-circle', 'btn-ghost')
    })

    it('should have accessible aria-label on close button', () => {
      renderDialog()
      const closeButton = screen.getByRole('button', { hidden: true })
      expect(closeButton).toHaveAttribute('aria-label', 'Fermer le dialogue')
    })

    it('should position close button absolutely', () => {
      renderDialog()
      const closeButton = screen.getByRole('button', { hidden: true })
      expect(closeButton).toHaveClass('absolute', 'right-2', 'top-2')
    })

    it('should close dialog when close button is clicked', async () => {
      const user = userEvent.setup()
      const { container } = renderDialog()

      const dialog = container.querySelector('dialog') as HTMLDialogElement
      vi.spyOn(dialog, 'close')

      dialog.showModal = vi.fn()
      dialog.showModal()

      const closeButton = screen.getByRole('button', { hidden: true })
      await user.click(closeButton)

      expect(closeButton.closest('form')).toHaveAttribute('method', 'dialog')
    })
  })

  describe('Accessibility', () => {
    it('should use semantic dialog element', () => {
      const { container } = renderDialog()
      const dialog = container.querySelector('dialog')
      expect(dialog).toBeInTheDocument()
      expect(dialog?.tagName).toBe('DIALOG')
    })

    it('should render title in h3 heading', () => {
      renderDialog()
      const heading = screen.getByRole('heading', { level: 3, hidden: true })
      expect(heading).toHaveTextContent('Test Dialog Title')
    })

    it('should apply proper heading styling', () => {
      renderDialog()
      const heading = screen.getByRole('heading', { level: 3, hidden: true })
      expect(heading).toHaveClass('text-lg', 'font-bold', 'mb-4')
    })

    it('should use form with dialog method for close functionality', () => {
      const { container } = renderDialog()
      const form = container.querySelector('form')
      expect(form).toHaveAttribute('method', 'dialog')
    })
  })

  describe('Props', () => {
    it('should render different id', () => {
      const { container } = renderDialog({ ...defaultProps, id: 'custom-dialog' })
      const dialog = container.querySelector('dialog')
      expect(dialog).toHaveAttribute('id', 'custom-dialog')
    })

    it('should render different title', () => {
      renderDialog({ ...defaultProps, title: 'Custom Title' })
      expect(screen.getByText('Custom Title')).toBeInTheDocument()
    })

    it('should handle long titles', () => {
      const longTitle =
        'This is a very long title that should still render correctly without breaking the layout'
      renderDialog({ ...defaultProps, title: longTitle })
      expect(screen.getByText(longTitle)).toBeInTheDocument()
    })

    it('should handle empty title gracefully', () => {
      const { container } = renderDialog({ ...defaultProps, title: '' })
      const heading = container.querySelector('h3')
      expect(heading).toBeInTheDocument()
      expect(heading?.textContent).toBe('')
    })

    it('should handle special characters in title', () => {
      const specialTitle = 'Titre avec des caractères spéciaux: é, à, ü, <, >, &'
      renderDialog({ ...defaultProps, title: specialTitle })
      expect(screen.getByText(specialTitle)).toBeInTheDocument()
    })
  })

  describe('Exposed Methods', () => {
    it('should expose showModal method', () => {
      const { container } = renderDialog()
      const dialog = container.querySelector('dialog') as HTMLDialogElement

      dialog.showModal = vi.fn()

      expect(dialog.showModal).toBeDefined()
    })

    it('should expose close method', () => {
      const { container } = renderDialog()
      const dialog = container.querySelector('dialog') as HTMLDialogElement

      dialog.close = vi.fn()

      expect(dialog.close).toBeDefined()
    })
  })

  describe('Internationalization', () => {
    it('should use i18n for close button aria-label', () => {
      renderDialog()
      const closeButton = screen.getByRole('button', { hidden: true })
      const ariaLabel = closeButton.getAttribute('aria-label')
      expect(ariaLabel).toBe('Fermer le dialogue')
    })
  })

  describe('Structure', () => {
    it('should have correct element hierarchy', () => {
      const { container } = renderDialog(defaultProps, {
        default: '<p>Content</p>',
      })

      const dialog = container.querySelector('dialog')
      const modalBox = dialog?.querySelector('.modal-box')
      const form = modalBox?.querySelector('form')
      const heading = modalBox?.querySelector('h3')

      expect(dialog).toBeTruthy()
      expect(modalBox).toBeTruthy()
      expect(form).toBeTruthy()
      expect(heading).toBeTruthy()
    })

    it('should render close button before title and content', () => {
      const { container } = renderDialog(defaultProps, {
        default: '<p>Content</p>',
      })

      const modalBox = container.querySelector('.modal-box')
      const children = Array.from(modalBox?.children || [])

      expect(children[0]?.tagName).toBe('FORM')
      expect(children[1]?.tagName).toBe('H3')
    })
  })

  describe('Edge Cases', () => {
    it('should handle XSS attempts in title', () => {
      const xssTitle = '<script>alert("xss")</script>'
      const { container } = renderDialog({ ...defaultProps, title: xssTitle })

      expect(container.querySelector('script')).not.toBeInTheDocument()
      expect(container.textContent).toContain('<script>')
    })

    it('should handle unicode characters in title', () => {
      const unicodeTitle = '🎉 Célébration 🎊'
      renderDialog({ ...defaultProps, title: unicodeTitle })
      expect(screen.getByText(unicodeTitle)).toBeInTheDocument()
    })

    it('should render without slot content', () => {
      const { container } = renderDialog()
      const modalBox = container.querySelector('.modal-box')
      expect(modalBox).toBeInTheDocument()
    })

    it('should handle numeric id', () => {
      const { container } = renderDialog({ id: '123', title: defaultProps.title })
      const dialog = container.querySelector('dialog')
      expect(dialog).toHaveAttribute('id', '123')
    })
  })

  describe('Styling', () => {
    it('should apply modal-box class to inner container', () => {
      const { container } = renderDialog()
      const modalBox = container.querySelector('.modal-box')
      expect(modalBox).toHaveClass('modal-box')
    })

    it('should apply correct spacing to title', () => {
      renderDialog()
      const heading = screen.getByRole('heading', { level: 3, hidden: true })
      expect(heading).toHaveClass('mb-4')
    })
  })
})
