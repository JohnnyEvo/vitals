import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/vue'
import App from '../src/App.vue'
import { i18n } from '../src/plugins/i18n'
import { router } from '../src/plugins/router'

describe('App', () => {
  const renderApp = () => {
    return render(App, {
      global: {
        plugins: [i18n, router],
      },
    })
  }

  it('should render the app', () => {
    renderApp()
    expect(screen.getByRole('main')).toBeInTheDocument()
  })

  it('should render the navigation', () => {
    renderApp()
    expect(screen.getByRole('navigation')).toBeInTheDocument()
  })

  it('should render the footer', () => {
    renderApp()
    const footer = screen.getByRole('contentinfo')
    expect(footer).toBeInTheDocument()
    expect(footer).toHaveTextContent('© 2025 Vitals')
  })

  it('should render the router view section', () => {
    renderApp()
    const section = screen.getByRole('main').querySelector('section')
    expect(section).toBeInTheDocument()
    expect(section).toHaveClass('p-6')
  })

  it('should render the toast notification area', () => {
    renderApp()
    const toastArea = screen.getByLabelText('Notifications')
    expect(toastArea).toBeInTheDocument()
  })

  it('should have correct app structure', () => {
    renderApp()
    const main = screen.getByRole('main')
    const navigation = screen.getByRole('navigation')
    const footer = screen.getByRole('contentinfo')

    expect(main).toContainElement(navigation)
    expect(main).not.toContainElement(footer)
  })
})
