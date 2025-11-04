import { render } from '@testing-library/vue'
import DataDetailPatient from '../../../src/components/Patients/DataDetailPatient.vue'
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { i18n } from '../../../src/plugins/i18n'
import type { Patient } from '../../../src/procedures/Patients/patients'

describe('DataDetailPatient', () => {
  let mockPatient: Patient

  beforeEach(() => {
    mockPatient = {
      id: 1,
      firstName: 'Jean',
      lastName: 'Dupont',
      dateOfBirth: '1980-05-15',
      gender: 'M',
      email: 'jean.dupont@example.com',
      phone: '+33123456789',
      address: '123 Rue de la Paix, 75001 Paris',
      bloodType: 'O+',
      allergies: ['Pénicilline', 'Arachides'],
      medicalHistory: 'Hypertension, diabète de type 2',
      doctor: 'Dr. Marie Martin',
      lastVisit: '2024-10-15',
      createdAt: '2023-01-10',
    }
  })

  describe('Content Rendering', () => {
    it('renders patient date of birth formatted correctly', () => {
      const { getByText } = render(DataDetailPatient, {
        props: { patient: mockPatient },
        global: { plugins: [i18n] },
      })

      const formattedDate = new Date('1980-05-15').toLocaleDateString('fr-FR')
      expect(getByText(formattedDate)).toBeInTheDocument()
    })

    it('renders male gender correctly', () => {
      const { getByText } = render(DataDetailPatient, {
        props: { patient: mockPatient },
        global: { plugins: [i18n] },
      })

      expect(getByText('Masculin')).toBeInTheDocument()
    })

    it('renders female gender correctly', () => {
      const femalePatient = { ...mockPatient, gender: 'F' as const }
      const { getByText } = render(DataDetailPatient, {
        props: { patient: femalePatient },
        global: { plugins: [i18n] },
      })

      expect(getByText('Féminin')).toBeInTheDocument()
    })

    it('renders patient email', () => {
      const { getByText } = render(DataDetailPatient, {
        props: { patient: mockPatient },
        global: { plugins: [i18n] },
      })

      expect(getByText('jean.dupont@example.com')).toBeInTheDocument()
    })

    it('renders patient phone', () => {
      const { getByText } = render(DataDetailPatient, {
        props: { patient: mockPatient },
        global: { plugins: [i18n] },
      })

      expect(getByText('+33123456789')).toBeInTheDocument()
    })

    it('renders patient address', () => {
      const { getByText } = render(DataDetailPatient, {
        props: { patient: mockPatient },
        global: { plugins: [i18n] },
      })

      expect(getByText('123 Rue de la Paix, 75001 Paris')).toBeInTheDocument()
    })

    it('renders patient blood type', () => {
      const { getByText } = render(DataDetailPatient, {
        props: { patient: mockPatient },
        global: { plugins: [i18n] },
      })

      expect(getByText('O+')).toBeInTheDocument()
    })

    it('renders patient medical history', () => {
      const { getByText } = render(DataDetailPatient, {
        props: { patient: mockPatient },
        global: { plugins: [i18n] },
      })

      expect(getByText('Hypertension, diabète de type 2')).toBeInTheDocument()
    })

    it('renders patient doctor', () => {
      const { getByText } = render(DataDetailPatient, {
        props: { patient: mockPatient },
        global: { plugins: [i18n] },
      })

      expect(getByText('Dr. Marie Martin')).toBeInTheDocument()
    })
  })

  describe('Allergies Formatting', () => {
    it('renders multiple allergies joined by comma and space', () => {
      const { getByText } = render(DataDetailPatient, {
        props: { patient: mockPatient },
        global: { plugins: [i18n] },
      })

      expect(getByText('Pénicilline, Arachides')).toBeInTheDocument()
    })

    it('renders single allergy correctly', () => {
      const patientWithOneAllergy = { ...mockPatient, allergies: ['Pénicilline'] }
      const { getByText } = render(DataDetailPatient, {
        props: { patient: patientWithOneAllergy },
        global: { plugins: [i18n] },
      })

      expect(getByText('Pénicilline')).toBeInTheDocument()
    })

    it('renders empty string for no allergies', () => {
      const patientWithNoAllergies = { ...mockPatient, allergies: [] }
      const { container } = render(DataDetailPatient, {
        props: { patient: patientWithNoAllergies },
        global: { plugins: [i18n] },
      })

      expect(container.textContent).toContain('Allergies')
    })

    it('renders many allergies correctly', () => {
      const patientWithManyAllergies = {
        ...mockPatient,
        allergies: ['Pénicilline', 'Arachides', 'Latex', 'Pollen', 'Fruits de mer'],
      }
      const { getByText } = render(DataDetailPatient, {
        props: { patient: patientWithManyAllergies },
        global: { plugins: [i18n] },
      })

      expect(getByText('Pénicilline, Arachides, Latex, Pollen, Fruits de mer')).toBeInTheDocument()
    })
  })

  describe('Date Formatting', () => {
    it('formats date according to French locale', () => {
      const { container } = render(DataDetailPatient, {
        props: { patient: mockPatient },
        global: { plugins: [i18n] },
      })

      const formattedDate = new Date('1980-05-15').toLocaleDateString('fr-FR')
      expect(container.textContent).toContain(formattedDate)
    })

    it('handles different date formats', () => {
      const patientWithDifferentDate = {
        ...mockPatient,
        dateOfBirth: '2000-12-31',
      }
      const { container } = render(DataDetailPatient, {
        props: { patient: patientWithDifferentDate },
        global: { plugins: [i18n] },
      })

      const formattedDate = new Date('2000-12-31').toLocaleDateString('fr-FR')
      expect(container.textContent).toContain(formattedDate)
    })
  })

  describe('Internationalization', () => {
    it('displays all field labels in French', () => {
      const { getByText } = render(DataDetailPatient, {
        props: { patient: mockPatient },
        global: { plugins: [i18n] },
      })

      expect(getByText('Date de naissance')).toBeInTheDocument()
      expect(getByText('Sexe')).toBeInTheDocument()
      expect(getByText('Email')).toBeInTheDocument()
      expect(getByText('Téléphone')).toBeInTheDocument()
      expect(getByText('Adresse')).toBeInTheDocument()
      expect(getByText('Type sanguin')).toBeInTheDocument()
      expect(getByText('Allergies')).toBeInTheDocument()
      expect(getByText('Historique médical')).toBeInTheDocument()
      expect(getByText('Médecin')).toBeInTheDocument()
    })
  })

  describe('Edge Cases', () => {
    it('handles empty strings in patient data', () => {
      const patientWithEmptyFields = {
        ...mockPatient,
        medicalHistory: '',
        address: '',
      }
      const { container } = render(DataDetailPatient, {
        props: { patient: patientWithEmptyFields },
        global: { plugins: [i18n] },
      })

      expect(container.textContent).toContain('Historique médical')
      expect(container.textContent).toContain('Adresse')
    })

    it('handles special characters in patient data', () => {
      const patientWithSpecialChars = {
        ...mockPatient,
        firstName: 'Jean-François',
        lastName: "D'Alembert",
        address: "L'avenue des Champs-Élysées & Co.",
      }
      const { getByText } = render(DataDetailPatient, {
        props: { patient: patientWithSpecialChars },
        global: { plugins: [i18n] },
      })

      expect(getByText("L'avenue des Champs-Élysées & Co.")).toBeInTheDocument()
    })

    it('handles very long text content', () => {
      const patientWithLongContent = {
        ...mockPatient,
        medicalHistory:
          'Historique médical très long avec de nombreux détails sur les conditions passées, les traitements reçus, les chirurgies effectuées, et les problèmes de santé chroniques qui nécessitent un suivi régulier par plusieurs spécialistes différents.',
      }
      const { container } = render(DataDetailPatient, {
        props: { patient: patientWithLongContent },
        global: { plugins: [i18n] },
      })

      expect(container.textContent).toContain('Historique médical très long')
    })

    it('handles different blood types', () => {
      const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

      bloodTypes.forEach(bloodType => {
        const patientWithBloodType = { ...mockPatient, bloodType }
        const { getByText } = render(DataDetailPatient, {
          props: { patient: patientWithBloodType },
          global: { plugins: [i18n] },
        })

        expect(getByText(bloodType)).toBeInTheDocument()
      })
    })
  })
})
