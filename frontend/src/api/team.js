const API_BASE = '/api'

function mapMember(dto) {
  return {
    id: String(dto.id),
    name: dto.name,
    role: dto.role,
    bio: dto.bio,
    image: dto.imageUrl || dto.image,
  }
}

export async function fetchTeam() {
  try {
    const res = await fetch(`${API_BASE}/team`)
    if (!res.ok) return { data: null, fromApi: false }
    const json = await res.json()
    const data = Array.isArray(json) ? json.map(mapMember) : []
    return { data, fromApi: true }
  } catch {
    return { data: null, fromApi: false }
  }
}
