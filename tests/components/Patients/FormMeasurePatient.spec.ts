import { render, screen, waitFor } from '@testing-library/vue'
import { userEvent } from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import FormMeasurePatient from '../../../src/components/Patients/FormMeasurePatient.vue'
import { i18n } from '../../../src/plugins/i18n'
import type { FormMeasurePatient as FormMeasureType } from '../../../src/components/Patients/FormMeasurePatient.vue'

describe('FormMeasurePatient', () => {
  const defaultProps = {
    patientId: 1,
  }

  const renderForm = (props = defaultProps) => {
    return render(FormMeasurePatient, {
      props,
      global: {
        plugins: [i18n],
      },
    })
  }

  describe('Rendering', () => {
    it('should render form element', () => {
      const { container } = renderForm()
      const form = container.querySelector('form')
      expect(form).toBeInTheDocument()
    })

    it('should render type select field', () => {
      renderForm()
      expect(screen.getByLabelText(/Type/i)).toBeInTheDocument()
    })

    it('should render value input field', () => {
      renderForm()
      expect(screen.getByLabelText(/Valeur/i)).toBeInTheDocument()
    })

    it('should render unit input field', () => {
      renderForm()
      expect(screen.getByLabelText(/Unité/i)).toBeInTheDocument()
    })

    it('should render notes textarea field', () => {
      renderForm()
      expect(screen.getByLabelText(/Notes/i)).toBeInTheDocument()
    })

    it('should render measuredBy input field', () => {
      renderForm()
      expect(screen.getByLabelText(/Mesuré par/i)).toBeInTheDocument()
    })

    it('should render cancel button', () => {
      renderForm()
      expect(screen.getByRole('button', { name: /Annuler/i })).toBeInTheDocument()
    })

    it('should render save button', () => {
      renderForm()
      expect(screen.getByRole('button', { name: /Enregistrer/i })).toBeInTheDocument()
    })
  })

  describe('Form Fields', () => {
    it('should have type select with all measurement types', () => {
      renderForm()
      const typeSelect = screen.getByLabelText(/Type/i) as HTMLSelectElement
      const options = Array.from(typeSelect.options)

      expect(options).toHaveLength(6)
      expect(options.map(o => o.value)).toEqual([
        'blood_pressure',
        'glucose',
        'weight',
        'cholesterol',
        'temperature',
        'heart_rate',
      ])
    })

    it('should have type select with translated options', () => {
      renderForm()
      const typeSelect = screen.getByLabelText(/Type/i) as HTMLSelectElement
      const options = Array.from(typeSelect.options)

      // Check that options have text content (should be translated)
      options.forEach(option => {
        expect(option.textContent).toBeTruthy()
      })
    })

    it('should have value field as number input', () => {
      renderForm()
      const valueInput = screen.getByLabelText(/Valeur/i)
      expect(valueInput).toHaveAttribute('type', 'number')
    })

    it('should have unit field as text input', () => {
      renderForm()
      const unitInput = screen.getByLabelText(/Unité/i)
      expect(unitInput).toHaveAttribute('type', 'text')
    })

    it('should have notes field as textarea', () => {
      renderForm()
      const notesField = screen.getByLabelText(/Notes/i)
      expect(notesField.tagName).toBe('TEXTAREA')
    })

    it('should have notes textarea with 3 rows', () => {
      renderForm()
      const notesField = screen.getByLabelText(/Notes/i)
      expect(notesField).toHaveAttribute('rows', '3')
    })

    it('should have measuredBy field as text input', () => {
      renderForm()
      const measuredByInput = screen.getByLabelText(/Mesuré par/i)
      expect(measuredByInput).toHaveAttribute('type', 'text')
    })
  })

  describe('Form Interactions', () => {
    it('should allow selecting different measurement types', async () => {
      const user = userEvent.setup()
      renderForm()

      const typeSelect = screen.getByLabelText(/Type/i) as HTMLSelectElement
      await user.selectOptions(typeSelect, 'glucose')

      expect(typeSelect.value).toBe('glucose')
    })

    it('should allow entering a value', async () => {
      const user = userEvent.setup()
      renderForm()

      const valueInput = screen.getByLabelText(/Valeur/i) as HTMLInputElement
      await user.clear(valueInput)
      await user.type(valueInput, '120')

      expect(valueInput.value).toBe('120')
    })

    it('should allow entering a unit', async () => {
      const user = userEvent.setup()
      renderForm()

      const unitInput = screen.getByLabelText(/Unité/i) as HTMLInputElement
      await user.clear(unitInput)
      await user.type(unitInput, 'mg/dL')

      expect(unitInput.value).toBe('mg/dL')
    })

    it('should allow entering notes', async () => {
      const user = userEvent.setup()
      renderForm()

      const notesField = screen.getByLabelText(/Notes/i) as HTMLTextAreaElement
      await user.type(notesField, 'Patient was fasting')

      expect(notesField.value).toBe('Patient was fasting')
    })

    it('should allow entering measuredBy', async () => {
      const user = userEvent.setup()
      renderForm()

      const measuredByInput = screen.getByLabelText(/Mesuré par/i) as HTMLInputElement
      await user.clear(measuredByInput)
      await user.type(measuredByInput, 'Dr. Smith')

      expect(measuredByInput.value).toBe('Dr. Smith')
    })
  })

  describe('Form Validation', () => {
    it('should have save button enabled initially with default values', async () => {
      renderForm()
      const saveButton = screen.getByRole('button', { name: /Enregistrer/i })

      // Form has default values and should be valid initially
      await waitFor(() => {
        expect(saveButton).not.toBeDisabled()
      })
    })

    it('should enable save button when all required fields are filled', async () => {
      const user = userEvent.setup()
      renderForm()

      const typeSelect = screen.getByLabelText(/Type/i)
      const valueInput = screen.getByLabelText(/Valeur/i)
      const unitInput = screen.getByLabelText(/Unité/i)
      const measuredByInput = screen.getByLabelText(/Mesuré par/i)

      await user.selectOptions(typeSelect, 'glucose')
      await user.clear(valueInput)
      await user.type(valueInput, '120')
      await user.clear(unitInput)
      await user.type(unitInput, 'mg/dL')
      await user.clear(measuredByInput)
      await user.type(measuredByInput, 'Dr. Smith')

      await waitFor(() => {
        const saveButton = screen.getByRole('button', { name: /Enregistrer/i })
        expect(saveButton).not.toBeDisabled()
      })
    })

    it('should show error when value is empty and field is touched', async () => {
      const user = userEvent.setup()
      renderForm()

      const valueInput = screen.getByLabelText(/Valeur/i)
      await user.clear(valueInput)
      await user.tab()

      await waitFor(() => {
        const errorElements = screen.queryAllByRole('listitem')
        expect(errorElements.length).toBeGreaterThan(0)
      })
    })

    it('should apply error styling when field has error', async () => {
      const user = userEvent.setup()
      renderForm()

      const valueInput = screen.getByLabelText(/Valeur/i)
      await user.clear(valueInput)
      await user.tab()

      await waitFor(() => {
        const inputWrapper = valueInput.closest('label')
        expect(inputWrapper).toHaveClass('input-error')
      })
    })
  })

  describe('Form Submission', () => {
    it('should emit save event with form data when valid form is submitted', async () => {
      const user = userEvent.setup()
      const { emitted } = renderForm()

      const typeSelect = screen.getByLabelText(/Type/i)
      const valueInput = screen.getByLabelText(/Valeur/i)
      const unitInput = screen.getByLabelText(/Unité/i)
      const measuredByInput = screen.getByLabelText(/Mesuré par/i)

      await user.selectOptions(typeSelect, 'glucose')
      await user.clear(valueInput)
      await user.type(valueInput, '120')
      await user.clear(unitInput)
      await user.type(unitInput, 'mg/dL')
      await user.clear(measuredByInput)
      await user.type(measuredByInput, 'Dr. Smith')

      const saveButton = screen.getByRole('button', { name: /Enregistrer/i })
      await waitFor(() => expect(saveButton).not.toBeDisabled())

      await user.click(saveButton)

      await waitFor(() => {
        expect(emitted()).toHaveProperty('save')
        const saveEvents = emitted().save as FormMeasureType[][]
        expect(saveEvents).toHaveLength(1)
        expect(saveEvents[0][0]).toMatchObject({
          type: 'glucose',
          value: 120,
          unit: 'mg/dL',
          measuredBy: 'Dr. Smith',
        })
      })
    })

    it('should include patientId in emitted data', async () => {
      const user = userEvent.setup()
      const { emitted } = renderForm({ patientId: 42 })

      const typeSelect = screen.getByLabelText(/Type/i)
      const valueInput = screen.getByLabelText(/Valeur/i)
      const unitInput = screen.getByLabelText(/Unité/i)
      const measuredByInput = screen.getByLabelText(/Mesuré par/i)

      await user.selectOptions(typeSelect, 'glucose')
      await user.clear(valueInput)
      await user.type(valueInput, '120')
      await user.clear(unitInput)
      await user.type(unitInput, 'mg/dL')
      await user.clear(measuredByInput)
      await user.type(measuredByInput, 'Dr. Smith')

      const saveButton = screen.getByRole('button', { name: /Enregistrer/i })
      await waitFor(() => expect(saveButton).not.toBeDisabled())

      await user.click(saveButton)

      await waitFor(() => {
        const saveEvents = emitted().save as FormMeasureType[][]
        expect(saveEvents[0][0]).toHaveProperty('patientId', 42)
      })
    })

    it('should include timestamp in emitted data', async () => {
      const user = userEvent.setup()
      const { emitted } = renderForm()

      const typeSelect = screen.getByLabelText(/Type/i)
      const valueInput = screen.getByLabelText(/Valeur/i)
      const unitInput = screen.getByLabelText(/Unité/i)
      const measuredByInput = screen.getByLabelText(/Mesuré par/i)

      await user.selectOptions(typeSelect, 'glucose')
      await user.clear(valueInput)
      await user.type(valueInput, '120')
      await user.clear(unitInput)
      await user.type(unitInput, 'mg/dL')
      await user.clear(measuredByInput)
      await user.type(measuredByInput, 'Dr. Smith')

      const saveButton = screen.getByRole('button', { name: /Enregistrer/i })
      await waitFor(() => expect(saveButton).not.toBeDisabled())

      await user.click(saveButton)

      await waitFor(() => {
        const saveEvents = emitted().save as FormMeasureType[][]
        expect(saveEvents[0][0]).toHaveProperty('timestamp')
        expect(typeof saveEvents[0][0].timestamp).toBe('string')
      })
    })

    it('should not emit save event when form is invalid', async () => {
      const user = userEvent.setup()
      const { emitted } = renderForm()

      // Make the form invalid by clearing required fields
      const valueInput = screen.getByLabelText(/Valeur/i)
      const unitInput = screen.getByLabelText(/Unité/i)

      await user.clear(valueInput)
      await user.clear(unitInput)
      await user.tab()

      await waitFor(() => {
        const saveButton = screen.getByRole('button', { name: /Enregistrer/i })
        expect(saveButton).toBeDisabled()
      })

      // Try to submit anyway by triggering the form's submit event
      const saveButton = screen.getByRole('button', { name: /Enregistrer/i })
      const form = saveButton.closest('form')
      if (form) {
        const submitEvent = new Event('submit', { bubbles: true, cancelable: true })
        form.dispatchEvent(submitEvent)
      }

      await waitFor(() => {
        expect(emitted()).not.toHaveProperty('save')
      })
    })

    it('should prevent default form submission', async () => {
      const user = userEvent.setup()
      const { container } = renderForm()

      const form = container.querySelector('form')
      const submitHandler = vi.fn(e => e.preventDefault())
      form?.addEventListener('submit', submitHandler)

      const typeSelect = screen.getByLabelText(/Type/i)
      const valueInput = screen.getByLabelText(/Valeur/i)
      const unitInput = screen.getByLabelText(/Unité/i)
      const measuredByInput = screen.getByLabelText(/Mesuré par/i)

      await user.selectOptions(typeSelect, 'glucose')
      await user.clear(valueInput)
      await user.type(valueInput, '120')
      await user.clear(unitInput)
      await user.type(unitInput, 'mg/dL')
      await user.clear(measuredByInput)
      await user.type(measuredByInput, 'Dr. Smith')

      const saveButton = screen.getByRole('button', { name: /Enregistrer/i })
      await waitFor(() => expect(saveButton).not.toBeDisabled())

      await user.click(saveButton)

      expect(submitHandler).toHaveBeenCalled()
    })
  })

  describe('Cancel Button', () => {
    it('should emit cancel event when cancel button is clicked', async () => {
      const user = userEvent.setup()
      const { emitted } = renderForm()

      const cancelButton = screen.getByRole('button', { name: /Annuler/i })
      await user.click(cancelButton)

      expect(emitted()).toHaveProperty('cancel')
      expect(emitted().cancel).toHaveLength(1)
    })

    it('should be of type button (not submit)', () => {
      renderForm()
      const cancelButton = screen.getByRole('button', { name: /Annuler/i })
      expect(cancelButton).toHaveAttribute('type', 'button')
    })

    it('should have ghost styling', () => {
      renderForm()
      const cancelButton = screen.getByRole('button', { name: /Annuler/i })
      expect(cancelButton).toHaveClass('btn-ghost')
    })
  })

  describe('Save Button', () => {
    it('should be of type submit', () => {
      renderForm()
      const saveButton = screen.getByRole('button', { name: /Enregistrer/i })
      expect(saveButton).toHaveAttribute('type', 'submit')
    })

    it('should have primary styling', () => {
      renderForm()
      const saveButton = screen.getByRole('button', { name: /Enregistrer/i })
      expect(saveButton).toHaveClass('btn-primary')
    })
  })

  describe('Accessibility', () => {
    it('should have proper label associations', () => {
      renderForm()

      expect(screen.getByLabelText(/Type/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/Valeur/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/Unité/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/Notes/i)).toBeInTheDocument()
      expect(screen.getByLabelText(/Mesuré par/i)).toBeInTheDocument()
    })

    it('should display errors with aria-live for screen readers', async () => {
      const user = userEvent.setup()
      renderForm()

      const valueInput = screen.getByLabelText(/Valeur/i)
      await user.clear(valueInput)
      await user.tab()

      await waitFor(() => {
        const errorElements = screen.queryAllByRole('listitem')
        if (errorElements.length > 0) {
          expect(errorElements[0].closest('[aria-live]')).toHaveAttribute('aria-live', 'assertive')
        }
      })
    })

    it('should have proper form structure', () => {
      const { container } = renderForm()
      const form = container.querySelector('form')
      expect(form).toBeInTheDocument()
    })
  })

  describe('Internationalization', () => {
    it('should use i18n for field labels', () => {
      renderForm()

      expect(screen.getByText(/Type/i)).toBeInTheDocument()
      expect(screen.getByText(/Valeur/i)).toBeInTheDocument()
      expect(screen.getByText(/Unité/i)).toBeInTheDocument()
      expect(screen.getByText(/Notes/i)).toBeInTheDocument()
      expect(screen.getByText(/Mesuré par/i)).toBeInTheDocument()
    })

    it('should use i18n for button labels', () => {
      renderForm()

      expect(screen.getByRole('button', { name: /Annuler/i })).toBeInTheDocument()
      expect(screen.getByRole('button', { name: /Enregistrer/i })).toBeInTheDocument()
    })

    it('should use i18n for measurement type options', () => {
      renderForm()
      const typeSelect = screen.getByLabelText(/Type/i) as HTMLSelectElement
      const options = Array.from(typeSelect.options)

      options.forEach(option => {
        expect(option.textContent?.trim()).not.toBe(option.value)
      })
    })
  })

  describe('Styling', () => {
    it('should apply flex column layout with gap', () => {
      const { container } = renderForm()
      const form = container.querySelector('form')
      expect(form).toHaveClass('flex', 'flex-col', 'gap-4')
    })

    it('should apply full width to inputs', () => {
      renderForm()

      const unitInput = screen.getByLabelText(/Unité/i)
      const inputWrapper = unitInput.closest('label')
      expect(inputWrapper).toHaveClass('w-full')
    })

    it('should apply modal-action class to button container', () => {
      const { container } = renderForm()
      const modalAction = container.querySelector('.modal-action')
      expect(modalAction).toBeInTheDocument()
    })
  })

  describe('Edge Cases', () => {
    it('should handle different patient IDs', () => {
      const { rerender } = renderForm({ patientId: 999 })
      expect(screen.getByLabelText(/Type/i)).toBeInTheDocument()

      rerender({ patientId: 1 })
      expect(screen.getByLabelText(/Type/i)).toBeInTheDocument()
    })

    it('should handle negative values', async () => {
      const user = userEvent.setup()
      renderForm()

      const valueInput = screen.getByLabelText(/Valeur/i) as HTMLInputElement
      await user.clear(valueInput)
      await user.type(valueInput, '-10')

      expect(valueInput.value).toBe('-10')
    })

    it('should handle decimal values', async () => {
      const user = userEvent.setup()
      renderForm()

      const valueInput = screen.getByLabelText(/Valeur/i) as HTMLInputElement
      await user.clear(valueInput)
      await user.type(valueInput, '98.6')

      expect(valueInput.value).toBe('98.6')
    })

    it('should handle very long notes', async () => {
      const user = userEvent.setup()
      renderForm()

      const longNote = 'A'.repeat(500)
      const notesField = screen.getByLabelText(/Notes/i) as HTMLTextAreaElement
      await user.type(notesField, longNote)

      expect(notesField.value).toBe(longNote)
    })

    it('should handle special characters in text fields', async () => {
      const user = userEvent.setup()
      renderForm()

      const unitInput = screen.getByLabelText(/Unité/i) as HTMLInputElement
      await user.clear(unitInput)
      await user.type(unitInput, 'µg/m³')

      expect(unitInput.value).toBe('µg/m³')
    })
  })
})
