import { configureStore } from '@reduxjs/toolkit'
import articleReducer from './articleSlice'
export const store = configureStore({
  reducer: {
    articles: articleReducer
  }
})
store.subscribe(() => {
  const articles = store.getState().articles.articles
    const localArticles = articles.filter(
    article => article.isLocal
  )
  localStorage.setItem('articles', JSON.stringify(localArticles))
})
