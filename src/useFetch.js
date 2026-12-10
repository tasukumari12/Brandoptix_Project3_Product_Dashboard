import { useEffect, useState } from 'react'
export default function useFetch(url) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [tick, setTick] = useState(0)
  useEffect(() => {
    let active = true
    setLoading(true); setError(null)
    fetch(url)
      .then(r => { if (!r.ok) throw new Error('Request failed (' + r.status + ')'); return r.json() })
      .then(d => active && setData(d))
      .catch(e => active && setError(e.message))
      .finally(() => active && setLoading(false))
    return () => { active = false }
  }, [url, tick])
  return { data, loading, error, retry: () => setTick(t => t + 1) }
}
