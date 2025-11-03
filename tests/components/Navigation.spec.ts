import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/vue'
import userEvent from '@testing-library/user-event'
import Navigation from '../../src/components/Navigation.vue'
import { i18n } from '../../src/plugins/i18n'
import { router } from '../../src/plugins/router'

describe('Navigation', () => {
  const renderNavigation = () => {
    return render(Navigation, {
      global: {
        plugins: [i18n, router],
      },
    })
  }

  it('should render the navigation with proper aria-label', () => {
    renderNavigation()
    const nav = screen.getByRole('navigation', { name: 'Navigation principale' })
    expect(nav).toBeInTheDocument()
  })

  it('should render menu button with accessibility attributes', () => {
    renderNavigation()
    const menuButton = screen.getByRole('button', { name: 'Menu' })
    expect(menuButton).toBeInTheDocument()
    expect(menuButton).toHaveAttribute('aria-haspopup', 'true')
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
  })

  it('should render menu button icon as decorative', () => {
    renderNavigation()
    const svg = screen.getByRole('button', { name: 'Menu' }).querySelector('svg')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
  })

  it('should render home link with accessible label', () => {
    renderNavigation()
    const homeLink = screen.getByRole('link', { name: 'Accueil' })
    expect(homeLink).toBeInTheDocument()
    expect(homeLink).toHaveAttribute('href', '/')
  })

  it('should render menu with proper role and aria-label', () => {
    renderNavigation()
    const menu = screen.getByRole('menu', { name: 'Éléments du menu' })
    expect(menu).toBeInTheDocument()
  })

  it('should render patients link in menu', () => {
    renderNavigation()
    const patientsLink = screen.getByRole('menuitem', { name: 'Patients' })
    expect(patientsLink).toBeInTheDocument()
    expect(patientsLink).toHaveAttribute('href', '/patients')
  })

  it('should have proper keyboard navigation support', async () => {
    const user = userEvent.setup()
    renderNavigation()

    const menuButton = screen.getByRole('button', { name: 'Menu' })

    await user.tab()
    expect(menuButton).toHaveFocus()

    await user.keyboard('{Enter}')
    expect(menuButton).toBeInTheDocument()
  })

  it('should render all navigation elements in correct structure', () => {
    renderNavigation()

    const nav = screen.getByRole('navigation', { name: 'Navigation principale' })
    expect(nav).toBeInTheDocument()

    const menuButton = screen.getByRole('button', { name: 'Menu' })
    expect(menuButton).toBeInTheDocument()

    const homeLink = screen.getByRole('link', { name: 'Accueil' })
    expect(homeLink).toBeInTheDocument()

    const menu = screen.getByRole('menu', { name: 'Éléments du menu' })
    expect(menu).toBeInTheDocument()

    const patientsLink = screen.getByRole('menuitem', { name: 'Patients' })
    expect(patientsLink).toBeInTheDocument()
  })
})
