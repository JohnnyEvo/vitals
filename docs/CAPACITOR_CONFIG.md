# Configuration Capacitor - Guide Complet

Guide détaillé pour configurer et optimiser Capacitor pour l'application Vitals.

---

## 📋 Vue d'Ensemble

Capacitor est le runtime natif qui permet d'emballer l'application web Vitals dans des containers natifs iOS et Android.

**Version actuelle** : Capacitor 7.4.4

**Plateformes configurées** :
- ✅ Android
- ✅ iOS
- ✅ Web (Progressive Web App)

---

## ⚙️ Configuration Actuelle

### Fichier Principal : `capacitor.config.json`

```json
{
  "appId": "com.boli.vitals",
  "appName": "vitals",
  "webDir": "dist"
}
```

| Propriété | Valeur | Description |
|-----------|--------|-------------|
| `appId` | `com.boli.vitals` | Identifiant unique de l'application (reverse domain notation) |
| `appName` | `vitals` | Nom de l'application affiché sur les appareils |
| `webDir` | `dist` | Dossier contenant le build web (généré par Vite) |

### Configuration Recommandée Étendue

Pour une configuration de production complète, créez `capacitor.config.ts` :

```typescript
import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.boli.vitals',
  appName: 'Vitals',
  webDir: 'dist',
  
  // Configuration du serveur de dev (pour live reload)
  server: {
    // Décommenter pour développement avec live reload
    // url: 'http://192.168.1.100:5173',
    // cleartext: true
  },
  
  // Configuration Android
  android: {
    buildOptions: {
      keystorePath: undefined, // Chemin vers le keystore (production)
      keystorePassword: undefined,
      keystoreAlias: undefined,
      keystoreAliasPassword: undefined,
      releaseType: 'APK' // ou 'AAB' pour Google Play
    },
    backgroundColor: '#ffffff'
  },
  
  // Configuration iOS
  ios: {
    scheme: 'Vitals',
    contentInset: 'automatic',
    backgroundColor: '#ffffff'
  },
  
  // Plugins
  plugins: {
    // Configuration du SplashScreen
    SplashScreen: {
      launchShowDuration: 2000,
      launchAutoHide: true,
      backgroundColor: '#ffffff',
      androidScaleType: 'CENTER_CROP',
      showSpinner: false,
      splashFullScreen: false,
      splashImmersive: false
    }
  }
};

export default config;
```

---

## 🤖 Configuration Android

### Structure du Projet Android

```
android/
├── app/
│   ├── src/
│   │   └── main/
│   │       ├── AndroidManifest.xml    # Manifeste de l'app
│   │       ├── assets/                # Assets web
│   │       ├── java/                  # Code Java/Kotlin
│   │       └── res/                   # Ressources (icônes, etc.)
│   └── build.gradle                   # Configuration Gradle de l'app
├── build.gradle                       # Configuration Gradle projet
├── gradle.properties                  # Propriétés Gradle
└── variables.gradle                   # Variables de version
```

### AndroidManifest.xml

**Fichier : `android/app/src/main/AndroidManifest.xml`**

Configuration actuelle :

```xml
<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android">
    <application
        android:allowBackup="true"
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:supportsRtl="true"
        android:theme="@style/AppTheme">

        <activity
            android:name=".MainActivity"
            android:configChanges="orientation|keyboardHidden|keyboard|screenSize|locale|smallestScreenSize|screenLayout|uiMode|navigation"
            android:theme="@style/AppTheme.NoActionBarLaunch"
            android:launchMode="singleTask"
            android:exported="true">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>

    <!-- Permissions -->
    <uses-permission android:name="android.permission.INTERNET" />
</manifest>
```

### Permissions Android Courantes

Si vous avez besoin d'ajouter des fonctionnalités, voici les permissions courantes :

```xml
<!-- Réseau -->
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />

<!-- Caméra (si nécessaire pour scanner des codes) -->
<uses-permission android:name="android.permission.CAMERA" />
<uses-feature android:name="android.hardware.camera" android:required="false" />

<!-- Photos (si nécessaire pour joindre des images) -->
<uses-permission android:name="android.permission.READ_MEDIA_IMAGES" />
<uses-permission android:name="android.permission.READ_EXTERNAL_STORAGE"
    android:maxSdkVersion="32" />

<!-- Notifications (si push notifications) -->
<uses-permission android:name="android.permission.POST_NOTIFICATIONS" />

<!-- Localisation (si nécessaire) -->
<uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />
<uses-permission android:name="android.permission.ACCESS_FINE_LOCATION" />
```

