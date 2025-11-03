import { render, screen, waitFor } from '@testing-library/vue'
import { userEvent } from '@testing-library/user-event'
import { vi } from 'vitest'
import Toast from '../../src/components/Toast.vue'
import { useToastable } from '../../src/composables/useToastable'
import { i18n } from '../../src/plugins/i18n'

describe('Toast', () => {
  beforeEach(() => {
    vi.clearAllTimers()
    const { reset } = useToastable()
    reset()
  })

  const renderToast = () => {
    return render(Toast, {
      global: {
        plugins: [i18n],
      },
    })
  }

  it('should render empty toast container initially', () => {
    renderToast()
    const container = screen.getByLabelText('Notifications')
    expect(container).toBeInTheDocument()
    expect(container.querySelectorAll('[role="alert"]')).toHaveLength(0)
  })

  it('should display a toast when show is called', async () => {
    renderToast()
    const { show } = useToastable()

    show('Message de test', 'info')

    await waitFor(() => {
      expect(screen.getByText('Message de test')).toBeInTheDocument()
    })
  })

  it('should display toast with correct type styling', async () => {
    renderToast()
    const { show } = useToastable()

    show('Info message', 'info')

    await waitFor(() => {
      const toast = screen.getByTestId('toast-info')
      expect(toast).toHaveClass('alert-info')
    })
  })

  it('should display multiple toast types correctly', async () => {
    renderToast()
    const { show } = useToastable()

    show('Message info', 'info')
    show('Message success', 'success')
    show('Message warning', 'warning')
    show('Message error', 'error')

    await waitFor(() => {
      expect(screen.getByTestId('toast-info')).toHaveClass('alert-info')
      expect(screen.getByTestId('toast-success')).toHaveClass('alert-success')
      expect(screen.getByTestId('toast-warning')).toHaveClass('alert-warning')
      expect(screen.getByTestId('toast-error')).toHaveClass('alert-error')
    })
  })

  it('should remove toast when close button is clicked', async () => {
    const user = userEvent.setup()
    renderToast()
    const { show } = useToastable()

    show('Message à fermer', 'info')

    await waitFor(() => {
      expect(screen.getByText('Message à fermer')).toBeInTheDocument()
    })

    const closeButton = screen.getByRole('button', { name: /Fermer la notification/i })
    await user.click(closeButton)

    await waitFor(() => {
      expect(screen.queryByText('Message à fermer')).not.toBeInTheDocument()
    })
  })

  it('should automatically remove toast after timeout', async () => {
    vi.useFakeTimers()
    renderToast()
    const { show } = useToastable()

    show('Message temporaire', 'info')

    await waitFor(() => {
      expect(screen.getByText('Message temporaire')).toBeInTheDocument()
    })

    vi.advanceTimersByTime(5000)

    await waitFor(() => {
      expect(screen.queryByText('Message temporaire')).not.toBeInTheDocument()
    })

    vi.useRealTimers()
  })

  it('should have proper accessibility attributes', async () => {
    renderToast()
    const { show } = useToastable()

    show('Message accessible', 'info')

    await waitFor(() => {
      const alert = screen.getByRole('alert')
      expect(alert).toHaveAttribute('aria-live', 'polite')
      expect(alert).toHaveAttribute('aria-atomic', 'true')
    })
  })

  it('should use assertive aria-live for error toasts', async () => {
    renderToast()
    const { show } = useToastable()

    show('Message erreur', 'error')

    await waitFor(() => {
      const alert = screen.getByTestId('toast-error')
      expect(alert).toHaveAttribute('aria-live', 'assertive')
    })
  })

  it('should have accessible close button labels', async () => {
    renderToast()
    const { show } = useToastable()

    show('Test', 'success')

    await waitFor(() => {
      const closeButton = screen.getByRole('button', { name: 'Fermer la notification' })
      expect(closeButton).toBeInTheDocument()
    })
  })

  it('should handle multiple toasts independently', async () => {
    const user = userEvent.setup()
    renderToast()
    const { show } = useToastable()

    show('Premier message', 'info')
    show('Deuxième message', 'success')

    await waitFor(() => {
      expect(screen.getByText('Premier message')).toBeInTheDocument()
      expect(screen.getByText('Deuxième message')).toBeInTheDocument()
    })

    const closeButtons = screen.getAllByRole('button', { name: /Fermer la notification/i })
    await user.click(closeButtons[0])

    await waitFor(() => {
      expect(screen.queryByText('Premier message')).not.toBeInTheDocument()
      expect(screen.getByText('Deuxième message')).toBeInTheDocument()
    })
  })
})
