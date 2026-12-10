import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate, Link } from 'react-router-dom'
import { addArticle } from '../Redux/articleSlice'
function AddArticle() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [article, setArticle] = useState({
    title: '',
    desc: '',
    season: '',
    episode: ''
  })
  const handleAdd = (e) => {
    e.preventDefault()
    const newArticle = {
      ...article,
      id: Date.now(),
      number: `${article.season} - ${article.episode}`,
      isLocal: true
    }
    dispatch(addArticle(newArticle))
    alert('Article added successfully')
    navigate('/')
  }
  return (
    <div className="container mt-5">
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: '600px' }}>
        <h3 className="text-center mb-4">Add New Article</h3>
        <form onSubmit={handleAdd}>
          <input  className="form-control mb-3" placeholder="Article Title"  required  value={article.title} onChange={e => setArticle({...article, title: e.target.value})} />
          <textarea  className="form-control mb-3" placeholder="Description" required value={article.desc}  onChange={e => setArticle({...article, desc: e.target.value})} />
          <input type="number" className="form-control mb-3" placeholder="Season Number"  required  min="1" value={article.season}onChange={e => setArticle({...article, season: e.target.value})} />
          <input type="number" className="form-control mb-3" placeholder="Episode Number" required min="1" value={article.episode} onChange={e => setArticle({...article, episode: e.target.value})}  />
          <button className="btn btn-success w-100">  Add Article</button>
          <Link to="/" className="btn btn-secondary w-100 mt-2">Cancel </Link>
        </form>
      </div>
    </div>
  )
}

export default AddArticle
