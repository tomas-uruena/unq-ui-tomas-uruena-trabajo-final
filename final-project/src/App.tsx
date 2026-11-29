import { BrowserRouter, Navigate, Route, Routes, useNavigate } from 'react-router-dom'
import GameOverPage from './pages/GameOverPage'
import GamePage from './pages/GamePage'
import RankingPage from './pages/RankingPage'
import StartPage from './pages/StartPage'
import Header from './components/layout/Header'
import useGame from './hooks/useGame'
import { sanitizeWordInput } from './utils/gameRules'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Header />
        <GameRoutes />
      </div>
    </BrowserRouter>
  )
}

function GameRoutes() {
  const navigate = useNavigate()
  const { game, submitWord, resetGame, clearError } = useGame()

  const startNewGame = () => {
    resetGame()
    navigate('/')
  }

  const startGame = async (word: string) => {
    const startingWord = sanitizeWordInput(word)
    if (!startingWord) {
      return
    }

    resetGame()
    const accepted = await submitWord(startingWord)
    if (accepted) {
      navigate('/game')
    }
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          <StartPage
            error={game.error}
            isValidating={game.isValidating}
            onStart={startGame}
            onClearError={clearError}
          />
        }
      />
      <Route
        path="/game"
        element={
          game.status === 'playing' ? (
            <GamePage
              game={game}
              onSubmitWord={submitWord}
              onClearError={clearError}
            />
          ) : game.status === 'finished' ? (
            <Navigate to="/game-over" replace />
          ) : (
            <Navigate to="/" replace />
          )
        }
      />
      <Route
        path="/game-over"
        element={
          game.status === 'finished' ? (
            <GameOverPage game={game} onPlayAgain={resetGame} />
          ) : (
            <Navigate to="/" replace />
          )
        }
      />
      <Route
        path="/ranking"
        element={
          <RankingPage
            bestScore={game.bestScore}
            lastGameId={game.lastGameId}
            onNewGame={startNewGame}
          />
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
