import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import type { Post } from '../types/post'

const formatDate = (iso: string) => {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  const yyyy = d.getFullYear()
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${yyyy}/${mm}/${dd}`
}

export const PostDetailPage = () => {
  const { id } = useParams<{ id: string }>()
  const [post, setPost] = useState<Post | null>(null)
  const [isLoading, setIsLoading] = useState<boolean>(true)

  useEffect(() => {
    const fetcher = async () => {
      const res = await fetch(
        `https://1hmfpsvto6.execute-api.ap-northeast-1.amazonaws.com/dev/posts/${id}`
      )
      const data: { post: Post } = await res.json()
      setPost(data.post)
      setIsLoading(false)
    }

    fetcher()
  }, [id])

  if (isLoading) {
    return <div className="text-center text-gray-500 py-20">読み込み中...</div>
  }

  if (!post) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-700 mb-4">記事が見つかりませんでした。</p>
        <Link to="/" className="text-blue-600 hover:underline">
          ← 記事一覧へ戻る
        </Link>
      </div>
    )
  }

  return (
    <article className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <img
        src={post.thumbnailUrl}
        alt={post.title}
        className="w-full h-64 object-cover bg-gray-100"
      />
      <div className="p-6 md:p-8">
        <p className="text-sm text-gray-500 mb-2">
          {formatDate(post.createdAt)}
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          {post.categories.map((c) => (
            <span
              key={c}
              className="text-xs px-2 py-0.5 rounded border border-blue-300 text-blue-700 bg-blue-50"
            >
              {c}
            </span>
          ))}
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
          {post.title}
        </h1>
        <div
          className="text-gray-800 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
        <div className="mt-8">
          <Link to="/" className="text-blue-600 hover:underline">
            ← 記事一覧へ戻る
          </Link>
        </div>
      </div>
    </article>
  )
}
