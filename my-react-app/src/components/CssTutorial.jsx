import React, { useMemo, useRef } from 'react'
import { CSS_TOPICS } from '../data/CssTopics.jsx'

const CssTutorial = ({
  activeTopic,
  completedTopics = [],
  onSelectTopic,
  onMarkDone,
  onOpenCompiler,
}) => {
  const mainRef = useRef(null)
  const topics = Array.isArray(CSS_TOPICS) ? CSS_TOPICS : []

  const currentIndex = useMemo(() => {
    const idx = topics.findIndex((t) => t.id === activeTopic)
    return idx >= 0 ? idx : 0
  }, [topics, activeTopic])

  const currentTopic = topics[currentIndex] || topics[0]
  if (!currentTopic) return null

  const prevTopic = currentIndex > 0 ? topics[currentIndex - 1] : null
  const nextTopic =
    currentIndex >= 0 && currentIndex < topics.length - 1
      ? topics[currentIndex + 1]
      : null

  const doneSet = new Set(Array.isArray(completedTopics) ? completedTopics : [])
  const isDone = doneSet.has(currentTopic.id)
  const videoSrc = currentTopic.videoUrl || '/video/video/htmlintro.mp4'

  const goToTopic = (topicId) => {
    if (!topicId || typeof onSelectTopic !== 'function') return
    onSelectTopic(topicId)
    requestAnimationFrame(() => {
      mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
    })
  }

  const handleDone = () => {
    if (typeof onMarkDone === 'function') {
      onMarkDone('css', currentTopic.id)
    }
  }

  return (
    <div className="flex flex-col md:flex-row h-[calc(100vh-88px)] overflow-hidden bg-black">
      <aside className="w-full md:w-[220px] shrink-0 md:h-full md:sticky md:top-0 bg-black border-b md:border-b-0 md:border-r border-white/20 overflow-y-auto py-4">
        <h3 className="px-5 pb-2 text-[#9f4ffc] font-bold text-lg">CSS Tutorial</h3>
        {topics.map((topic) => {
          const active = currentTopic.id === topic.id
          const done = doneSet.has(topic.id)
          return (
            <button
              key={topic.id}
              type="button"
              onClick={() => goToTopic(topic.id)}
              className={`flex items-center justify-between w-full text-left px-5 py-2.5 text-sm transition ${
                active
                  ? 'bg-[#7404f5] text-white font-bold'
                  : 'text-[#aba9a9] hover:bg-white/10 hover:text-white'
              }`}
            >
              <span className="truncate">{topic.title}</span>
              {done && <span className="ml-2 text-xs text-emerald-400">✓</span>}
            </button>
          )
        })}
      </aside>

      <main ref={mainRef} className="flex-1 h-full px-6 md:px-12 py-8 overflow-y-auto">
        {currentTopic.id === 'css-home' ? (
          <div className="space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-white">CSS Introduction</h2>
                <hr className="my-4 border-white/15" />
                <p className="text-[#aba9a9] text-lg">
                  CSS is the language we use to style a Web page.
                </p>
              </div>
              <video
                key={videoSrc}
                className="w-full sm:w-80 rounded-lg border border-white/15 shrink-0"
                controls
                preload="metadata"
              >
                <source src={videoSrc} type="video/mp4" />
                Aapka browser video support nahi karta.
              </video>
            </div>

            <hr className="border-white/15" />

            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-3 text-white">What is CSS?</h2>
              <ul className="list-disc pl-6 space-y-1.5 text-white/90 text-base">
                <li>CSS stands for Cascading Style Sheets</li>
                <li>CSS describes how HTML elements are to be displayed on screen, paper, or in other media</li>
                <li>CSS saves a lot of work. It can control the layout of multiple web pages all at once</li>
                <li>External stylesheets are stored in CSS files</li>
              </ul>
            </div>

            <hr className="border-white/15" />

            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-3 text-white">Why Use CSS?</h2>
              <p className="text-[#aba9a9] mb-4">
                CSS is used to define styles for your web pages, including the design, layout and variations in display for different devices and screen sizes.
              </p>
              <div className="bg-[#0a0a0a] border border-white/15 rounded-xl p-6">
                <h3 className="text-xl font-bold mb-3 text-white">CSS Example</h3>
                <pre className="bg-black border-l-4 border-[#7404f5] p-4 rounded text-sm overflow-x-auto text-white font-mono">
{`body {
  background-color: lightblue;
}

h1 {
  color: white;
  text-align: center;
}

p {
  font-family: verdana;
  font-size: 20px;
}`}
                </pre>
                <button
                  type="button"
                  onClick={() => onOpenCompiler('cssintro')}
                  className="mt-4 bg-[#7404f5] hover:bg-[#9f4ffc] text-white font-bold px-5 py-2.5 rounded text-sm transition"
                >
                  Try it Yourself &gt;&gt;
                </button>
              </div>
            </div>

            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-3 text-white">Example Explained</h3>
              <ul className="list-disc pl-6 space-y-1.5 text-white/90 text-base">
                <li>The <span className="text-red-500 font-mono">&lt;!DOCTYPE html&gt;</span> declaration defines that this document is an HTML5 document</li>
                <li>The <span className="text-red-500 font-mono">&lt;html&gt;</span> element is the root element of an HTML page</li>
                <li>The <span className="text-red-500 font-mono">&lt;head&gt;</span> element contains meta information about the HTML page</li>
                <li>The <span className="text-red-500 font-mono">&lt;title&gt;</span> element specifies a title for the HTML page (which is shown in the browser&apos;s title bar or in the page&apos;s tab)</li>
                <li>The <span className="text-red-500 font-mono">&lt;body&gt;</span> element defines the document&apos;s body, and is a container for all the visible contents, such as headings, paragraphs, images, hyperlinks, tables, lists, etc.</li>
                <li>The <span className="text-red-500 font-mono">&lt;h1&gt;</span> element defines a large heading</li>
                <li>The <span className="text-red-500 font-mono">&lt;p&gt;</span> element defines a paragraph</li>
              </ul>
            </div>

            <hr className="border-white/15" />

            <div className="space-y-3">
              <h2 className="text-2xl md:text-3xl font-bold text-white">What is an HTML Element?</h2>
              <p className="text-[#aba9a9]">An HTML element is defined by a start tag, some content, and an end tag:</p>
              <h3 className="text-xl font-semibold">
                <span className="text-red-500 font-mono">&lt;tagname&gt;</span> Content goes here... <span className="text-red-500 font-mono">&lt;/tagname&gt;</span>
              </h3>
              <p className="text-[#aba9a9]">The HTML element is everything from the start tag to the end tag:</p>
              <h3 className="text-xl font-semibold">
                <span className="text-red-500 font-mono">&lt;h1&gt;</span>My First Heading<span className="text-red-500 font-mono">&lt;/h1&gt;</span>
              </h3>
              <h3 className="text-xl font-semibold">
                <span className="text-red-500 font-mono">&lt;p&gt;</span>My first paragraph.<span className="text-red-500 font-mono">&lt;/p&gt;</span>
              </h3>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm md:text-base">
                <thead>
                  <tr className="bg-[#0a0a0a]">
                    <th className="border border-[#aba9a9] p-3">Start tag</th>
                    <th className="border border-[#aba9a9] p-3">Element content</th>
                    <th className="border border-[#aba9a9] p-3">End tag</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="border border-[#aba9a9] p-3 font-mono">&lt;h1&gt;</td>
                    <td className="border border-[#aba9a9] p-3">My First Heading</td>
                    <td className="border border-[#aba9a9] p-3 font-mono">&lt;/h1&gt;</td>
                  </tr>
                  <tr className="bg-[#3f3333]">
                    <td className="border border-[#aba9a9] p-3 font-mono">&lt;p&gt;</td>
                    <td className="border border-[#aba9a9] p-3">My first paragraph.</td>
                    <td className="border border-[#aba9a9] p-3 font-mono">&lt;/p&gt;</td>
                  </tr>
                  <tr>
                    <td className="border border-[#aba9a9] p-3 font-mono">&lt;br&gt;</td>
                    <td className="border border-[#aba9a9] p-3 italic">none</td>
                    <td className="border border-[#aba9a9] p-3 italic">none</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="bg-[#fcfc72] text-black p-6 rounded-lg text-base">
              <b>Note:</b> Some HTML elements have no content (like the <span className="font-mono">&lt;br&gt;</span> element). These elements are called empty elements. Empty elements do not have an end tag!
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-white">{currentTopic.title}</h2>
            <p className="text-[#aba9a9] mt-3">{currentTopic.short}</p>
            <div className="mt-6 bg-[#0a0a0a] border border-white/15 rounded-xl p-6">
              <div className="bg-black border-l-4 border-[#7404f5] p-4 rounded font-mono text-sm text-white">
                {currentTopic.example || `${currentTopic.title} example`}
              </div>
            </div>
          </div>
        )}

        <div className="mt-10 pt-6 border-t border-white/15 flex flex-wrap items-center justify-between gap-3">
          <div>
            {prevTopic ? (
              <button
                type="button"
                onClick={() => goToTopic(prevTopic.id)}
                className="px-4 py-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 text-sm text-white transition"
              >
                ← Previous
              </button>
            ) : (
              <span className="text-xs text-[#aba9a9]">
                Topic {currentIndex + 1} of {topics.length}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleDone}
              className={`px-5 py-2.5 rounded-lg text-sm font-semibold border transition ${
                isDone
                  ? 'bg-emerald-600/20 border-emerald-500/40 text-emerald-300'
                  : 'bg-[#0a0a0a] border-[#9f4ffc] text-white hover:bg-[#7404f5]/30'
              }`}
            >
              {isDone ? 'Completed ✓' : 'Done'}
            </button>

            <button
              type="button"
              disabled={!nextTopic}
              onClick={() => nextTopic && goToTopic(nextTopic.id)}
              className="px-5 py-2.5 rounded-lg bg-[#7404f5] hover:bg-[#9f4ffc] disabled:bg-white/10 disabled:text-[#aba9a9] text-white text-sm font-semibold transition"
            >
              {nextTopic ? 'Next →' : 'Course Complete'}
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}

export default CssTutorial