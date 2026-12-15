import { BrowserRouter, Route, Routes } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Commitments from './pages/Commitments'
import ContentPage from './pages/ContentPage'
import Edition from './pages/Edition'
import Editions from './pages/Editions'
import { pages, type PageDef } from './config/pages'
import Home from './pages/Home'
import Members from './pages/Members'
import NewsPage from './pages/NewsPage'
import NotFound from './pages/NotFound'
import Partners from './pages/Partners'
import Privacy from './pages/Privacy'
import Register from './pages/Register'
import Team from './pages/Team'
import TestimonialsPage from './pages/TestimonialsPage'
import WhereWeAre from './pages/WhereWeAre'

const views = { editions: Editions, testimonials: TestimonialsPage, team: Team, members: Members, commitments: Commitments, whereWeAre: WhereWeAre, news: NewsPage, contact: ContentPage }

function PageView({ page }: { page: PageDef }) {
  const View = page.kind ? views[page.kind] : ContentPage
  return <View page={page} />
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="inscription" element={<Register />} />
          <Route path="politique-de-confidentialite" element={<Privacy />} />
          <Route path="partenaires" element={<Partners />} />
          {pages.map((p) => (
            <Route key={p.path} path={p.path.slice(1)} element={<PageView page={p} />} />
          ))}
          <Route path="editions/:slug" element={<Edition />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}