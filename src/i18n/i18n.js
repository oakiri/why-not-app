import { I18n } from 'i18n-js';
import { getLocales } from 'expo-localization';

// Importa tus archivos de traducción
import es from './es.json';
import en from './en.json';

// Crea una nueva instancia de I18n
const i18n = new I18n({
  es, // Español
  en, // Inglés
});

// Detecta el idioma del dispositivo del usuario
const deviceLanguage = getLocales()[0].languageCode;

// Establece el idioma de la app al del dispositivo, o usa 'es' por defecto
i18n.locale = deviceLanguage || 'es';

// Cuando una clave no se encuentra en el idioma actual, usará el idioma por defecto (en este caso, inglés, el primero de la lista)
i18n.enableFallback = true;

// Exporta la instancia configurada para usarla en toda la app
export default i18n;