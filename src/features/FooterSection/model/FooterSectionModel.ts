export interface FooterSectionItem {
  title: string
  href: AppRoutes
}

export interface FooterSectionModel {
  title: string
  children: FooterSectionItem[]
}
