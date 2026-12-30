import React from 'react'

const HomeHero = ({ onNavigate }) => (
  <div
    className="scroll-mt-28 flex flex-col items-center justify-center gap-3 md:gap-4 text-center font-bold px-4 min-h-[calc(100vh-88px)] pb-16 md:pb-24"
    id="home"
  >
    <h1 className="text-5xl sm:text-6xl md:text-8xl text-white">Welcome to</h1>
    <h2 className="text-6xl sm:text-7xl md:text-[7rem] lg:text-[8.5rem] leading-none text-[#7404f5] max-w-full break-words">
      LearnPro 🎓
    </h2>
    <p className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-[#aba9a9] font-semibold mt-1 mb-6">
      Let&apos;s Start Your Learning Journey! 🚀
    </p>
    <div className="flex flex-wrap justify-center gap-5 font-semibold">
      <button
        type="button"
        onClick={() => onNavigate('courses')}
        className="px-8 py-4 text-lg md:text-2xl rounded-xl bg-[#7404f5] hover:bg-[#9f4ffc] text-white transition"
      >
        Explore Courses
      </button>
      <button
        type="button"
        onClick={() => onNavigate('editor')}
        className="px-8 py-4 text-lg md:text-2xl rounded-xl bg-[#0a0a0a] border border-white/25 hover:border-[#7404f5] text-white transition"
      >
        Try Live Editor
      </button>
    </div>
  </div>
)

export default HomeHero