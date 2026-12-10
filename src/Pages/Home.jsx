
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { fetchArticles, deleteArticle } from '../Redux/articleSlice'

function Home() {
  const dispatch = useDispatch()
  const { articles, loading, error } = useSelector(
    state => state.articles
  )
  const [search, setSearch] = useState('')
  useEffect(() => {
    dispatch(fetchArticles())
  }, [dispatch])
  const handleDelete = (id) => {
    dispatch(deleteArticle(id))
  }
  const filteredArticles = articles.filter(article =>
    article.title?.toLowerCase().includes(search.toLowerCase())
  )
  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>News Article Dashboard</h2>
        <Link to="/add" className="btn btn-primary">  + Add Article </Link>
      </div>
      <input type="text" className="form-control mb-4" placeholder="Search article by title..."  value={search}  onChange={e => setSearch(e.target.value)} />
      {loading && (
        <h4 className="text-center text-primary">Loading...</h4>
      )}
      {error && (
        <h4 className="text-center text-danger">{error}</h4>
      )}
      {!loading && !error && (
        <div className="row">
          {filteredArticles.map(article => {
            const [season, episode] = (
              article.number || `${article.season || ''} - ${article.episode || ''}` ).split(' - ')
            return (
              <div className="col-md-4 mb-4" key={article.id}>
                <div className="card h-100 shadow">
                  <div className="card-body">
                    <h5 className="card-title">
                      {article.title}
                    </h5>
                    <p className="card-text"> {article.desc || article.description} </p>
                    <p>  <strong>Season:</strong> {season || article.season} </p>
                    <p><strong>Episode:</strong> {episode || article.episode}   </p>
                    <Link  to={`/edit/${article.id}`} className="btn btn-warning me-2"  >  Edit </Link>
                    <button className="btn btn-danger" onClick={() => handleDelete(article.id)}>  Delete</button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}
      {!loading && !error && filteredArticles.length === 0 && (
        <h5 className="text-center text-muted"> No articles found </h5>
      )}
    </div>
  )
}
export default Home
