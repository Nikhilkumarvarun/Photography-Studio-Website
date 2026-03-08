import { useState, useEffect, useMemo } from 'react'
import { fetchFeed } from '../api/feed'
import { feedItems, MEDIA_TYPES, curatedWork } from '../data/feed'

/**
 * Feed from API with fallback to local data. Optional filter by medium.
 * Returns { items, curated, mediaTypes, loading, fromApi }.
 */
export function useFeed(filter = 'all') {
  const [apiItems, setApiItems] = useState(null)
  const [loading, setLoading] = useState(true)
  const [fromApi, setFromApi] = useState(false)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    fetchFeed(filter).then(({ data, fromApi: api }) => {
      if (cancelled) return
      setApiItems(data)
      setFromApi(api)
      setLoading(false)
    })
    return () => { cancelled = true }
  }, [filter])

  const items = useMemo(() => {
    if (apiItems && apiItems.length > 0) return apiItems
    if (filter === 'all') return feedItems
    return feedItems.filter((item) => item.medium === filter)
  }, [apiItems, filter])

  const curated = useMemo(() => {
    if (apiItems && apiItems.length > 0) return apiItems.slice(0, 6)
    return curatedWork
  }, [apiItems])

  return {
    items,
    curated,
    mediaTypes: MEDIA_TYPES,
    loading,
    fromApi,
  }
}