### build.gradle de l'App

**Fichier : `android/app/build.gradle`**

```gradle
apply plugin: 'com.android.application'

android {
    namespace "com.boli.vitals"
    compileSdk rootProject.ext.compileSdkVersion
    
    defaultConfig {
        applicationId "com.boli.vitals"
        minSdkVersion rootProject.ext.minSdkVersion
        targetSdkVersion rootProject.ext.targetSdkVersion
        versionCode 1
        versionName "1.0.0"
    }
    
    buildTypes {
        debug {
            debuggable true
        }
        release {
            minifyEnabled true
            proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'),
                         'proguard-rules.pro'
            
            // Configuration de signature (à décommenter pour release)
            // signingConfig signingConfigs.release
        }
    }
}
```

### Configuration de la Signature (Production)

Pour signer l'APK en production, créez un fichier `keystore.properties` (à NE PAS commiter) :

```properties
storeFile=/path/to/vitals-release.keystore
storePassword=your_store_password
keyAlias=vitals
keyPassword=your_key_password
```

Et modifiez `build.gradle` :

```gradle
def keystorePropertiesFile = rootProject.file("keystore.properties")
def keystoreProperties = new Properties()
if (keystorePropertiesFile.exists()) {
    keystoreProperties.load(new FileInputStream(keystorePropertiesFile))
}

android {
    signingConfigs {
        release {
            if (keystorePropertiesFile.exists()) {
                storeFile file(keystoreProperties['storeFile'])
                storePassword keystoreProperties['storePassword']
                keyAlias keystoreProperties['keyAlias']
                keyPassword keystoreProperties['keyPassword']
            }
        }
    }
    
    buildTypes {
        release {
            signingConfig signingConfigs.release
        }
    }
}
```

---

## 🍎 Configuration iOS

### Structure du Projet iOS

```
ios/
└── App/
    ├── App/
    │   ├── AppDelegate.swift         # Delegate de l'app
    │   ├── Info.plist                # Configuration de l'app
    │   ├── Assets.xcassets/          # Assets (icônes, images)
    │   ├── Base.lproj/               # Storyboards
    │   └── public/                   # Assets web
    ├── App.xcodeproj/                # Projet Xcode
    └── Podfile                       # Dépendances CocoaPods
```

### Info.plist

**Fichier : `ios/App/App/Info.plist`**

Configuration minimale actuelle :

```xml
<?xml version="1.0" encoding="UTF-8"?>
<plist version="1.0">
<dict>
    <key>CFBundleDisplayName</key>
    <string>Vitals</string>
    
    <key>CFBundleIdentifier</key>
    <string>$(PRODUCT_BUNDLE_IDENTIFIER)</string>
    
    <key>CFBundleShortVersionString</key>
    <string>$(MARKETING_VERSION)</string>
    
    <key>CFBundleVersion</key>
    <string>$(CURRENT_PROJECT_VERSION)</string>
    
    <!-- Orientations supportées (iPhone) -->
    <key>UISupportedInterfaceOrientations</key>
    <array>
        <string>UIInterfaceOrientationPortrait</string>
        <string>UIInterfaceOrientationLandscapeLeft</string>
        <string>UIInterfaceOrientationLandscapeRight</string>
    </array>
</dict>
</plist>
```

### Descriptions de Permissions iOS

Si vous ajoutez des fonctionnalités nécessitant des permissions, ajoutez dans `Info.plist` :

```xml
<!-- Caméra -->
<key>NSCameraUsageDescription</key>
<string>Vitals utilise la caméra pour scanner les codes-barres des médicaments et faciliter la saisie des données.</string>

<!-- Photos -->
<key>NSPhotoLibraryUsageDescription</key>
<string>Vitals accède à vos photos pour joindre des images aux dossiers patients.</string>

<!-- Localisation (en cours d'utilisation) -->
<key>NSLocationWhenInUseUsageDescription</key>
<string>Vitals utilise votre localisation pour géolocaliser les interventions médicales.</string>

<!-- Notifications -->
<key>NSUserNotificationsUsageDescription</key>
<string>Vitals envoie des notifications pour vous alerter des mesures critiques.</string>

<!-- Contacts -->
<key>NSContactsUsageDescription</key>
<string>Vitals accède à vos contacts pour faciliter l'ajout de nouveaux patients.</string>
```

