import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { updateArticle } from '../Redux/articleSlice'

function EditArticle() {
  const { id } = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const selectedArticle = useSelector(state =>
    state.articles.articles.find(
      article => String(article.id) === id
    )
  )
  const [article, setArticle] = useState({
    title: '',
    desc: '',
    season: '',
    episode: ''
  })
  useEffect(() => {
    if (selectedArticle) {
      const [season, episode] = (
        selectedArticle.number || ''  ).split(' - ')
      setArticle({
        title: selectedArticle.title || '',
        desc: selectedArticle.desc || selectedArticle.description || '',
        season: selectedArticle.season || season || '',
        episode: selectedArticle.episode || episode || ''
      })
    }
  }, [selectedArticle])
  const handleUpdate = (e) => {
    e.preventDefault()
    const updatedArticle = {
      ...selectedArticle,
      ...article,
      number: `${article.season} - ${article.episode}`
    }
    dispatch(updateArticle(updatedArticle))
    alert('Article updated successfully')
    navigate('/')
  }
  if (!selectedArticle) {
    return (
      <div className="container mt-5 text-center">
        <h4>Article not found</h4>
        <Link to="/" className="btn btn-primary mt-3">  Go Home</Link>
      </div>
    )
  }
  return (
    <div className="container mt-5">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: '600px' }}>
        <h3 className="text-center mb-4">Edit Article</h3>
        <form onSubmit={handleUpdate}>
          <input className="form-control mb-3"  placeholder="Article Title"  required value={article.title} onChange={e => setArticle({...article, title: e.target.value})} />
          <textarea className="form-control mb-3" placeholder="Description" required value={article.desc} onChange={e => setArticle({...article, desc: e.target.value})}/>
          <input type="number" className="form-control mb-3" placeholder="Season Number" required value={article.season} onChange={e => setArticle({...article, season: e.target.value})} />
          <input type="number" className="form-control mb-3" placeholder="Episode Number" required value={article.episode} onChange={e => setArticle({...article, episode: e.target.value})}/>
          <button className="btn btn-primary w-100"> Update Article </button>
          <Link to="/" className="btn btn-secondary w-100 mt-2">   Cancel </Link>
        </form>
      </div>
    </div>
  )
}

export default EditArticle
