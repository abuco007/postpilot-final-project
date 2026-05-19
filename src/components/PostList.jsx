import EmptyState from './EmptyState'
import PostCard from './PostCard'

function PostList({ posts, onEdit, onDelete }) {
  if (posts.length === 0) {
    return (
      <EmptyState
        title="Nuk u gjet asnjë postim"
        message="Krijo një postim ose ndrysho filtrat për të parë përmbajtjen e planifikuar këtu."
        actionLabel="Fillo nga formulari"
        actionTo="#post-form"
      />
    )
  }

  return (
    <div className="post-list">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  )
}

export default PostList
