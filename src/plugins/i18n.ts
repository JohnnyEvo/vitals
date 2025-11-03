import { createI18n } from 'vue-i18n'

export const i18n = createI18n({
  legacy: false,
  locale: 'fr',
  fallbackLocale: 'fr',
  messages: {
    fr: {
      navigation: {
        label: 'Navigation principale',
        menu: 'Menu',
        menuItems: 'Éléments du menu',
        home: 'Accueil',
        patients: 'Patients',
      },
      notifications: {
        title: 'Notifications',
        close: 'Fermer la notification',
      },
      app: {
        title: 'Vitals',
      },
      patients: {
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
      },
      errors: {
        loadingPatients: 'Erreur lors du chargement des patients',
        network: 'Erreur réseau : impossible de se connecter au serveur',
        timeout: 'Délai d\'attente dépassé : le serveur a mis trop de temps à répondre',
        apiUnavailable: 'L\'API n\'est pas disponible',
        unknown: 'Une erreur inattendue s\'est produite',
      },
    },
  },
})
