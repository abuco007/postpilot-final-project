import { contentTypeLabels, platformLabels, statusLabels } from '../data/platformOptions'

function PostCard({ post, onEdit, onDelete }) {
  const statusClass = post.status.toLowerCase().replaceAll(' ', '-')

  return (
    <article className="post-card">
      <div className="post-card-header">
        <div>
          <p className="eyebrow">Postim i planifikuar</p>
          <h3>{post.title}</h3>
        </div>
        <span className={`status-pill ${statusClass}`}>{statusLabels[post.status]}</span>
      </div>

      <div className="post-meta">
        <span>{platformLabels[post.platform]}</span>
        <span>{contentTypeLabels[post.contentType]}</span>
        <span>
          {post.publishDate} në ora {post.publishTime}
        </span>
      </div>

      <p className="post-caption">{post.caption}</p>

      <div className="post-actions">
        <button type="button" className="secondary-button" onClick={() => onEdit(post)}>
          Edito
        </button>
        <button type="button" className="danger-button" onClick={() => onDelete(post.id)}>
          Fshi
        </button>
      </div>
    </article>
  )
}

export default PostCard
