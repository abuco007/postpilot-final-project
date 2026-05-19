import { useEffect, useState } from 'react'
import { fetchRandomCaption } from '../services/captionApi'

function CaptionInspiration({ onUseCaption }) {
  const [captionIdea, setCaptionIdea] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  async function loadCaptionIdea() {
    try {
      setIsLoading(true)
      setError('')
      setCaptionIdea('')
      const idea = await fetchRandomCaption()
      setCaptionIdea(idea)
    } catch (err) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    let isActive = true

    async function loadInitialCaption() {
      try {
        const idea = await fetchRandomCaption()

        if (isActive) {
          setCaptionIdea(idea)
        }
      } catch (err) {
        if (isActive) {
          setError(err.message)
        }
      } finally {
        if (isActive) {
          setIsLoading(false)
        }
      }
    }

    loadInitialCaption()

    return () => {
      isActive = false
    }
  }, [])

  return (
    <aside className="caption-box">
      <div>
        <p className="eyebrow">Frymëzim për përshkrim</p>
        <h2>Të duhet një ide?</h2>
        <p className="caption-intro">
          Përdor një citim të shpejtë si pikënisje për përshkrimin tënd.
        </p>
      </div>

      {isLoading && <p className="helper-text">Duke ngarkuar një ide të re...</p>}
      {error && <p className="error-text">{error}</p>}
      {!isLoading && !error && captionIdea && <p className="quote-text">{captionIdea}</p>}

      <div className="caption-actions">
        <button
          type="button"
          className="secondary-button"
          onClick={loadCaptionIdea}
          disabled={isLoading}
        >
          Ide e re
        </button>
        <button
          type="button"
          className="primary-button"
          onClick={() => onUseCaption(captionIdea)}
          disabled={!captionIdea || isLoading}
        >
          Përdor përshkrimin
        </button>
      </div>
    </aside>
  )
}

export default CaptionInspiration
