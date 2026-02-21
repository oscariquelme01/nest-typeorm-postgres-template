export const APP_MODULES = {
  EXAMPLE: 'example',
}

export type APP_MODULE = (typeof APP_MODULES)[keyof typeof APP_MODULES]
