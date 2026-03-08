import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Layout from './components/Layout'
import Home from './pages/Home'
import Portfolio from './pages/Portfolio'
import PortfolioCategory from './pages/PortfolioCategory'
import Feed from './pages/Feed'
import Studio from './pages/Studio'
import Inquire from './pages/Inquire'
import IndustryPartners from './pages/IndustryPartners'
import JoinRoster from './pages/JoinRoster'
import ClientLogin from './pages/ClientLogin'

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/portfolio/cinematography" element={<PortfolioCategory category="cinematography" />} />
            <Route path="/portfolio/fine-art" element={<PortfolioCategory category="fine-art" />} />
            <Route path="/portfolio/album-design" element={<PortfolioCategory category="album-design" />} />
            <Route path="/feed" element={<Feed />} />
            <Route path="/studio" element={<Studio />} />
            <Route path="/inquire" element={<Inquire />} />
            <Route path="/industry-partners" element={<IndustryPartners />} />
            <Route path="/join-the-roster" element={<JoinRoster />} />
            <Route path="/client-login" element={<ClientLogin />} />
          </Routes>
        </AnimatePresence>
      </Layout>
    </BrowserRouter>
  )
}

export default App
