// lib/youtube.ts
// Fetches the latest videos from the HSDC YouTube channel via RSS feed (no API key needed)

const CHANNEL_ID = 'UCzth2q6Nv32xyTyxA4ELwsQ'
const FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHANNEL_ID}`

export interface YouTubeVideo {
  id: string
  title: string
  published: string
}

export async function getLatestVideos(count: number = 5): Promise<YouTubeVideo[]> {
  try {
    const res = await fetch(FEED_URL, { next: { revalidate: 3600 } }) // cache for 1 hour
    if (!res.ok) return []

    const xml = await res.text()
    const videos: YouTubeVideo[] = []

    // Parse XML entries using regex (lightweight, no XML parser dependency needed)
    const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g)
    if (!entries) return []

    for (const entry of entries.slice(0, count)) {
      const idMatch = entry.match(/<yt:videoId>(.*?)<\/yt:videoId>/)
      const titleMatch = entry.match(/<title>(.*?)<\/title>/)
      const pubMatch = entry.match(/<published>(.*?)<\/published>/)

      if (idMatch && titleMatch) {
        // Clean up the title: remove "HOREB SEVENTH DAY CHURCH" prefix for display
        let title = titleMatch[1]
        title = title.replace(/^HOREB SEVENTH[ -]DAY CHURCH\s*/i, '')
        // Capitalize first letter
        title = title.charAt(0).toUpperCase() + title.slice(1)

        videos.push({
          id: idMatch[1],
          title: title || 'HSDC Worship Service',
          published: pubMatch ? pubMatch[1].slice(0, 10) : '',
        })
      }
    }

    return videos
  } catch {
    return []
  }
}
