import { createI18n } from "vue-i18n";

export const i18n = createI18n({
    locale: 'fr',
    fallbackLocale: 'fr',
    messages: {
        fr: {
            message: {
                hello: 'Bonjour le monde'
            }
        }
    }
})