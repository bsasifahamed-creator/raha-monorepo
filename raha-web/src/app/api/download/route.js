import { NextResponse } from 'next/server'

/**
 * A proxy route to handle image downloads and bypass CORS issues.
 */
export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const imageUrl = searchParams.get('url')

  if (!imageUrl) {
    return new NextResponse('URL is required', { status: 400 })
  }

  try {
    const response = await fetch(imageUrl)

    if (!response.ok) {
      throw new Error(`Failed to fetch image: ${response.statusText}`)
    }

    const blob = await response.blob()
    const contentType =
      response.headers.get('content-type') || 'application/octet-stream'

    // We set Content-Disposition to attachment to force the browser to download the file
    return new NextResponse(blob, {
      headers: {
        'Content-Type': contentType,
        'Content-Disposition': 'attachment; filename="digital-card.png"'
      }
    })
  } catch (error) {
    console.error('Download proxy error:', error)
    return new NextResponse('Error fetching image', { status: 500 })
  }
}
