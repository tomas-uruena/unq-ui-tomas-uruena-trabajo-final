import { useState } from 'react'
import Button from '../components/ui/Button'
import GamePanel from '../components/game/GamePanel'
import GameStat from '../components/game/GameStat'
import RankingRow from '../components/ranking/RankingRow'
import { getGameRecords } from '../utils/scoreStorage'
import type { GameRecord } from '../types/game'
import './RankingPage.css'

interface RankingPageProps {
  bestScore: number
  lastGameId: string | null
  onNewGame: () => void
}

export default function RankingPage({
  bestScore,
  lastGameId,
  onNewGame,
}: RankingPageProps) {
  const [records] = useState<GameRecord[]>(getGameRecords)
  const displayedBestScore = Math.max(bestScore, records[0]?.score ?? 0)

  return (
    <main className="app-main ranking-main">
      <div className="ranking-page">
        <h1 className="ranking-page__title">Tu ranking</h1>

        <GamePanel className="ranking-panel">
          <header className="ranking-panel__header">
            <GameStat
              className="ranking-best-score"
              label="TU MEJOR MARCA"
              value={displayedBestScore.toLocaleString('es-AR')}
              tone="accent"
              aria-label={`Tu mejor marca: ${displayedBestScore} puntos`}
            />
            <span className="ranking-best-score__unit" aria-hidden="true">
              puntos
            </span>
            <Button
              className="button--primary ranking-new-game"
              type="button"
              onClick={onNewGame}
            >
              Nueva partida <span aria-hidden="true">→</span>
            </Button>
          </header>

          <div className="ranking-table-wrapper">
            <table className="ranking-table">
              <thead>
                <tr>
                  <th scope="col">PUESTO</th>
                  <th scope="col">PALABRAS</th>
                  <th scope="col">PUNTOS</th>
                </tr>
              </thead>
              <tbody>
                {records.length > 0 ? (
                  records.map((record, index) => (
                    <RankingRow
                      key={record.id}
                      record={record}
                      position={index + 1}
                      isLastGame={record.id === lastGameId}
                    />
                  ))
                ) : (
                  <tr className="ranking-empty-row">
                    <td colSpan={3}>Todavía no hay partidas registradas.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </GamePanel>
      </div>
    </main>
  )
}
