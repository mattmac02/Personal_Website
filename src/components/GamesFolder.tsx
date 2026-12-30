import { useId, useState } from 'react'
import { ArrowUpRight, ChevronDown } from 'lucide-react'

interface GameLink {
  title: string
  line: string
  tag: string
  url: string
  image: string
  alt: string
}

const gameLinks: GameLink[] = [
  {
    title: 'Headwaters',
    line: 'Cozy water routing. Dig channels, build dams, keep the burrows dry.',
    tag: 'Cozy · Water physics',
    url: 'https://mattmac02.github.io/headwaters/',
    image: '/assets/game-headwaters.svg',
    alt: 'Headwaters meadow with a stream winding through pine trees',
  },
  {
    title: 'Thaw Point',
    line: 'First-person incremental. Melt the ice and uncover what sleeps below.',
    tag: 'First-person · Incremental',
    url: 'https://mattmac02.github.io/melt-antarctica/',
    image: '/assets/game-thaw-point.svg',
    alt: 'Thaw Point research station on Antarctic ice',
  },
  {
    title: 'Rainworks',
    line: 'Calm rainwater factory on a terraced Pacific Northwest hillside.',
    tag: 'Factory · Calm',
    url: 'https://mattmac02.github.io/rainworks/',
    image: '/assets/game-rainworks.svg',
    alt: 'Rainworks terraced rainwater factory from above',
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
          <span className="folder-shadow" />
          <span className="folder-back">
            <span className="folder-tab" />
          </span>
          {gameLinks.map((game, i) => (
            <span key={game.title} className={`folder-cover folder-cover-${i + 1}`}>
              <img src={game.image} alt="" loading="lazy" />
              <span className="folder-cover-name">{game.title}</span>
            </span>
          ))}
          <span className="folder-front">
            <span className="folder-stitch" />
            <span className="folder-plate">
              <span className="folder-plate-title">Games</span>
              <span className="folder-plate-sub">03 playable · Browser</span>
            </span>
          </span>
        </span>
        <span className="games-folder-copy">
          <span className="mono-label" style={{ color: 'var(--accent)' }}>
            {open ? 'Folder open' : 'Also in the folder'}
          </span>
          <span className="games-folder-title">
            {open ? 'Pick one and ' : 'Three games, '}
            <span className="serif-em" style={{ color: 'var(--accent)' }}>
              {open ? 'play.' : 'tucked away.'}
            </span>
          </span>
          <span className="games-folder-sub">
            Browser games I have been building on the side. Open the folder and every
            cover drops out with a playable link.
          </span>
          <span className="games-folder-hint mono-label">
            {open ? 'Click to close' : 'Click to open'}
          </span>
        </span>
        <span className="games-folder-chevron" aria-hidden="true">
          <ChevronDown size={20} />
        </span>
      </button>

      <div id={panelId} className="games-folder-panel" aria-hidden={!open}>
        <div className="games-folder-panel-inner">
          <ul className="games-grid">
            {gameLinks.map((game, i) => (
              <li
                key={game.title}
                className="games-card-item"
                style={
                  {
                    '--drop-delay': `${i * 70}ms`,
                    '--close-delay': `${(gameLinks.length - 1 - i) * 30}ms`,
                    '--drop-tilt': `${i % 2 === 0 ? -1.1 : 1.1}deg`,
                  } as React.CSSProperties
                }
              >
                <a
                  href={game.url}
                  target="_blank"
                  rel="noreferrer"
                  tabIndex={open ? 0 : -1}
                  className="games-card"
                  aria-label={`Play ${game.title} (opens in a new tab)`}
                >
                  <span className="games-card-media">
                    <img src={game.image} alt={game.alt} loading="lazy" />
                    <span className="games-card-shade" aria-hidden="true" />
                    <span className="games-card-index mono-label">
                      G{String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="chip games-card-tag">{game.tag}</span>
                  </span>
                  <span className="games-card-body">
                    <span className="games-card-title">{game.title}</span>
                    <span className="games-card-line">{game.line}</span>
                    <span className="games-card-foot">
                      <span className="games-card-host mono-label">
                        mattmac02.github.io
                      </span>
                      <span className="games-play">
                        Play <ArrowUpRight size={15} aria-hidden="true" />
                      </span>
                    </span>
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
