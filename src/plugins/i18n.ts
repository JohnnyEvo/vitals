import { createI18n } from 'vue-i18n'

export const i18n = createI18n({
  legacy: false,
  locale: 'fr',
  fallbackLocale: 'fr',
  messages: {
    fr: {
      back: 'Retour',
      navigation: {
        label: 'Navigation principale',
        menu: 'Menu',
        menuItems: 'Éléments du menu',
        home: 'Accueil',
        patients: 'Patients',
        patient: 'Profil du patient',
        addMeasurement: 'Ajouter une mesure',
        addMeasurementModal: {
          title: 'Ajouter une mesure',
          description: 'Ajoutez une nouvelle mesure pour ce patient',
          cancel: 'Annuler',
          save: 'Enregistrer',
        },
      },
      notifications: {
        title: 'Notifications',
        close: 'Fermer la notification',
      },
      app: {
        title: 'Vitals',
      },
      patients: {
        detail: {
          title: 'Détail du patient',
          birthday: 'Date de naissance',
          gender: 'Sexe',
          genderMale: 'Masculin',
          genderFemale: 'Féminin',
          email: 'Email',
          phone: 'Téléphone',
          address: 'Adresse',
          bloodType: 'Type sanguin',
          allergies: 'Allergies',
          medicalHistory: 'Historique médical',
          doctor: 'Médecin',
        },
        list: {
          title: 'Liste des patients',
          loading: 'Chargement des patients...',
          empty: 'Aucun patient trouvé',
          resultsLabel: '{count} patient(s) trouvé(s)',
        },
        summary: {
          view: 'Voir',
          viewPatient: 'Voir le profil de {name}',
        },
        show: {
          title: 'Profil de {name}',
          loading: 'Chargement du patient...',
          error: 'Erreur lors du chargement du patient',
          tabs: {
            information: 'Informations',
            measures: 'Mesures',
          },
        },
        measurements: {
          add: 'Ajouter une mesure',
          table: {
            caption: 'Mesures de {type}',
          },
          type: 'Type',
          value: 'Valeur',
          unit: 'Unité',
          notes: 'Notes',
          measuredBy: 'Mesuré par',
          addMeasurementModal: {
            title: 'Ajouter une mesure',
            description: 'Ajoutez une nouvelle mesure pour ce patient',
            cancel: 'Annuler',
            save: 'Enregistrer',
            success: 'Mesure ajoutée avec succès',
            error: "Erreur lors de l'ajout de la mesure",
          },
          types: {
            heart_rate: 'Fréquence cardiaque',
            blood_pressure: 'Pression artérielle',
            temperature: 'Température',
            weight: 'Poids',
            height: 'Taille',
            oxygen_saturation: 'Saturation en oxygène',
            blood_glucose: 'Glycémie',
            glucose: 'Glycémie',
            cholesterol: 'Cholestérol',
          },
          columns: {
            timestamp: 'Date et heure',
            value: 'Valeur',
            unit: 'Unité',
            notes: 'Notes',
            measuredBy: 'Mesuré par',
          },
          empty: 'Aucune mesure disponible',
        },
      },
      dialog: {
        close: 'Fermer le dialogue',
      },
      errors: {
        loadingPatients: 'Erreur lors du chargement des patients',
        loadingPatient: 'Erreur lors du chargement du patient',
        noData: 'Aucune donnée disponible',
        network: 'Erreur réseau : impossible de se connecter au serveur',
        timeout: "Délai d'attente dépassé : le serveur a mis trop de temps à répondre",
        apiUnavailable: "L'API n'est pas disponible",
        unknown: "Une erreur inattendue s'est produite",
      },
    },
  },
})
