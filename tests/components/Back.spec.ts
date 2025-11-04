import { render } from '@testing-library/vue'
import Back from '../../src/components/Back.vue'
import { describe, it, expect, vi } from 'vitest'
import { i18n } from '../../src/plugins/i18n'
import { userEvent } from '@testing-library/user-event'
import { router } from '../../src/plugins/router'

describe('Back', () => {
  it('renders correctly', () => {
    const { getByRole } = render(Back, {
      global: {
        plugins: [i18n],
      },
    })
    expect(getByRole('button', { name: 'Retour' })).toBeInTheDocument()
  })

  it('navigates back when clicked', async () => {
    const backSpy = vi.spyOn(router, 'back')

    const { getByRole } = render(Back, {
      global: {
        plugins: [i18n, router],
      },
    })

    const button = getByRole('button', { name: 'Retour' })
    await userEvent.click(button)
    expect(backSpy).toHaveBeenCalledOnce()

    backSpy.mockRestore()
  })
})
