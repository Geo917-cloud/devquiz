import {
  HomeIcon,
  ResultsIcon,
  TrophyIcon,
  SettingsIcon,
  InfoIcon,
  CloseIcon,
} from './icons'

const NAV_ITEMS = [
  { id: 'home', label: 'Home', Icon: HomeIcon },
  { id: 'results', label: 'My Results', Icon: ResultsIcon },
  { id: 'leaderboard', label: 'Leaderboard', Icon: TrophyIcon },
  { id: 'settings', label: 'Settings', Icon: SettingsIcon },
  { id: 'about', label: 'About', Icon: InfoIcon },
]

export default function Sidebar({ activeTab, onNavigate, onGoHome, isOpen, onClose }) {
  const handleItem = (id) => {
    onNavigate(id)
    if (onClose) onClose()
  }

  return (
    <>
      <div
        className={`sidebar-overlay ${isOpen ? 'open' : ''}`}
        onClick={onClose}
      />
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-top">
          <button
            className="sidebar-logo"
            onClick={() => {
              onGoHome()
              if (onClose) onClose()
            }}
          >
            <span className="logo-text">DevQuiz</span>
          </button>

          <button
            className="sidebar-close-btn"
            onClick={onClose}
            aria-label="Close menu"
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <nav className="sidebar-nav">
          {NAV_ITEMS.map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => handleItem(id)}
              className={`nav-item ${activeTab === id ? 'active' : ''}`}
            >
              <span className="nav-icon">
                <Icon size={18} />
              </span>
              <span>{label}</span>
            </button>
          ))}
        </nav>
      </aside>
    </>
  )
}