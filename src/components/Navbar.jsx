import React, { useEffect, useRef, useState } from 'react'
import { SEARCH_ITEMS } from '../data/HtmlTopics.jsx'
import '../App.css'

const formatDisplayName = (user) => {
  const raw = user?.name || user?.email || 'Student'
  if (!user?.name && user?.email) return raw
  return raw
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(' ')
}

const getInitials = (user) => {
  const label = formatDisplayName(user)
  const parts = label.split(/\s+/).filter(Boolean)
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase()
  return (label[0] || 'U').toUpperCase()
}

const Navbar = ({
  activeTab,
  showEditorScreen,
  editorBtnRef,
  currentUser,
  onOpenAuth,
  onLogout,
  onNavClick,
  onSelectSearch,
}) => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const searchRef = useRef(null)

  const q = query.trim().toLowerCase()
  const items = Array.isArray(SEARCH_ITEMS) ? SEARCH_ITEMS : []
  const results = q
    ? items.filter((item) => (item?.title || '').toLowerCase().includes(q))
    : []

  useEffect(() => {
    const onDocClick = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
  }, [])

  const pickItem = (item) => {
    onSelectSearch(item)
    setQuery('')
    setDropdownOpen(false)
    setMenuOpen(false)
  }

  const displayName = formatDisplayName(currentUser)
  const initials = getInitials(currentUser)
  const isAdmin = currentUser?.role === 'admin'

  return (
    <>
      <nav className="sticky top-0 z-50 flex items-center justify-between gap-3 text-base md:text-xl px-4 py-4 md:p-5 bg-[#0a0a0a] border-b border-white/15">
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            onNavClick('home')
          }}
          className="flex items-center text-white gap-2 md:gap-4 font-bold text-2xl md:text-4xl px-2 md:px-10 shrink-0"
        >
          🎓 <span className="text-[#9f4ffc]">LearnPro</span>
        </a>

        <div ref={searchRef} className="relative hidden sm:block">
          <input
            value={query}
            onFocus={() => setDropdownOpen(true)}
            onChange={(e) => {
              setQuery(e.target.value)
              setDropdownOpen(true)
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setDropdownOpen(false)
              if (e.key === 'Enter' && results.length > 0) {
                e.preventDefault()
                pickItem(results[0])
              }
            }}
            placeholder="Search topics..."
            className="px-3 py-1.5 rounded-lg bg-black border border-white/20 text-white text-sm placeholder:text-[#aba9a9] focus:outline-none focus:border-[#7404f5]"
          />
          {dropdownOpen && q && results.length > 0 && (
            <div className="absolute right-0 mt-1 w-64 max-h-72 overflow-y-auto bg-[#0a0a0a] border border-white/20 text-white rounded-lg shadow-lg z-50">
              {results.map((item, idx) => (
                <button
                  key={`${item.tab}-${item.topic}-${idx}`}
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => pickItem(item)}
                  className="block w-full text-left px-3 py-2 text-sm text-[#aba9a9] hover:bg-[#7404f5] hover:text-white transition"
                >
                  {item.title}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="hidden md:flex items-center gap-4 nav-links shrink-0">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              onNavClick('home')
            }}
            className={activeTab === 'home' && !showEditorScreen ? 'active' : ''}
          >
            Home
          </a>
          <a
            href="#courses"
            onClick={(e) => {
              e.preventDefault()
              onNavClick('courses')
            }}
            className={
              (activeTab === 'courses' ||
                activeTab === 'tutorial' ||
                activeTab === 'css-tutorial') &&
              !showEditorScreen
                ? 'active'
                : ''
            }
          >
            Courses
          </a>
          <a
            href="#typing"
            onClick={(e) => {
              e.preventDefault()
              onNavClick('typing')
            }}
            className={activeTab === 'typing' && !showEditorScreen ? 'active' : ''}
          >
            Typing
          </a>
          <a
            ref={editorBtnRef}
            href="#editor"
            onClick={(e) => {
              e.preventDefault()
              onNavClick('editor')
            }}
            className={showEditorScreen ? 'active' : ''}
          >
            Editor
          </a>
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault()
              onNavClick('about')
            }}
            className={activeTab === 'about' && !showEditorScreen ? 'active' : ''}
          >
            About Us
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              onNavClick('contact')
            }}
            className={activeTab === 'contact' && !showEditorScreen ? 'active' : ''}
          >
            Contact
          </a>
          {isAdmin && (
            <a
              href="#admin"
              onClick={(e) => {
                e.preventDefault()
                onNavClick('admin')
              }}
              className={activeTab === 'admin' && !showEditorScreen ? 'active' : ''}
            >
              Admin
            </a>
          )}

          {currentUser ? (
            <div className="flex items-center gap-2">
              <div
                title={displayName}
                className="flex items-center gap-2 rounded-full border border-[#9f4ffc]/45 bg-gradient-to-r from-[#7404f5]/25 via-fuchsia-600/15 to-indigo-500/20 pl-1.5 pr-3 py-1 shadow-sm shadow-[#7404f5]/20"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#9f4ffc] to-fuchsia-500 text-[11px] font-bold text-white shrink-0">
                  {initials}
                </span>
                <span className="max-w-[135px] truncate text-xs font-semibold tracking-wide text-purple-100">
                  {displayName}
                </span>
                {isAdmin && (
                  <span className="rounded bg-amber-400/20 px-1.5 py-0.5 text-[10px] font-bold uppercase text-amber-200">
                    Admin
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={onLogout}
                className="rounded-lg border border-white/25 px-3 py-1.5 text-xs font-semibold text-white transition hover:border-rose-400/50 hover:bg-rose-500/15 hover:text-rose-200"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="rounded-lg bg-[#7404f5] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#9f4ffc]"
            >
              Login / Register
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden text-white px-3 py-1 border border-white/30 rounded hover:border-[#7404f5]"
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </nav>

      {menuOpen && (
        <div className="md:hidden flex flex-col gap-3 px-6 py-4 bg-[#0a0a0a] border-b border-white/15 text-white nav-links">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search topics..."
            className="px-3 py-2 rounded-lg bg-black border border-white/20 text-white text-sm placeholder:text-[#aba9a9]"
          />
          {results.slice(0, 6).map((item, idx) => (
            <button
              key={`${item.tab}-${item.topic}-m-${idx}`}
              type="button"
              onClick={() => pickItem(item)}
              className="text-left px-3 py-1.5 rounded bg-white/5 hover:bg-[#7404f5] text-sm"
            >
              {item.title}
            </button>
          ))}
          <a
            href="#home"
            className={activeTab === 'home' ? 'active' : ''}
            onClick={(e) => {
              e.preventDefault()
              onNavClick('home')
              setMenuOpen(false)
            }}
          >
            Home
          </a>
          <a
            href="#courses"
            className={activeTab === 'courses' ? 'active' : ''}
            onClick={(e) => {
              e.preventDefault()
              onNavClick('courses')
              setMenuOpen(false)
            }}
          >
            Courses
          </a>
          <a
            href="#typing"
            className={activeTab === 'typing' ? 'active' : ''}
            onClick={(e) => {
              e.preventDefault()
              onNavClick('typing')
              setMenuOpen(false)
            }}
          >
            Typing
          </a>
          <a
            href="#editor"
            className={showEditorScreen ? 'active' : ''}
            onClick={(e) => {
              e.preventDefault()
              onNavClick('editor')
              setMenuOpen(false)
            }}
          >
            Editor
          </a>
          <a
            href="#about"
            className={activeTab === 'about' ? 'active' : ''}
            onClick={(e) => {
              e.preventDefault()
              onNavClick('about')
              setMenuOpen(false)
            }}
          >
            About Us
          </a>
          <a
            href="#contact"
            className={activeTab === 'contact' ? 'active' : ''}
            onClick={(e) => {
              e.preventDefault()
              onNavClick('contact')
              setMenuOpen(false)
            }}
          >
            Contact
          </a>
          {isAdmin && (
            <a
              href="#admin"
              className={activeTab === 'admin' ? 'active' : ''}
              onClick={(e) => {
                e.preventDefault()
                onNavClick('admin')
                setMenuOpen(false)
              }}
            >
              Admin
            </a>
          )}

          {currentUser ? (
            <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/15">
              <div className="flex min-w-0 items-center gap-2 rounded-full border border-[#9f4ffc]/40 bg-[#7404f5]/20 pl-1.5 pr-3 py-1">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#9f4ffc] to-fuchsia-500 text-[11px] font-bold text-white shrink-0">
                  {initials}
                </span>
                <span className="truncate text-xs font-semibold text-purple-100">
                  {displayName}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  onLogout?.()
                  setMenuOpen(false)
                }}
                className="shrink-0 rounded-lg border border-white/25 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-500/15 hover:text-rose-200"
              >
                Logout
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                onOpenAuth?.()
                setMenuOpen(false)
              }}
              className="mt-1 rounded-lg bg-[#7404f5] px-4 py-2 text-sm font-semibold text-white hover:bg-[#9f4ffc]"
            >
              Login / Register
            </button>
          )}
        </div>
      )}
    </>
  )
}

export default Navbar