# Guide de Déploiement Mobile - Vitals

Documentation complète pour préparer et publier l'application Vitals sur Google Play Store et Apple App Store.

---

## 📱 Configuration Capacitor Actuelle

### Configuration de Base

**Fichier : `capacitor.config.json`**

```json
{
  "appId": "com.boli.vitals",
  "appName": "vitals",
  "webDir": "dist"
}
```

| Paramètre | Valeur            | Description                         |
| --------- | ----------------- | ----------------------------------- |
| `appId`   | `com.boli.vitals` | Identifiant unique de l'application |
| `appName` | `vitals`          | Nom de l'application                |
| `webDir`  | `dist`            | Dossier contenant le build web      |

### Configuration Android

**Fichier : `android/app/build.gradle`**

```gradle
android {
    namespace "com.boli.vitals"
    compileSdk rootProject.ext.compileSdkVersion
    defaultConfig {
        applicationId "com.boli.vitals"
        minSdkVersion rootProject.ext.minSdkVersion
        targetSdkVersion rootProject.ext.targetSdkVersion
        versionCode 1
        versionName "1.0"
    }
}
```

**Versions actuelles :**

- `versionCode`: 1 (compteur interne, doit être incrémenté à chaque build)
- `versionName`: "1.0" (version visible par l'utilisateur)
- `applicationId`: "com.boli.vitals"

**Permissions déclarées :**

- ✅ `INTERNET` - Nécessaire pour les appels API

### Configuration iOS

**Fichier : `ios/App/App/Info.plist`**

```xml
<key>CFBundleDisplayName</key>
<string>vitals</string>
<key>CFBundleIdentifier</key>
<string>$(PRODUCT_BUNDLE_IDENTIFIER)</string>
<key>CFBundleShortVersionString</key>
<string>$(MARKETING_VERSION)</string>
<key>CFBundleVersion</key>
<string>$(CURRENT_PROJECT_VERSION)</string>
```

**Orientations supportées :**

- iPhone : Portrait, Landscape Left, Landscape Right
- iPad : Portrait, Portrait Upside Down, Landscape Left, Landscape Right

---

## 📋 Checklist de Publication sur les Stores

### Phase 1 : Préparation des Assets 🎨

#### Icônes d'Application

**Android (Play Store)**

- [ ] **Icône adaptative** (format PNG)
  - Foreground : 108×108 dp (432×432 px @xxxhdpi)
  - Background : 108×108 dp (432×432 px @xxxhdpi)
- [ ] **Icônes de densité multiple** :
  - `mipmap-mdpi/` : 48×48 px
  - `mipmap-hdpi/` : 72×72 px
  - `mipmap-xhdpi/` : 96×96 px
  - `mipmap-xxhdpi/` : 144×144 px
  - `mipmap-xxxhdpi/` : 192×192 px

- [ ] **Icône de feature graphic** : 1024×500 px (pour la page store)
- [ ] **Icône haute résolution** : 512×512 px (pour la page store)

**iOS (App Store)**

- [ ] **App Icon** (tous en format PNG sans transparence) :
  - 1024×1024 px (App Store)
  - 180×180 px (iPhone @3x)
  - 120×120 px (iPhone @2x)
  - 167×167 px (iPad Pro @2x)
  - 152×152 px (iPad @2x)
  - 76×76 px (iPad)

- [ ] Vérifier qu'aucune transparence ou canal alpha n'est présent
- [ ] Vérifier le format RGB (pas CMYK)

#### Captures d'Écran

**Android**

- [ ] **Téléphone** (min. 2, max. 8) :
  - Portrait : 1080×1920 px ou plus
  - Paysage : 1920×1080 px ou plus
- [ ] **Tablette 7 pouces** (optionnel) :
  - 1536×2048 px ou plus
- [ ] **Tablette 10 pouces** (optionnel) :
  - 2048×2732 px ou plus

**iOS**

- [ ] **iPhone 6.7"** (iPhone 14 Pro Max) :
  - 1290×2796 px (portrait)
  - 2796×1290 px (paysage, optionnel)
- [ ] **iPhone 6.5"** (iPhone 11 Pro Max) :
  - 1242×2688 px
- [ ] **iPhone 5.5"** (iPhone 8 Plus) :
  - 1242×2208 px
- [ ] **iPad Pro 12.9"** (si support iPad) :
  - 2048×2732 px (portrait)
  - 2732×2048 px (paysage)

**🎯 Conseils pour les captures :**

- Montrer les fonctionnalités clés de l'application
- Utiliser du texte/annotations pour expliquer les features
- Privilégier du contenu réaliste (éviter lorem ipsum)
- Respecter les guidelines de design de chaque plateforme

#### Écrans de Splash

- [x] **Android** : Splash screens créés (multiples densités)
  - `drawable-*/splash.png`
- [x] **iOS** : LaunchScreen.storyboard configuré
  - Assets dans `Assets.xcassets/Splash.imageset/`

---

### Phase 2 : Informations sur le Store 📝

#### Informations Communes (Android & iOS)

- [ ] **Nom de l'application** (30 caractères max)
  - Actuel : "Vitals"
  - Suggestion : "Vitals - Suivi Patient"

- [ ] **Description courte** (80 caractères, Android uniquement)
  - Exemple : "Suivi des signes vitaux et gestion des patients en temps réel"

- [ ] **Description complète** :
  - Minimum 500 mots recommandé
  - Inclure :
    - Présentation de l'application
    - Fonctionnalités principales
    - Avantages pour l'utilisateur
    - Public cible
    - Support et contact

- [ ] **Mots-clés** (iOS, 100 caractères max)
  - Exemples : "santé, patient, signes vitaux, médical, infirmier, hôpital"

- [ ] **Catégorie** :
  - Android : Santé et remise en forme
  - iOS : Médecine

- [ ] **Contenu / Classement par âge** :
  - Suggéré : 12+ (contenu médical)

- [ ] **Politique de confidentialité** (URL) :
  - ⚠️ **OBLIGATOIRE** pour publier
  - Doit être hébergée et accessible publiquement

#### Informations Spécifiques Google Play

- [ ] **Vidéo YouTube** (optionnel, mais recommandé)
- [ ] **Type d'application** : Application
- [ ] **Gratuite ou payante** : Gratuite (présumé)
- [ ] **Contient des annonces** : Non
- [ ] **Achats intégrés** : Non (si applicable)
- [ ] **Classification du contenu** via questionnaire Google

#### Informations Spécifiques App Store

- [ ] **Sous-titre** (30 caractères, optionnel)
  - Exemple : "Gestion des patients"

- [ ] **Informations promotionnelles** (170 caractères)
  - Texte marketing pour attirer l'attention

- [ ] **Notes de version** (What's New)
  - Pour la première version : "Lancement de l'application Vitals"

- [ ] **Support technique** :
  - URL du site web de support
  - Email de support

---

### Phase 3 : Configuration Technique ⚙️

#### Android

- [ ] **Mise à jour du `versionCode`** dans `build.gradle`

  ```gradle
  versionCode 1  // Incrémenter pour chaque nouvelle soumission
  versionName "1.0.0"  // Version sémantique
  ```

- [ ] **Signature de l'application** :
  - [ ] Créer un keystore de production
    ```bash
    keytool -genkey -v -keystore vitals-release.keystore \
      -alias vitals -keyalg RSA -keysize 2048 -validity 10000
    ```
  - [ ] Ajouter les informations dans `gradle.properties` (hors Git)
    ```properties
    VITALS_RELEASE_STORE_FILE=vitals-release.keystore
    VITALS_RELEASE_KEY_ALIAS=vitals
    VITALS_RELEASE_STORE_PASSWORD=***
    VITALS_RELEASE_KEY_PASSWORD=***
    ```
  - [ ] Configurer la signature dans `build.gradle`
    ```gradle
    signingConfigs {
        release {
            storeFile file(VITALS_RELEASE_STORE_FILE)
            storePassword VITALS_RELEASE_STORE_PASSWORD
            keyAlias VITALS_RELEASE_KEY_ALIAS
            keyPassword VITALS_RELEASE_KEY_PASSWORD
        }
    }
    buildTypes {
        release {
            signingConfig signingConfigs.release
            minifyEnabled true
            proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'), 'proguard-rules.pro'
        }
    }
    ```

- [ ] **Optimisation ProGuard** :
  - [ ] Activer `minifyEnabled true`
  - [ ] Configurer `proguard-rules.pro` si nécessaire
  - [ ] Tester l'APK minifié avant soumission

- [ ] **Build de production** :

  ```bash
  cd android
  ./gradlew assembleRelease
  # ou pour un AAB (Android App Bundle, recommandé)
  ./gradlew bundleRelease
  ```

- [ ] **Tester l'APK/AAB** sur un appareil réel

#### iOS

- [ ] **Compte Apple Developer** (99$/an)
  - Inscription à https://developer.apple.com/

- [ ] **Certificats et Provisioning Profiles** :
  - [ ] Créer un certificat de distribution
  - [ ] Créer un App ID : `com.boli.vitals`
  - [ ] Créer un provisioning profile de distribution

- [ ] **Configuration Xcode** :
  - [ ] Ouvrir `ios/App/App.xcworkspace` dans Xcode
  - [ ] Sélectionner le bon Team dans Signing & Capabilities
  - [ ] Vérifier le Bundle Identifier : `com.boli.vitals`
  - [ ] Définir la version et le build number
    - Marketing Version : 1.0.0
    - Current Project Version : 1

- [ ] **App Store Connect** :
  - [ ] Créer une nouvelle app sur https://appstoreconnect.apple.com/
  - [ ] Configurer les informations de l'app
  - [ ] Ajouter les captures d'écran
  - [ ] Soumettre pour review

- [ ] **Build et Archive** :
  - [ ] Dans Xcode : Product > Archive
  - [ ] Valider l'archive
  - [ ] Distribuer vers App Store Connect

- [ ] **TestFlight** (optionnel mais recommandé) :
  - [ ] Distribuer aux testeurs internes
  - [ ] Distribuer aux testeurs externes
  - [ ] Collecter les retours

---

### Phase 4 : Conformité et Légal ⚖️

#### Documents Obligatoires

- [ ] **Politique de Confidentialité** (Privacy Policy)
  - Doit expliquer :
    - Quelles données sont collectées
    - Comment elles sont utilisées
    - Avec qui elles sont partagées
    - Comment les supprimer
  - Doit être accessible via URL publique

- [ ] **Conditions d'Utilisation** (Terms of Service)
  - Optionnel mais recommandé

- [ ] **Déclaration de conformité RGPD** (si utilisateurs EU)
  - Consentement pour la collecte de données
  - Droit à l'oubli
  - Portabilité des données

#### Sécurité et Permissions

**Android**

- [ ] Vérifier les permissions dans `AndroidManifest.xml`
  - Actuellement : `INTERNET` uniquement ✅
  - Ajouter des justifications si d'autres permissions sont nécessaires

- [ ] Questionnaire de sécurité Google Play :
  - Déclarer les pratiques de collecte de données
  - Indiquer si l'app est destinée aux enfants
  - Préciser le chiffrement des données

**iOS**

- [ ] Vérifier les descriptions de permissions dans `Info.plist`
  - Exemple si accès caméra :
    ```xml
    <key>NSCameraUsageDescription</key>
    <string>Vitals utilise la caméra pour scanner les codes-barres des médicaments</string>
    ```

- [ ] Questionnaire de confidentialité App Store :
  - Déclarer toutes les données collectées
  - Préciser si elles sont liées à l'utilisateur
  - Indiquer si elles servent au tracking

#### Conformité Médicale

⚠️ **IMPORTANT** : Vitals est une application médicale

- [ ] **Vérifier le statut réglementaire** :
  - L'app est-elle un dispositif médical ?
  - Nécessite-t-elle une certification CE (Europe) ou FDA (USA) ?

- [ ] **Avertissements à inclure** :
  - "Cette application ne remplace pas un avis médical professionnel"
  - "En cas d'urgence, contactez les services d'urgence"
  - Disclaimer sur l'utilisation des données

- [ ] **Conformité HIPAA** (si USA) :
  - Chiffrement des données de santé
  - Journalisation des accès
  - Accords BAA avec les sous-traitants

---

### Phase 5 : Tests Finaux ✅

#### Tests Fonctionnels

- [ ] **Test sur appareils réels** :
  - [ ] Android : Tester sur au moins 3 appareils de gammes différentes
  - [ ] iOS : Tester sur iPhone et iPad si supporté

- [ ] **Test des orientations** :
  - [ ] Portrait
  - [ ] Paysage (si supporté)

- [ ] **Test des versions OS** :
  - [ ] Android : Tester sur minSdk et versions récentes
  - [ ] iOS : Tester sur iOS 13+ minimum

- [ ] **Test de connectivité** :
  - [ ] WiFi
  - [ ] 4G/5G
  - [ ] Mode hors ligne (comportement de l'app)
  - [ ] Perte de connexion pendant une action

#### Tests de Performance

- [ ] **Temps de lancement** : < 3 secondes
- [ ] **Consommation batterie** : Pas d'anomalie
- [ ] **Utilisation mémoire** : Pas de fuites
- [ ] **Taille de l'APK/IPA** :
  - Android : < 100 MB (idéal < 50 MB)
  - iOS : < 150 MB (idéal < 100 MB)

#### Tests d'Accessibilité

- [ ] **TalkBack** (Android) / **VoiceOver** (iOS)
- [ ] **Contraste des couleurs** : Respecter WCAG 2.1 AA
- [ ] **Taille des zones tactiles** : Minimum 44×44 dp
- [ ] **Support du mode sombre** (optionnel)

---

### Phase 6 : Soumission 🚀

#### Google Play Store

1. [ ] **Créer un compte Google Play Console** (25$ unique)
2. [ ] **Créer une nouvelle application**
3. [ ] **Remplir le formulaire de contenu** :
   - Fiches du store (textes, captures, icônes)
   - Classification du contenu
   - Tarification et distribution
   - Déclaration de confidentialité
4. [ ] **Télécharger l'AAB/APK** :
   - Section "Production" > "Créer une version"
   - Uploader le fichier AAB (recommandé) ou APK
5. [ ] **Créer les notes de version**
6. [ ] **Soumettre pour examen**

**Délai de review** : 1-7 jours généralement

#### Apple App Store

1. [ ] **Créer un compte Apple Developer** (99$/an)
2. [ ] **Créer l'app dans App Store Connect**
3. [ ] **Configurer les informations** :
   - Nom, sous-titre, description
   - Captures d'écran pour chaque taille d'appareil
   - Icône 1024×1024
   - Catégorie et mots-clés
4. [ ] **Télécharger le build via Xcode** :
   - Product > Archive
   - Distribute App > App Store Connect
5. [ ] **Sélectionner le build dans App Store Connect**
6. [ ] **Configurer les options de version** :
   - Notes de version
   - Support et marketing URLs
   - Informations de contact
7. [ ] **Répondre au questionnaire de confidentialité**
8. [ ] **Soumettre pour examen**

**Délai de review** : 1-3 jours en moyenne (peut aller jusqu'à 1 semaine)

---

### Phase 7 : Post-Publication 📊

#### Monitoring

- [ ] **Configurer les outils d'analyse** :
  - Google Analytics pour Firebase (Android)
  - Firebase Crashlytics (Android & iOS)
  - App Store Connect Analytics (iOS)

- [ ] **Surveiller les métriques** :
  - Nombre de téléchargements
  - Notes et avis
  - Taux de crash
  - Temps de session
  - Taux de rétention

#### Support Utilisateur

- [ ] **Répondre aux avis** :
  - Positifs : Remerciements
  - Négatifs : Solutions et empathie

- [ ] **Créer un canal de support** :
  - Email dédié
  - FAQ sur le site web
  - Chat support (optionnel)

#### Mises à Jour

- [ ] **Planifier les mises à jour** :
  - Corrections de bugs : Chaque 2-4 semaines
  - Nouvelles fonctionnalités : Chaque 1-3 mois
  - Mises à jour de sécurité : Immédiatement si critique

- [ ] **Versioning sémantique** :
  - MAJOR.MINOR.PATCH
  - Exemple : 1.0.0 → 1.0.1 (bug fix) → 1.1.0 (nouvelle feature) → 2.0.0 (breaking change)

---

## 📊 Résumé des Délais

| Étape                      | Durée estimée    |
| -------------------------- | ---------------- |
| Préparation des assets     | 1-2 semaines     |
| Configuration technique    | 1 semaine        |
| Tests finaux               | 1 semaine        |
| Rédaction des descriptions | 2-3 jours        |
| Soumission                 | 1 jour           |
| Review Google Play         | 1-7 jours        |
| Review App Store           | 1-3 jours        |
| **TOTAL**                  | **3-5 semaines** |

---

## 🔗 Ressources Utiles

### Documentation Officielle

- [Google Play Console](https://play.google.com/console/)
- [Apple App Store Connect](https://appstoreconnect.apple.com/)
- [Capacitor Documentation](https://capacitorjs.com/)
- [Android Developer Guidelines](https://developer.android.com/distribute/best-practices/launch)
- [iOS Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/)

### Outils

- [App Icon Generator](https://www.appicon.co/) - Génération d'icônes multi-tailles
- [Screenshot Generator](https://www.screenshotone.com/) - Création de captures d'écran
- [Privacy Policy Generator](https://www.privacypolicygenerator.info/)
- [Google Play Pre-launch Report](https://support.google.com/googleplay/android-developer/answer/7002270) - Tests automatiques

---

## ✅ Checklist Rapide

```
Phase 1 : Assets
☐ Icônes (Android & iOS)
☐ Captures d'écran (Android & iOS)
☐ Écrans de splash

Phase 2 : Informations
☐ Descriptions et textes
☐ Mots-clés et catégories
☐ Politique de confidentialité

Phase 3 : Technique
☐ Versions et signatures
☐ Builds de production
☐ Tests sur appareils réels

Phase 4 : Conformité
☐ Documents légaux
☐ Permissions justifiées
☐ Conformité médicale

Phase 5 : Tests
☐ Tests fonctionnels
☐ Tests de performance
☐ Accessibilité

Phase 6 : Soumission
☐ Compte développeur créé
☐ Application configurée
☐ Review soumise

Phase 7 : Post-Publication
☐ Monitoring configuré
☐ Support utilisateur actif
☐ Plan de mises à jour
```

---

**Prochaine étape** : Consultez [APP_STORE_REJECTION.md](./APP_STORE_REJECTION.md) pour voir des exemples de rejets et leurs solutions.
