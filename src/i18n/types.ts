export type Locale = 'zh' | 'en'

export type Messages = {
  meta: {
    title: string
    description: string
  }
  brand: {
    name: string
    shortName: string
    enName: string
  }
  nav: {
    gallery: string
    about: string
    capabilities: string
    contact: string
    mainAria: string
    openMenu: string
    closeMenu: string
  }
  lang: {
    switchTo: string
    zh: string
    en: string
  }
  hero: {
    tagline: string
    description: string
    browseGallery: string
    contactUs: string
  }
  gallery: {
    eyebrow: string
    title: string
    desc: string
    items: Record<
      string,
      {
        title: string
        caption: string
      }
    >
  }
  about: {
    eyebrow: string
    title: string
    p1: string
    p2: string
    panelAria: string
    positioning: string
    positioningValue: string
    service: string
    serviceValue: string
    location: string
    locationValue: string
  }
  capabilities: {
    eyebrow: string
    title: string
    desc: string
    items: Array<{
      title: string
      text: string
    }>
  }
  contact: {
    eyebrow: string
    title: string
    note: string
    phone: string
    email: string
    region: string
    city: string
    phoneValue: string
    emailValue: string
  }
  footer: {
    rights: string
  }
}
