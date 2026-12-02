/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_WHATSAPP_NUMBER?: string
  readonly VITE_WHATSAPP_MESSAGE?: string
  readonly VITE_CONTACT_EMAIL?: string
  readonly VITE_EMAIL_SUBJECT?: string
  readonly VITE_PHONE_DISPLAY?: string
  readonly VITE_PHONE_VALUE?: string
  readonly VITE_SOCIAL_INSTAGRAM?: string
  readonly VITE_SOCIAL_TWITTER?: string
  readonly VITE_WEB3FORMS_ACCESS_KEY?: string
  readonly VITE_CLOUDINARY_CLOUD_NAME?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

