import { describe, it, expect } from 'vitest'
import { i18n } from '../../src/plugins/i18n'

describe('i18n Plugin', () => {
  describe('Configuration', () => {
    it('should be configured with legacy mode disabled', () => {
      expect(i18n.mode).toBe('composition')
    })

    it('should have French as default locale', () => {
      expect(i18n.global.locale.value).toBe('fr')
    })

    it('should have French as fallback locale', () => {
      expect(i18n.global.fallbackLocale.value).toBe('fr')
    })

    it('should have messages defined', () => {
      const messages = i18n.global.messages.value
      expect(messages).toBeDefined()
      expect(messages.fr).toBeDefined()
    })
  })

  describe('French Translations', () => {
    const t = i18n.global.t

    describe('General', () => {
      it('should have back translation', () => {
        expect(t('back')).toBe('Retour')
      })
    })

    describe('Navigation', () => {
      it('should have navigation translations', () => {
        expect(t('navigation.label')).toBe('Navigation principale')
        expect(t('navigation.menu')).toBe('Menu')
        expect(t('navigation.menuItems')).toBe('Éléments du menu')
        expect(t('navigation.home')).toBe('Accueil')
        expect(t('navigation.patients')).toBe('Patients')
        expect(t('navigation.patient')).toBe('Profil du patient')
        expect(t('navigation.addMeasurement')).toBe('Ajouter une mesure')
      })

      it('should have add measurement modal translations', () => {
        expect(t('navigation.addMeasurementModal.title')).toBe('Ajouter une mesure')
        expect(t('navigation.addMeasurementModal.description')).toBe(
          'Ajoutez une nouvelle mesure pour ce patient'
        )
        expect(t('navigation.addMeasurementModal.cancel')).toBe('Annuler')
        expect(t('navigation.addMeasurementModal.save')).toBe('Enregistrer')
      })
    })

    describe('Notifications', () => {
      it('should have notification translations', () => {
        expect(t('notifications.title')).toBe('Notifications')
        expect(t('notifications.close')).toBe('Fermer la notification')
      })
    })

    describe('App', () => {
      it('should have app title translation', () => {
        expect(t('app.title')).toBe('Vitals')
      })
    })

    describe('Patients Detail', () => {
      it('should have patient detail translations', () => {
        expect(t('patients.detail.title')).toBe('Détail du patient')
        expect(t('patients.detail.birthday')).toBe('Date de naissance')
        expect(t('patients.detail.gender')).toBe('Sexe')
        expect(t('patients.detail.genderMale')).toBe('Masculin')
        expect(t('patients.detail.genderFemale')).toBe('Féminin')
        expect(t('patients.detail.email')).toBe('Email')
        expect(t('patients.detail.phone')).toBe('Téléphone')
        expect(t('patients.detail.address')).toBe('Adresse')
        expect(t('patients.detail.bloodType')).toBe('Type sanguin')
        expect(t('patients.detail.allergies')).toBe('Allergies')
        expect(t('patients.detail.medicalHistory')).toBe('Historique médical')
        expect(t('patients.detail.doctor')).toBe('Médecin')
      })
    })

    describe('Patients List', () => {
      it('should have patient list translations', () => {
        expect(t('patients.list.title')).toBe('Liste des patients')
        expect(t('patients.list.loading')).toBe('Chargement des patients...')
        expect(t('patients.list.empty')).toBe('Aucun patient trouvé')
      })

      it('should support parametrized results label', () => {
        expect(t('patients.list.resultsLabel', { count: 5 })).toBe('5 patient(s) trouvé(s)')
        expect(t('patients.list.resultsLabel', { count: 1 })).toBe('1 patient(s) trouvé(s)')
      })
    })

    describe('Patients Summary', () => {
      it('should have patient summary translations', () => {
        expect(t('patients.summary.view')).toBe('Voir')
      })

      it('should support parametrized view patient label', () => {
        expect(t('patients.summary.viewPatient', { name: 'Jean Dupont' })).toBe(
          'Voir le profil de Jean Dupont'
        )
      })
    })

    describe('Patients Show', () => {
      it('should have patient show translations', () => {
        expect(t('patients.show.loading')).toBe('Chargement du patient...')
        expect(t('patients.show.error')).toBe('Erreur lors du chargement du patient')
      })

      it('should support parametrized title', () => {
        expect(t('patients.show.title', { name: 'Jean Dupont' })).toBe('Profil de Jean Dupont')
      })

      it('should have tab translations', () => {
        expect(t('patients.show.tabs.information')).toBe('Informations')
        expect(t('patients.show.tabs.measures')).toBe('Mesures')
      })
    })

    describe('Measurements', () => {
      it('should have measurement translations', () => {
        expect(t('patients.measurements.add')).toBe('Ajouter une mesure')
        expect(t('patients.measurements.type')).toBe('Type')
        expect(t('patients.measurements.value')).toBe('Valeur')
        expect(t('patients.measurements.unit')).toBe('Unité')
        expect(t('patients.measurements.notes')).toBe('Notes')
        expect(t('patients.measurements.measuredBy')).toBe('Mesuré par')
        expect(t('patients.measurements.empty')).toBe('Aucune mesure disponible')
      })

      it('should have measurement table translations', () => {
        expect(t('patients.measurements.table.caption', { type: 'glucose' })).toBe(
          'Mesures de glucose'
        )
      })

      it('should have add measurement modal translations', () => {
        expect(t('patients.measurements.addMeasurementModal.title')).toBe('Ajouter une mesure')
        expect(t('patients.measurements.addMeasurementModal.description')).toBe(
          'Ajoutez une nouvelle mesure pour ce patient'
        )
        expect(t('patients.measurements.addMeasurementModal.cancel')).toBe('Annuler')
        expect(t('patients.measurements.addMeasurementModal.save')).toBe('Enregistrer')
        expect(t('patients.measurements.addMeasurementModal.success')).toBe(
          'Mesure ajoutée avec succès'
        )
        expect(t('patients.measurements.addMeasurementModal.error')).toBe(
          "Erreur lors de l'ajout de la mesure"
        )
      })

      it('should have measurement type translations', () => {
        expect(t('patients.measurements.types.heart_rate')).toBe('Fréquence cardiaque')
        expect(t('patients.measurements.types.blood_pressure')).toBe('Pression artérielle')
        expect(t('patients.measurements.types.temperature')).toBe('Température')
        expect(t('patients.measurements.types.weight')).toBe('Poids')
        expect(t('patients.measurements.types.height')).toBe('Taille')
        expect(t('patients.measurements.types.oxygen_saturation')).toBe('Saturation en oxygène')
        expect(t('patients.measurements.types.blood_glucose')).toBe('Glycémie')
        expect(t('patients.measurements.types.glucose')).toBe('Glycémie')
        expect(t('patients.measurements.types.cholesterol')).toBe('Cholestérol')
      })

      it('should have measurement column translations', () => {
        expect(t('patients.measurements.columns.timestamp')).toBe('Date et heure')
        expect(t('patients.measurements.columns.value')).toBe('Valeur')
        expect(t('patients.measurements.columns.unit')).toBe('Unité')
        expect(t('patients.measurements.columns.notes')).toBe('Notes')
        expect(t('patients.measurements.columns.measuredBy')).toBe('Mesuré par')
      })
    })

    describe('Dialog', () => {
      it('should have dialog translations', () => {
        expect(t('dialog.close')).toBe('Fermer le dialogue')
      })
    })

    describe('Errors', () => {
      it('should have error translations', () => {
        expect(t('errors.loadingPatients')).toBe('Erreur lors du chargement des patients')
        expect(t('errors.loadingPatient')).toBe('Erreur lors du chargement du patient')
        expect(t('errors.noData')).toBe('Aucune donnée disponible')
        expect(t('errors.network')).toBe('Erreur réseau : impossible de se connecter au serveur')
        expect(t('errors.timeout')).toBe(
          "Délai d'attente dépassé : le serveur a mis trop de temps à répondre"
        )
        expect(t('errors.apiUnavailable')).toBe("L'API n'est pas disponible")
        expect(t('errors.unknown')).toBe("Une erreur inattendue s'est produite")
      })
    })
  })

  describe('Translation Keys', () => {
    it('should return key when translation is missing', () => {
      const t = i18n.global.t
      expect(t('nonexistent.key')).toBe('nonexistent.key')
    })

    it('should handle nested translation keys', () => {
      const t = i18n.global.t
      expect(t('patients.detail.email')).toBe('Email')
    })

    it('should handle deep nested translation keys', () => {
      const t = i18n.global.t
      expect(t('patients.measurements.addMeasurementModal.success')).toBe(
        'Mesure ajoutée avec succès'
      )
    })
  })

  describe('Parameterized Translations', () => {
    const t = i18n.global.t

    it('should replace single parameter', () => {
      expect(t('patients.summary.viewPatient', { name: 'Test' })).toBe('Voir le profil de Test')
    })

    it('should replace parameter in list results', () => {
      expect(t('patients.list.resultsLabel', { count: 10 })).toBe('10 patient(s) trouvé(s)')
      expect(t('patients.list.resultsLabel', { count: 0 })).toBe('0 patient(s) trouvé(s)')
    })

    it('should replace parameter in patient show title', () => {
      expect(t('patients.show.title', { name: 'Marie Martin' })).toBe('Profil de Marie Martin')
    })

    it('should replace parameter in measurement table caption', () => {
      expect(t('patients.measurements.table.caption', { type: 'température' })).toBe(
        'Mesures de température'
      )
    })

    it('should handle special characters in parameters', () => {
      expect(t('patients.summary.viewPatient', { name: "Jean-François O'Neill" })).toBe(
        "Voir le profil de Jean-François O'Neill"
      )
    })

    it('should handle empty parameters', () => {
      expect(t('patients.summary.viewPatient', { name: '' })).toBe('Voir le profil de ')
    })

    it('should handle numeric parameters', () => {
      expect(t('patients.list.resultsLabel', { count: 123 })).toBe('123 patient(s) trouvé(s)')
    })
  })

  describe('Message Structure', () => {
    const messages = i18n.global.messages.value.fr

    it('should have all top-level keys', () => {
      expect(messages).toHaveProperty('back')
      expect(messages).toHaveProperty('navigation')
      expect(messages).toHaveProperty('notifications')
      expect(messages).toHaveProperty('app')
      expect(messages).toHaveProperty('patients')
      expect(messages).toHaveProperty('dialog')
      expect(messages).toHaveProperty('errors')
    })

    it('should have properly structured navigation object', () => {
      expect(messages.navigation).toHaveProperty('label')
      expect(messages.navigation).toHaveProperty('menu')
      expect(messages.navigation).toHaveProperty('menuItems')
      expect(messages.navigation).toHaveProperty('home')
      expect(messages.navigation).toHaveProperty('patients')
      expect(messages.navigation).toHaveProperty('addMeasurementModal')
    })

    it('should have properly structured patients object', () => {
      expect(messages.patients).toHaveProperty('detail')
      expect(messages.patients).toHaveProperty('list')
      expect(messages.patients).toHaveProperty('summary')
      expect(messages.patients).toHaveProperty('show')
      expect(messages.patients).toHaveProperty('measurements')
    })

    it('should have properly structured measurements object', () => {
      expect(messages.patients.measurements).toHaveProperty('add')
      expect(messages.patients.measurements).toHaveProperty('type')
      expect(messages.patients.measurements).toHaveProperty('value')
      expect(messages.patients.measurements).toHaveProperty('unit')
      expect(messages.patients.measurements).toHaveProperty('notes')
      expect(messages.patients.measurements).toHaveProperty('measuredBy')
      expect(messages.patients.measurements).toHaveProperty('types')
      expect(messages.patients.measurements).toHaveProperty('columns')
      expect(messages.patients.measurements).toHaveProperty('addMeasurementModal')
    })
  })

  describe('Special Characters and Unicode', () => {
    const t = i18n.global.t

    it('should handle accented characters', () => {
      expect(t('patients.detail.birthday')).toBe('Date de naissance')
      expect(t('patients.detail.genderFemale')).toBe('Féminin')
    })

    it('should handle apostrophes', () => {
      expect(t('errors.timeout')).toContain("Délai d'attente")
      expect(t('errors.apiUnavailable')).toContain("L'API")
      expect(t('errors.unknown')).toContain("s'est produite")
    })

    it('should handle special French characters', () => {
      expect(t('patients.detail.phone')).toBe('Téléphone')
      expect(t('patients.detail.medicalHistory')).toBe('Historique médical')
      expect(t('patients.measurements.types.heart_rate')).toBe('Fréquence cardiaque')
    })
  })

  describe('Type Safety', () => {
    it('should export a valid i18n instance', () => {
      expect(i18n).toBeDefined()
      expect(i18n.global).toBeDefined()
      expect(typeof i18n.global.t).toBe('function')
    })

    it('should have correct global properties', () => {
      expect(i18n.global.locale).toBeDefined()
      expect(i18n.global.fallbackLocale).toBeDefined()
      expect(i18n.global.messages).toBeDefined()
    })
  })

  describe('Consistency', () => {
    const messages = i18n.global.messages.value.fr

    it('should have consistent naming for modal actions', () => {
      expect(messages.navigation.addMeasurementModal).toHaveProperty('cancel')
      expect(messages.navigation.addMeasurementModal).toHaveProperty('save')
      expect(messages.patients.measurements.addMeasurementModal).toHaveProperty('cancel')
      expect(messages.patients.measurements.addMeasurementModal).toHaveProperty('save')
    })

    it('should use consistent wording for "Ajouter une mesure"', () => {
      expect(messages.navigation.addMeasurement).toBe('Ajouter une mesure')
      expect(messages.navigation.addMeasurementModal.title).toBe('Ajouter une mesure')
      expect(messages.patients.measurements.add).toBe('Ajouter une mesure')
      expect(messages.patients.measurements.addMeasurementModal.title).toBe('Ajouter une mesure')
    })

    it('should use consistent wording for cancel and save', () => {
      expect(messages.navigation.addMeasurementModal.cancel).toBe('Annuler')
      expect(messages.patients.measurements.addMeasurementModal.cancel).toBe('Annuler')
      expect(messages.navigation.addMeasurementModal.save).toBe('Enregistrer')
      expect(messages.patients.measurements.addMeasurementModal.save).toBe('Enregistrer')
    })
  })

  describe('Completeness', () => {
    const messages = i18n.global.messages.value.fr

    it('should have all measurement types translated', () => {
      const types = messages.patients.measurements.types
      expect(types).toHaveProperty('heart_rate')
      expect(types).toHaveProperty('blood_pressure')
      expect(types).toHaveProperty('temperature')
      expect(types).toHaveProperty('weight')
      expect(types).toHaveProperty('glucose')
      expect(types).toHaveProperty('cholesterol')
    })

    it('should have all measurement columns translated', () => {
      const columns = messages.patients.measurements.columns
      expect(columns).toHaveProperty('timestamp')
      expect(columns).toHaveProperty('value')
      expect(columns).toHaveProperty('unit')
      expect(columns).toHaveProperty('notes')
      expect(columns).toHaveProperty('measuredBy')
    })

    it('should have all error types translated', () => {
      const errors = messages.errors
      expect(errors).toHaveProperty('loadingPatients')
      expect(errors).toHaveProperty('loadingPatient')
      expect(errors).toHaveProperty('noData')
      expect(errors).toHaveProperty('network')
      expect(errors).toHaveProperty('timeout')
      expect(errors).toHaveProperty('apiUnavailable')
      expect(errors).toHaveProperty('unknown')
    })
  })
})
