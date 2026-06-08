export const htmlTagRemoverFromString = (str = '') => {
  if (!str) return ''

  // 1. Remove all HTML tags
  let text = str.replace(/<[^>]*>/g, '')

  // 2. Remove non-breaking spaces
  text = text.replace(/&nbsp;/g, '').trim()

  // 3. Decode HTML entities (like &amp;, &lt;, &gt;)
  const textarea = document.createElement('textarea')
  textarea.innerHTML = text
  return textarea.value.trim()
}