### Configuration des Capacités (Capabilities)

Dans Xcode, activez les capacités nécessaires :

1. Ouvrir `ios/App/App.xcworkspace`
2. Sélectionner le projet App
3. Onglet "Signing & Capabilities"
4. Cliquer sur "+ Capability"

**Capacités courantes** :
- Push Notifications (si notifications push)
- Background Modes (si synchronisation en arrière-plan)
- Associated Domains (si Universal Links)

---

## 🔌 Plugins Capacitor

### Plugins Installés

Vérifiez les plugins avec :

```bash
npx cap ls
```

### Plugins Recommandés pour Vitals

#### 1. **App** (inclus par défaut)

Gestion de l'état de l'application :

```typescript
import { App } from '@capacitor/app';

// Détecter quand l'app revient au premier plan
App.addListener('appStateChange', ({ isActive }) => {
  if (isActive) {
    // Rafraîchir les données
    console.log('App is active');
  }
});

// Bouton retour Android
App.addListener('backButton', ({ canGoBack }) => {
  if (!canGoBack) {
    App.exitApp();
  } else {
    window.history.back();
  }
});
```

#### 2. **Network** (recommandé)

Détecter l'état de connexion :

```bash
npm install @capacitor/network
npx cap sync
```

```typescript
import { Network } from '@capacitor/network';

// Vérifier l'état actuel
const status = await Network.getStatus();
console.log('Network status:', status.connected);

// Écouter les changements
Network.addListener('networkStatusChange', status => {
  console.log('Network status changed', status.connected);
  if (!status.connected) {
    showToast('Connexion perdue', 'warning');
  }
});
```

#### 3. **Storage** (recommandé)

Stockage sécurisé et persistant :

```bash
npm install @capacitor/preferences
npx cap sync
```

```typescript
import { Preferences } from '@capacitor/preferences';

// Stocker
await Preferences.set({
  key: 'user-token',
  value: 'abc123'
});

// Récupérer
const { value } = await Preferences.get({ key: 'user-token' });

// Supprimer
await Preferences.remove({ key: 'user-token' });
```

#### 4. **Splash Screen** (inclus)

```typescript
import { SplashScreen } from '@capacitor/splash-screen';

// Cacher le splash screen après chargement
await SplashScreen.hide();

// Afficher (si besoin)
await SplashScreen.show({
  showDuration: 2000,
  autoHide: true
});
```

#### 5. **Status Bar** (recommandé)

Personnaliser la barre de statut :

```bash
npm install @capacitor/status-bar
npx cap sync
```

```typescript
import { StatusBar, Style } from '@capacitor/status-bar';

// Style light (texte sombre sur fond clair)
await StatusBar.setStyle({ style: Style.Light });

// Style dark (texte clair sur fond sombre)
await StatusBar.setStyle({ style: Style.Dark });

// Couleur de fond (Android uniquement)
await StatusBar.setBackgroundColor({ color: '#4F46E5' });
```

#### 6. **Camera** (si nécessaire)

Pour scanner des codes-barres :

```bash
npm install @capacitor/camera
npx cap sync
```

```typescript
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

const takePicture = async () => {
  const image = await Camera.getPhoto({
    quality: 90,
    allowEditing: false,
    resultType: CameraResultType.Uri,
    source: CameraSource.Camera
  });
  
  return image.webPath;
};
```

---

## 🔄 Workflow de Développement

### 1. Développement Web

```bash
# Développer en mode web
npm run dev

# Accéder à http://localhost:5173
```

### 2. Développement Mobile avec Live Reload

**Configuration** :

1. Trouver votre IP locale :
   ```bash
   # macOS/Linux
   ipconfig getifaddr en0
   
   # Windows
   ipconfig
   ```

2. Modifier `capacitor.config.ts` :
   ```typescript
   server: {
     url: 'http://192.168.1.100:5173', // Votre IP
     cleartext: true
   }
   ```

3. Synchroniser :
   ```bash
   npm run build
   npx cap sync
   ```

4. Lancer l'app native :
   ```bash
   # Android
   npx cap run android
   
   # iOS
   npx cap open ios
   # Puis lancer depuis Xcode
   ```

