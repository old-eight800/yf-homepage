import galleryCorrugated from './assets/gallery-corrugated.jpg'
import galleryRetail from './assets/gallery-retail.jpg'
import galleryGift from './assets/gallery-gift.jpg'
import galleryProtective from './assets/gallery-protective.jpg'
import galleryEco from './assets/gallery-eco.jpg'
import galleryWarehouse from './assets/gallery-warehouse.jpg'

export const navHrefs = {
  gallery: '#gallery',
  about: '#about',
  capabilities: '#capabilities',
  contact: '#contact',
} as const

export const galleryImages = [
  { id: 'corrugated', image: galleryCorrugated },
  { id: 'retail', image: galleryRetail },
  { id: 'gift', image: galleryGift },
  { id: 'protective', image: galleryProtective },
  { id: 'eco', image: galleryEco },
  { id: 'warehouse', image: galleryWarehouse },
] as const
