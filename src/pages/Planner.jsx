import { useState } from 'react'
import CaptionInspiration from '../components/CaptionInspiration'
import PostForm from '../components/PostForm'
import PostList from '../components/PostList'
import {
  contentTypes,
  platformLabels,
  platforms,
  statusLabels,
  statuses,
} from '../data/platformOptions'

const emptyForm = {
  title: '',
  platform: platforms[0],
  contentType: contentTypes[0],
  publishDate: '',
  publishTime: '',
  caption: '',
  status: statuses[0],
}

function Planner({ posts, onCreatePost, onUpdatePost, onDeletePost }) {
  const [editingPost, setEditingPost] = useState(null)
  const [formData, setFormData] = useState(emptyForm)
  const [platformFilter, setPlatformFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All')

  const filteredPosts = posts.filter((post) => {
    const platformMatches = platformFilter === 'All' || post.platform === platformFilter
    const statusMatches = statusFilter === 'All' || post.status === statusFilter
    return platformMatches && statusMatches
  })

  function handleFormChange(name, value) {
    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }))
  }

  function handleSubmit() {
    if (editingPost) {
      onUpdatePost(editingPost.id, formData)
      setEditingPost(null)
    } else {
      onCreatePost(formData)
    }

    setFormData(emptyForm)
  }

  function handleEdit(post) {
    setEditingPost(post)
    setFormData({
      title: post.title,
      platform: post.platform,
      contentType: post.contentType,
      publishDate: post.publishDate,
      publishTime: post.publishTime,
      caption: post.caption,
      status: post.status,
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleDelete(postId) {
    onDeletePost(postId)

    if (editingPost && editingPost.id === postId) {
      setEditingPost(null)
      setFormData(emptyForm)
    }
  }

  function handleUseCaption(caption) {
    setFormData((currentData) => ({
      ...currentData,
      caption,
    }))
  }

  function handleCancelEdit() {
    setEditingPost(null)
    setFormData(emptyForm)
  }

  return (
    <main className="page planner-page">
      <section className="page-heading">
        <div>
          <p className="eyebrow">Planifikuesi</p>
          <h1>Ndërto kalendarin tënd të përmbajtjes.</h1>
        </div>
        <p>
          Shto postime, përditëso statusin, filtro listën dhe ruaj gjithçka në
          shfletuesin tënd.
        </p>
      </section>

      <section className="planner-layout">
        <div className="planner-sidebar">
          <PostForm
            formData={formData}
            onChange={handleFormChange}
            onSubmit={handleSubmit}
            editingPost={editingPost}
            onCancelEdit={handleCancelEdit}
          />
          <CaptionInspiration onUseCaption={handleUseCaption} />
        </div>

        <div className="planner-content">
          <div className="list-toolbar">
            <div>
              <p className="eyebrow">Lista e përmbajtjes</p>
              <h2>Postimet e planifikuara</h2>
            </div>

            <div className="filters">
              <label>
                Platforma
                <select
                  value={platformFilter}
                  onChange={(event) => setPlatformFilter(event.target.value)}
                >
                  <option value="All">Të gjitha platformat</option>
                  {platforms.map((platform) => (
                    <option key={platform} value={platform}>
                      {platformLabels[platform]}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Statusi
                <select
                  value={statusFilter}
                  onChange={(event) => setStatusFilter(event.target.value)}
                >
                  <option value="All">Të gjitha statuset</option>
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {statusLabels[status]}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <PostList posts={filteredPosts} onEdit={handleEdit} onDelete={handleDelete} />
        </div>
      </section>
    </main>
  )
}

export default Planner
