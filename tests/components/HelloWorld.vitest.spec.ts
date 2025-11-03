import { describe, it, expect } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/vue'
import HelloWorld from '../../src/components/HelloWorld.vue'

describe('HelloWorld avec Testing Library', () => {
  it('renders with correct message', () => {
    render(HelloWorld, {
      props: { msg: 'Hello Vitest' }
    })
    
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Hello Vitest')
  })

  it('increments count when button is clicked', async () => {
    render(HelloWorld, {
      props: { msg: 'Test' }
    })
    
    const button = screen.getByRole('button', { name: /count is 0/i })
    expect(button).toBeInTheDocument()
    
    await fireEvent.click(button)
    expect(screen.getByRole('button', { name: /count is 1/i })).toBeInTheDocument()
    
    await fireEvent.click(button)
    expect(screen.getByRole('button', { name: /count is 2/i })).toBeInTheDocument()
  })

  it('displays all expected links', () => {
    render(HelloWorld, {
      props: { msg: 'Test Links' }
    })
    
    const links = screen.getAllByRole('link')
    expect(links).toHaveLength(2)
    
    const createVueLink = screen.getByRole('link', { name: /create-vue/i })
    expect(createVueLink).toHaveAttribute('href', 'https://vuejs.org/guide/quick-start.html#local')
    expect(createVueLink).toHaveAttribute('target', '_blank')
  })

  it('renders code element', () => {
    render(HelloWorld, {
      props: { msg: 'Test' }
    })
    
    const codeElement = screen.getByText('components/HelloWorld.vue')
    expect(codeElement.tagName).toBe('CODE')
  })
})

