import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import GameOverPage from './pages/GameOverPage'
import GamePage from './pages/GamePage'
import RankingPage from './pages/RankingPage'
import StartPage from './pages/StartPage'
import Header from './components/layout/Header'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<StartPage />} />
        <Route path="/game" element={<GamePage />} />
        <Route path="/game-over" element={<GameOverPage />} />
        <Route path="/ranking" element={<RankingPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
