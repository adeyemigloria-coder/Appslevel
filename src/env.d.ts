/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Origin of the AppsLevel learning app (see .env). */
  readonly NEXT_PUBLIC_LEARNING_URL?: string
  /** Canonical origin of this marketing site, used for SEO/meta URLs. */
  readonly NEXT_PUBLIC_SITE_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
