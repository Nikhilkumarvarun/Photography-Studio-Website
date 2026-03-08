// Media taxonomy: cinematography | fine-art | album-design
// In production, this comes from the backend API with tags and team credits.

const placeholderImage = 'https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=80'
const placeholderAlbum = 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80'
const placeholderFilm = 'https://images.unsplash.com/photo-1536240478700-b869070f9279?w=800&q=80'

export const MEDIA_TYPES = [
  { id: 'all', label: 'All' },
  { id: 'cinematography', label: 'Cinematography & Films' },
  { id: 'fine-art', label: 'Fine Art Photography' },
  { id: 'album-design', label: 'Album Architecture & Design' },
]

export const feedItems = [
  {
    id: '1',
    medium: 'cinematography',
    thumbnail: placeholderFilm,
    fullSize: placeholderFilm,
    type: 'image',
    caption: 'Wedding Film — Rajasthan',
    credits: [{ role: 'Director of Photography', name: 'Alex Chen' }, { role: 'Editor', name: 'Maya Roy' }],
    tags: ['wedding', 'cinematography', 'rajasthan'],
  },
  {
    id: '2',
    medium: 'fine-art',
    thumbnail: placeholderImage,
    fullSize: placeholderImage,
    type: 'image',
    caption: 'Portrait — Fine Art',
    credits: [{ role: 'Lead Photographer', name: 'Priya Sharma' }],
    tags: ['portrait', 'fine-art'],
  },
  {
    id: '3',
    medium: 'album-design',
    thumbnail: placeholderAlbum,
    fullSize: placeholderAlbum,
    type: 'image',
    caption: 'Album Spread — 50 pages',
    credits: [{ role: 'Album Designer', name: 'Rahul Kapoor' }],
    tags: ['album', 'design', 'luxury'],
  },
  {
    id: '4',
    medium: 'cinematography',
    thumbnail: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&q=80',
    fullSize: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=1200&q=80',
    type: 'image',
    caption: 'Reception — Delhi',
    credits: [{ role: 'Second Shooter', name: 'Vikram Singh' }, { role: 'Editor', name: 'Maya Roy' }],
    tags: ['wedding', 'reception', 'delhi'],
  },
  {
    id: '5',
    medium: 'fine-art',
    thumbnail: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800&q=80',
    fullSize: 'https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=1200&q=80',
    type: 'image',
    caption: 'Bridal Portrait',
    credits: [{ role: 'Lead Photographer', name: 'Priya Sharma' }],
    tags: ['bridal', 'portrait', 'fine-art'],
  },
  {
    id: '6',
    medium: 'album-design',
    thumbnail: 'https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?w=800&q=80',
    fullSize: 'https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?w=1200&q=80',
    type: 'image',
    caption: 'Storybook Album — 80 pages',
    credits: [{ role: 'Album Designer', name: 'Rahul Kapoor' }, { role: 'Lead Photographer', name: 'Priya Sharma' }],
    tags: ['album', 'design', 'storybook'],
  },
  {
    id: '7',
    medium: 'cinematography',
    thumbnail: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=800&q=80',
    fullSize: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=1200&q=80',
    type: 'image',
    caption: 'Teaser — Goa Destination',
    credits: [{ role: 'Director of Photography', name: 'Alex Chen' }],
    tags: ['cinematography', 'goa', 'teaser'],
  },
  {
    id: '8',
    medium: 'fine-art',
    thumbnail: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=800&q=80',
    fullSize: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=1200&q=80',
    type: 'image',
    caption: 'Ceremony — Golden Hour',
    credits: [{ role: 'Lead Photographer', name: 'Priya Sharma' }, { role: 'Second Shooter', name: 'Vikram Singh' }],
    tags: ['ceremony', 'fine-art', 'golden-hour'],
  },
]

export const curatedWork = feedItems.slice(0, 6)