**⚠️ Important** : Commentez la configuration `server` avant de builder pour production !

### 3. Build de Production

```bash
# 1. Build web
npm run build

# 2. Synchroniser avec les projets natifs
npx cap sync

# 3. Ouvrir dans l'IDE natif
npx cap open android  # ou ios

# 4. Builder depuis l'IDE
# Android Studio : Build > Generate Signed Bundle / APK
# Xcode : Product > Archive
```

---

## 🧪 Tests sur Appareils

### Android

**Option 1 : Appareil physique**

1. Activer le mode développeur sur l'appareil
2. Activer le débogage USB
3. Connecter via USB
4. Lancer : `npx cap run android`

**Option 2 : Émulateur**

1. Ouvrir Android Studio
2. AVD Manager > Create Virtual Device
3. Lancer l'émulateur
4. Lancer : `npx cap run android`

### iOS

**Option 1 : Appareil physique** (nécessite compte Apple Developer)

1. Connecter l'iPhone via USB
2. Dans Xcode : Sélectionner l'appareil
3. Product > Run

**Option 2 : Simulateur**

1. Dans Xcode : Sélectionner un simulateur
2. Product > Run

---

## 🐛 Débogage

### Console Logs

**Android** :

```bash
# Afficher tous les logs
npx cap run android -l

# Ou utiliser adb directement
adb logcat | grep -i "capacitor\|console"
```

**iOS** :

Utiliser la console dans Xcode : View > Debug Area > Activate Console

### Chrome DevTools (Android)

1. Connecter l'appareil Android via USB
2. Ouvrir Chrome : `chrome://inspect`
3. Cliquer sur "Inspect" sous votre app

### Safari Web Inspector (iOS)

1. Sur iPhone : Réglages > Safari > Avancé > Inspecteur Web
2. Connecter l'iPhone
3. Safari (Mac) > Développement > [Votre iPhone] > [Votre app]

---

## 📦 Mise à Jour de Capacitor

Pour mettre à jour Capacitor :

```bash
# Vérifier les versions actuelles
npx cap doctor

# Mettre à jour le CLI et le core
npm install @capacitor/cli@latest @capacitor/core@latest

# Mettre à jour les plateformes
npm install @capacitor/android@latest @capacitor/ios@latest

# Synchroniser les changements
npx cap sync
```

---

## 🔒 Sécurité

### Checklist de Sécurité

- [ ] **HTTPS uniquement** pour les API en production
- [ ] **Stockage sécurisé** : Utiliser `@capacitor/preferences` au lieu de localStorage
- [ ] **Pas de données sensibles** dans le code source
- [ ] **Variables d'environnement** pour les clés API
- [ ] **Content Security Policy** configurée
- [ ] **Certificate Pinning** pour les APIs critiques (optionnel)

### Configuration CSP

Dans `index.html` :

```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self' https:; 
               style-src 'self' 'unsafe-inline'; 
               script-src 'self' 'unsafe-inline' 'unsafe-eval';">
```

---

## 📚 Ressources

- [Documentation Capacitor](https://capacitorjs.com/docs)
- [Plugins Officiels](https://capacitorjs.com/docs/apis)
- [Community Plugins](https://github.com/capacitor-community)
- [Forum Ionic](https://forum.ionicframework.com/)

---

## ✅ Checklist de Configuration

```
Configuration de Base
☐ capacitor.config.json configuré
☐ Android SDK installé
☐ Xcode installé (macOS)
☐ CocoaPods installé (macOS)

Android
☐ AndroidManifest.xml vérifié
☐ Permissions justifiées
☐ Icônes générées
☐ Keystore créé (production)
☐ build.gradle configuré

iOS
☐ Info.plist vérifié
☐ Descriptions de permissions ajoutées
☐ Icônes générées
☐ Certificats configurés
☐ Bundle ID configuré

Plugins
☐ Plugins nécessaires installés
☐ npx cap sync exécuté
☐ Permissions natives configurées

Tests
☐ Test sur émulateur Android
☐ Test sur appareil Android réel
☐ Test sur simulateur iOS
☐ Test sur appareil iOS réel
☐ Test en mode hors ligne
```

---

**Prochaine étape** : Consultez [MOBILE_DEPLOYMENT.md](./MOBILE_DEPLOYMENT.md) pour la checklist de publication complète.

