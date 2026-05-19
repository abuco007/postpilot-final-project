export async function fetchRandomCaption() {
  const response = await fetch('https://dummyjson.com/quotes/random')

  if (!response.ok) {
    throw new Error('Nuk mund të ngarkohej një ide për përshkrim. Provo përsëri.')
  }

  const data = await response.json()
  return `"${data.quote}" - ${data.author}`
}
