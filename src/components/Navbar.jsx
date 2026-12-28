import React, { useEffect, useRef, useState } from 'react'
import { SEARCH_ITEMS } from '../data/htmlTopics'
import '../App.css'

const Navbar = ({
  activeTab,
  showEditorScreen,
  editorBtnRef,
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

        <div className="hidden md:flex nav-links">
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
        </div>
      )}
    </>
  )
}

export default Navbar