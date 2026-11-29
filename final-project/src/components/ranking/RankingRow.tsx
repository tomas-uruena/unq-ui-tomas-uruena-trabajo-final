import type { GameRecord } from '../../types/game'
import TrophyIcon from '../ui/TrophyIcon'

interface RankingRowProps {
  record: GameRecord
  position: number
  isLastGame: boolean
}

export default function RankingRow({
  record,
  position,
  isLastGame,
}: RankingRowProps) {
  const rowClassName = [
    'ranking-row',
    position <= 3 ? `ranking-row--podium-${position}` : '',
    isLastGame ? 'ranking-row--last-game' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <tr
      className={rowClassName}
      aria-label={`Puesto ${position}${isLastGame ? ', última partida' : ''}`}
    >
      <td className="ranking-row__position">
        <span className="sr-only">
          Puesto {position}
          {isLastGame ? ', última partida' : ''}
        </span>
        {position <= 3 ? (
          <TrophyIcon className="ranking-row__trophy" />
        ) : (
          <span>{position.toString().padStart(2, '0')}</span>
        )}
      </td>
      <td className="ranking-row__words">
        {record.wordCount.toString().padStart(2, '0')}
      </td>
      <td className="ranking-row__score">
        {record.score.toLocaleString('es-AR')}
      </td>
    </tr>
  )
}
