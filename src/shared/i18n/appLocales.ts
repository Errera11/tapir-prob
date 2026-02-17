export type systemLocales = 'ru'
export interface ApplicationLocaleProps {
  code: systemLocales
  name: string
}

export const RuLocale: ApplicationLocaleProps = { code: 'ru', name: 'RU' }

export const applicationLocales: ApplicationLocaleProps[] = [RuLocale]
