import { CSS_TOPICS } from './CssTopics.jsx'

export const HTML_TOPICS = [
  {
    id: 'html-introduction',
    title: 'HTML Home',
    short: 'HTML is the standard markup language for creating Web pages.',
    videoUrl: '/video/video/htmlintro.mp4',
  },
  { id: 'html-basic', title: 'HTML Basic', short: 'Basic tags like headings, paragraphs, and links.' },
  { id: 'html-elements', title: 'HTML Elements', short: 'Start tag, content, aur end tag se element banta hai.' },
  { id: 'html-attributes', title: 'HTML Attributes', short: 'HTML attributes elements ke baare mein extra info dete hain.' },
  { id: 'html-heading', title: 'HTML Headings', short: 'Headings <h1> se <h6> tak hoti hain.' },
  { id: 'html-paragraph', title: 'HTML Paragraphs', short: 'Paragraphs <p> tag se bante hain.' },
  { id: 'html-styles', title: 'HTML Styles', short: 'Inline CSS ke liye style attribute use hota hai.' },
  { id: 'html-formatting', title: 'HTML Formatting', short: 'Text ko bold, italic, mark karne ke tags.' },
  { id: 'html-quotations', title: 'HTML Quotations', short: 'Quotes ke liye <blockquote> aur <q> tags.' },
  { id: 'html-colors', title: 'HTML Colors', short: 'Colors RGB, HEX, ya HSL mein likhe jaate hain.' },
  { id: 'html-css', title: 'HTML CSS', short: 'External, internal aur inline CSS.' },
  { id: 'html-links', title: 'HTML Links', short: 'Links ke liye <a href="..."> tag.' },
  { id: 'html-images', title: 'HTML Images', short: 'Images ke liye <img src="..." alt="..."> tag.' },
  { id: 'html-tables', title: 'HTML Tables', short: 'Tabular data ke liye <table>, <tr>, <th>, <td>.' },
  { id: 'html-lists', title: 'HTML Lists', short: 'Ordered (<ol>) aur unordered (<ul>) lists.' },
  { id: 'html-blockinline', title: 'HTML Block & Inline', short: 'Block vs inline elements ka behavior.' },
  { id: 'html-div', title: 'HTML Div', short: 'Layout grouping ke liye <div> container.' },
  { id: 'html-classes', title: 'HTML Classes', short: 'Multiple elements ko style karne ke liye class.' },
  { id: 'html-id', title: 'HTML Id', short: 'Unique element target karne ke liye id.' },
  { id: 'html-buttons', title: 'HTML Buttons', short: 'Interactive actions ke liye <button>.' },
]

export const SEARCH_ITEMS = [
  { title: 'Home', tab: 'home', topic: 'home' },
  { title: 'Courses', tab: 'courses', topic: 'courses' },
  ...HTML_TOPICS.map((t) => ({ title: t.title, tab: 'tutorial', topic: t.id })),
  ...CSS_TOPICS.map((t) => ({ title: t.title, tab: 'css-tutorial', topic: t.id })),
  { title: 'Live Editor', tab: 'editor', topic: 'html' },
  { title: 'About Us', tab: 'about', topic: 'about' },
  { title: 'Contact', tab: 'contact', topic: 'contact' },
]

export const COMPILER_PRESETS = {
  htmlintro: {
    html: `<!DOCTYPE html>
<html>
<head>
  <title>Page Title</title>
</head>
<body>
  <h1>My First Heading</h1>
  <p>My First Paragraph</p>
</body>
</html>`,
    css: `body {\n  font-family: 'Segoe UI', sans-serif;\n  padding: 24px;\n  color: #111827;\n}\nh1 {\n  color: #7404f5;\n}`,
    js: `console.log('HTML Intro compiler ready')`,
  },
  cssintro: {
    html: `<h1>Styled with CSS</h1>\n<p>Cascading Style Sheets controls layout and colors.</p>`,
    css: `body {\n  background-color: lightblue;\n  font-family: Verdana, sans-serif;\n  padding: 24px;\n}\nh1 {\n  color: #7404f5;\n  text-align: center;\n}\np {\n  font-size: 20px;\n}`,
    js: `console.log('CSS Intro compiler ready')`,
  },
  default: {
    html: `<h1>Hello LearnPro 👋</h1>\n<p id="msg">Edit HTML, CSS, or JS and click Run.</p>\n<button id="btn">Click me</button>`,
    css: `body {\n  font-family: sans-serif;\n  padding: 20px;\n}\nbutton {\n  padding: 10px 16px;\n  border: 0;\n  border-radius: 6px;\n  background: #7404f5;\n  color: #fff;\n  cursor: pointer;\n}`,
    js: `const btn = document.getElementById('btn')\nconst msg = document.getElementById('msg')\nlet count = 0\n\nbtn?.addEventListener('click', () => {\n  count += 1\n  if (msg) msg.textContent = 'Clicked ' + count + ' times!'\n  console.log('Count:', count)\n})`,
  },
}