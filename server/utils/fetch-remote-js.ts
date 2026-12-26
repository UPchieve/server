export async function fetchRemoteJs(url: string): Promise<string> {
  // The reply is run as code, so a redirect is refused below, not followed.
  const res = await fetch(url, { redirect: 'manual' })
  if (!res.ok) throw new Error(`Failed to fetch ${url}: status ${res.status}`)
  return res.text()
}
