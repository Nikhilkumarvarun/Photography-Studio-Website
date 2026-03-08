import { useState, useEffect } from 'react'
import { fetchTeam } from '../api/team'
import { teamMembers } from '../data/team'

export function useTeam() {
  const [apiMembers, setApiMembers] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    fetchTeam().then(({ data, fromApi }) => {
      if (cancelled) return
      setApiMembers(fromApi && data?.length > 0 ? data : null)
      setLoading(false)
    })
    return () => { cancelled = true }
  }, [])

  const members = apiMembers ?? teamMembers
  return { members, loading, fromApi: !!apiMembers }
}
