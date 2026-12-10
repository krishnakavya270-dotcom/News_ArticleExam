
import { Routes, Route } from 'react-router-dom'

import Header from './Components/Header'
import Footer from './Components/Footer'
import Home from './Pages/Home'
import AddArticle from './Pages/AddArticle'
import EditArticle from './Pages/EditArticle'

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddArticle />} />
        <Route path="/edit/:id" element={<EditArticle />} />
      </Routes>

      <Footer />
    </>
  )
}

export default App
