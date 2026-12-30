import { useId, useState } from 'react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'

interface GameLink {
  title: string
  initials: string
  line: string
  tag: string
  url: string
}

const gameLinks: GameLink[] = [
  {
    title: 'Headwaters',
    initials: 'HW',
    line: 'Cozy water routing. Dig channels, build dams, keep the burrows dry.',
    tag: 'Cozy · Water physics',
    url: 'https://mattmac02.github.io/headwaters/',
  },
  {
    title: 'Thaw Point',
    initials: 'TP',
    line: 'First-person incremental. Melt the ice and uncover what sleeps below.',
    tag: 'First-person · Incremental',
    url: 'https://mattmac02.github.io/melt-antarctica/',
  },
  {
    title: 'Rainworks',
    initials: 'RW',
    line: 'Calm rainwater factory on a terraced Pacific Northwest hillside.',
    tag: 'Factory · Calm',
    url: 'https://mattmac02.github.io/rainworks/',
  },
  {
    title: 'Dead Frequency',
    initials: 'DF',
    line: 'Zombie survival. Loot by day, build at dusk, hold the line at night.',
    tag: 'Survival · Base defense',
    url: 'https://mattmac02.github.io/dead-frequency/',
  },
]

export default function GamesFolder() {
  const [open, setOpen] = useState(false)
  const panelId = useId()

  return (
    <div className={`games-folder ${open ? 'is-open' : ''}`}>
      <button
        type="button"
        className="games-folder-toggle"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="folder-scene" aria-hidden="true">
          <span className="folder-back" />
          {gameLinks.map((game, i) => (
            <span key={game.title} className={`folder-sheet folder-sheet-${i + 1}`}>
              <span>{game.initials}</span>
            </span>
          ))}
          <span className="folder-front">
            <span className="folder-front-label">GAMES</span>
            <span className="folder-front-count">04 playable</span>
          </span>
        </span>
        <span className="games-folder-copy">
          <span className="mono-label" style={{ color: 'var(--accent)' }}>
            {open ? 'Folder open' : 'Folder closed'}
          </span>
          <span className="games-folder-title">
            {open ? 'Pick one and ' : 'Open the '}
            <span className="serif-em" style={{ color: 'var(--accent)' }}>
              {open ? 'play.' : 'games folder.'}
            </span>
          </span>
          <span className="games-folder-sub">
            Four browser games, tucked in one place. No installs, just links.
          </span>
        </span>
        <span className="games-folder-chevron" aria-hidden="true">
          <ChevronDown size={20} />
        </span>
      </button>

      <div id={panelId} className="games-folder-panel" aria-hidden={!open}>
        <div className="games-folder-panel-inner">
          <ul className="games-link-list">
            {gameLinks.map((game, i) => (
              <li
                key={game.title}
                className="games-link-item"
                style={{ '--drop-delay': `${i * 65}ms`, '--close-delay': `${(gameLinks.length - 1 - i) * 35}ms` } as React.CSSProperties}
              >
                <a
                  href={game.url}
                  target="_blank"
                  rel="noreferrer"
                  tabIndex={open ? 0 : -1}
                  className="games-link-row"
                  aria-label={`Play ${game.title} (opens in a new tab)`}
                >
                  <span className="mono-label games-link-index" style={{ color: 'var(--accent)' }}>
                    G{String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="games-link-main">
                    <span className="games-link-title">{game.title}</span>
                    <span className="games-link-line">{game.line}</span>
                  </span>
                  <span className="chip games-link-tag">{game.tag}</span>
                  <span className="games-play">
                    Play <ArrowUpRight size={15} aria-hidden="true" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
