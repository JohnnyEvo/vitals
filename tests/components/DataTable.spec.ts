import { render } from '@testing-library/vue'
import DataTable, { type DataTableProps } from '../../src/components/DataTable.vue'
import { describe, it, expect } from 'vitest'
import { i18n } from '../../src/plugins/i18n'

describe('DataTable', () => {
  const mockHeaders = ['timestamp', 'value', 'unit', 'notes']
  const mockRows = [
    { timestamp: '2024-01-01', value: 120, unit: 'mmHg', notes: 'Morning reading' },
    { timestamp: '2024-01-02', value: 118, unit: 'mmHg', notes: 'Evening reading' },
    { timestamp: '2024-01-03', value: 122, unit: 'mmHg', notes: '' },
  ]

  const defaultProps: DataTableProps = {
    headers: mockHeaders,
    rows: mockRows,
  }

  describe('Accessibility', () => {
    it('uses semantic HTML table structure', () => {
      const { container } = render(DataTable, {
        props: defaultProps,
        global: { plugins: [i18n] },
      })

      const table = container.querySelector('table')
      expect(table).toBeInTheDocument()
      expect(table?.tagName).toBe('TABLE')
    })

    it('properly structures thead and tbody elements', () => {
      const { container } = render(DataTable, {
        props: defaultProps,
        global: { plugins: [i18n] },
      })

      const thead = container.querySelector('thead')
      const tbody = container.querySelector('tbody')

      expect(thead).toBeInTheDocument()
      expect(tbody).toBeInTheDocument()
    })

    it('has proper table headers with th elements', () => {
      const { container } = render(DataTable, {
        props: defaultProps,
        global: { plugins: [i18n] },
      })

      const thElements = container.querySelectorAll('th')
      expect(thElements).toHaveLength(mockHeaders.length)
    })

    it('maintains proper table structure for screen readers', () => {
      const { container } = render(DataTable, {
        props: defaultProps,
        global: { plugins: [i18n] },
      })

      const table = container.querySelector('table')
      const thead = container.querySelector('thead')
      const tbody = container.querySelector('tbody')

      expect(thead?.parentElement).toBe(table)
      expect(tbody?.parentElement).toBe(table)
    })
  })

  describe('Content Rendering', () => {
    it('renders all headers with translations', () => {
      const { container } = render(DataTable, {
        props: defaultProps,
        global: { plugins: [i18n] },
      })

      const headers = container.querySelectorAll('th')
      expect(headers).toHaveLength(mockHeaders.length)
    })

    it('renders all rows correctly', () => {
      const { container } = render(DataTable, {
        props: defaultProps,
        global: { plugins: [i18n] },
      })

      const rows = container.querySelectorAll('tbody tr')
      expect(rows).toHaveLength(mockRows.length)
    })

    it('renders all cells for each row', () => {
      const { container } = render(DataTable, {
        props: defaultProps,
        global: { plugins: [i18n] },
      })

      const firstRow = container.querySelector('tbody tr')
      const cells = firstRow?.querySelectorAll('td')
      expect(cells).toHaveLength(mockHeaders.length)
    })

    it('displays cell values correctly', () => {
      const { getByText, getAllByText } = render(DataTable, {
        props: defaultProps,
        global: { plugins: [i18n] },
      })

      expect(getByText('2024-01-01')).toBeInTheDocument()
      expect(getByText('120')).toBeInTheDocument()
      expect(getAllByText('mmHg').length).toBeGreaterThan(0)
      expect(getByText('Morning reading')).toBeInTheDocument()
    })

    it('handles numeric values correctly', () => {
      const { getByText } = render(DataTable, {
        props: defaultProps,
        global: { plugins: [i18n] },
      })

      expect(getByText('120')).toBeInTheDocument()
      expect(getByText('118')).toBeInTheDocument()
      expect(getByText('122')).toBeInTheDocument()
    })

    it('properly escapes HTML in content to prevent XSS', () => {
      const xssRows = [
        {
          timestamp: '<script>alert("xss")</script>',
          value: '<img src=x onerror=alert(1)>',
          unit: 'test',
          notes: '<b>bold</b>',
        },
      ]

      const { container } = render(DataTable, {
        props: { headers: mockHeaders, rows: xssRows },
        global: { plugins: [i18n] },
      })

      expect(container.querySelector('script')).not.toBeInTheDocument()
      expect(container.querySelector('img')).not.toBeInTheDocument()

      expect(container.textContent).toContain('<script>')
      expect(container.textContent).toContain('<img')
    })
  })

  describe('Edge Cases', () => {
    it('handles empty rows gracefully', () => {
      const { container } = render(DataTable, {
        props: { headers: mockHeaders, rows: [] },
        global: { plugins: [i18n] },
      })

      const tbody = container.querySelector('tbody')
      const rows = tbody?.querySelectorAll('tr')
      expect(rows).toHaveLength(0)
    })

    it('handles single row correctly', () => {
      const singleRow = [mockRows[0]]
      const { container } = render(DataTable, {
        props: { headers: mockHeaders, rows: singleRow },
        global: { plugins: [i18n] },
      })

      const rows = container.querySelectorAll('tbody tr')
      expect(rows).toHaveLength(1)
    })

    it('handles empty string values', () => {
      const { container } = render(DataTable, {
        props: defaultProps,
        global: { plugins: [i18n] },
      })

      const cells = container.querySelectorAll('tbody tr:last-child td')
      const notesCell = cells[3]
      expect(notesCell.textContent).toBe('')
    })

    it('handles missing properties in rows', () => {
      const incompleteRows = [{ timestamp: '2024-01-01', value: 100 }]

      const { container } = render(DataTable, {
        props: { headers: mockHeaders, rows: incompleteRows },
        global: { plugins: [i18n] },
      })

      const cells = container.querySelectorAll('tbody tr td')
      expect(cells).toHaveLength(mockHeaders.length)
    })

    it('maintains row order', () => {
      const { container } = render(DataTable, {
        props: defaultProps,
        global: { plugins: [i18n] },
      })

      const rows = Array.from(container.querySelectorAll('tbody tr'))
      const firstRowFirstCell = rows[0].querySelector('td')
      expect(firstRowFirstCell?.textContent).toBe('2024-01-01')
    })

    it('handles very long content without breaking layout', () => {
      const longRows = [
        {
          timestamp: '2024-01-01 12:34:56.789',
          value: 123456789,
          unit: 'Very long unit name that might cause layout issues',
          notes:
            'This is a very long note that contains a lot of text and should be handled properly by the component without breaking the layout or causing overflow issues',
        },
      ]

      const { container } = render(DataTable, {
        props: { headers: mockHeaders, rows: longRows },
        global: { plugins: [i18n] },
      })

      expect(container.textContent).toContain('This is a very long note')
    })
  })

  describe('Styling and Layout', () => {
    it('applies table styling classes', () => {
      const { container } = render(DataTable, {
        props: defaultProps,
        global: { plugins: [i18n] },
      })

      const table = container.querySelector('table')
      expect(table).toHaveClass('table', 'table-xs', 'table-fixed')
    })

    it('has overflow handling for horizontal scrolling', () => {
      const { container } = render(DataTable, {
        props: defaultProps,
        global: { plugins: [i18n] },
      })

      const wrapper = container.querySelector('.overflow-x-auto')
      expect(wrapper).toBeInTheDocument()
    })

    it('applies text styling to headers', () => {
      const { container } = render(DataTable, {
        props: defaultProps,
        global: { plugins: [i18n] },
      })

      const headers = container.querySelectorAll('th')
      headers.forEach(header => {
        expect(header).toHaveClass('whitespace-normal', 'text-xs')
      })
    })

    it('applies text styling to cells', () => {
      const { container } = render(DataTable, {
        props: defaultProps,
        global: { plugins: [i18n] },
      })

      const cells = container.querySelectorAll('td')
      cells.forEach(cell => {
        expect(cell).toHaveClass('whitespace-normal', 'text-xs')
      })
    })
  })

  describe('Dynamic Headers', () => {
    it('renders different number of headers correctly', () => {
      const twoHeaders = ['timestamp', 'value']
      const twoHeaderRows = [{ timestamp: '2024-01-01', value: 100 }]

      const { container } = render(DataTable, {
        props: { headers: twoHeaders, rows: twoHeaderRows },
        global: { plugins: [i18n] },
      })

      const headers = container.querySelectorAll('th')
      expect(headers).toHaveLength(2)
    })

    it('matches cell count to header count', () => {
      const { container } = render(DataTable, {
        props: defaultProps,
        global: { plugins: [i18n] },
      })

      const headers = container.querySelectorAll('th')
      const firstRowCells = container.querySelectorAll('tbody tr:first-child td')
      expect(firstRowCells).toHaveLength(headers.length)
    })
  })

  describe('Internationalization', () => {
    it('uses i18n for header translations', () => {
      const { container } = render(DataTable, {
        props: defaultProps,
        global: { plugins: [i18n] },
      })

      const headers = container.querySelectorAll('th')
      expect(headers.length).toBeGreaterThan(0)
    })
  })
})

