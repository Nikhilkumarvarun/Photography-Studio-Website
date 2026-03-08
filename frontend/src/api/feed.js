const API_BASE = '/api'

/**
 * Normalize backend MediaDto to frontend feed item shape (id, medium, thumbnail, fullSize, type, caption, credits).
 */
function mapMediaDto(dto) {
  return {
    id: String(dto.id),
    medium: dto.medium,
    thumbnail: dto.thumbnailUrl || dto.thumbnail,
    fullSize: dto.fullSizeUrl || dto.fullSize || dto.thumbnailUrl || dto.thumbnail,
    type: dto.type || 'image',
    caption: dto.caption,
    credits: (dto.credits || []).map((c) => ({ role: c.role, name: c.name })),
    tags: dto.tags || [],
  }
}

/**
 * Fetch feed from backend. Returns { data, fromApi } or { data: null, fromApi: false } on error.
 */
export async function fetchFeed(medium = 'all') {
  try {
    const url = medium && medium !== 'all'
      ? `${API_BASE}/feed?medium=${encodeURIComponent(medium)}`
      : `${API_BASE}/feed`
    const res = await fetch(url)
    if (!res.ok) return { data: null, fromApi: false }
    const json = await res.json()
    const data = Array.isArray(json) ? json.map(mapMediaDto) : []
    return { data, fromApi: true }
  } catch {
    return { data: null, fromApi: false }
  }
}

/**
 * Fetch single media by id.
 */
export async function fetchMediaById(id) {
  try {
    const res = await fetch(`${API_BASE}/feed/${id}`)
    if (!res.ok) return null
    const dto = await res.json()
    return mapMediaDto(dto)
  } catch {
    return null
  }
}
