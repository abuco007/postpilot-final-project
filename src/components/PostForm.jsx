import {
  contentTypeLabels,
  contentTypes,
  platformLabels,
  platforms,
  statusLabels,
  statuses,
} from '../data/platformOptions'

function PostForm({ formData, onChange, onSubmit, editingPost, onCancelEdit }) {
  function handleChange(event) {
    const { name, value } = event.target
    onChange(name, value)
  }

  function handleSubmit(event) {
    event.preventDefault()
    onSubmit()
  }

  return (
    <form
      id="post-form"
      className={`post-form ${editingPost ? 'is-editing' : ''}`}
      onSubmit={handleSubmit}
    >
      <div className="form-heading">
        <div>
          <p className="eyebrow">{editingPost ? 'Përditëso përmbajtjen' : 'Krijo përmbajtje'}</p>
          <h2>{editingPost ? 'Edito postimin e planifikuar' : 'Planifiko një postim të ri'}</h2>
        </div>
        {editingPost && (
          <button type="button" className="secondary-button" onClick={onCancelEdit}>
            Anulo
          </button>
        )}
      </div>

      <label>
        Titulli
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Shembull: Nisja e fushatës verore"
          required
        />
      </label>

      <div className="form-grid">
        <label>
          Platforma
          <select name="platform" value={formData.platform} onChange={handleChange}>
            {platforms.map((platform) => (
              <option key={platform} value={platform}>
                {platformLabels[platform]}
              </option>
            ))}
          </select>
        </label>

        <label>
          Lloji i përmbajtjes
          <select name="contentType" value={formData.contentType} onChange={handleChange}>
            {contentTypes.map((type) => (
              <option key={type} value={type}>
                {contentTypeLabels[type]}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="form-grid">
        <label>
          Data e publikimit
          <input
            type="date"
            name="publishDate"
            value={formData.publishDate}
            onChange={handleChange}
            required
          />
        </label>

        <label>
          Ora e publikimit
          <input
            type="time"
            name="publishTime"
            value={formData.publishTime}
            onChange={handleChange}
            required
          />
        </label>
      </div>

      <label>
        Statusi
        <select name="status" value={formData.status} onChange={handleChange}>
          {statuses.map((status) => (
            <option key={status} value={status}>
              {statusLabels[status]}
            </option>
          ))}
        </select>
      </label>

      <label>
        Përshkrimi
        <textarea
          name="caption"
          value={formData.caption}
          onChange={handleChange}
          placeholder="Shkruaj përshkrimin për këtë postim..."
          rows="5"
          required
        />
      </label>

      <button type="submit" className="primary-button form-submit">
        {editingPost ? 'Ruaj ndryshimet' : 'Krijo postim'}
      </button>
    </form>
  )
}

export default PostForm
