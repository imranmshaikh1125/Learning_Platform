export const CSS_TOPICS = [
  { id: 'css-home', title: 'CSS Home', short: 'CSS is the language we use to style a Web page.', videoUrl: '/video/video/htmlintro.mp4' },
  { id: 'css-selector', title: 'CSS Selector', short: 'Selectors target HTML elements you want to style.', example: 'h1 { color: #9f4ffc; }' },
  { id: 'css-comments', title: 'CSS Comments', short: 'Comments are ignored by browsers and explain code.', example: '/* Single or multi-line comment */' },
  { id: 'css-errors', title: 'CSS Errors', short: 'Missing braces or semicolons can break rules.', example: 'p { color: red; }' },
  { id: 'css-colors', title: 'CSS Colors', short: 'Colors can be set via names, HEX, RGB, or HSL.', example: 'color: #7404f5;' },
  { id: 'css-backgrounds', title: 'CSS Backgrounds', short: 'Control background color, image, and repeat.', example: 'background-color: #0a0a0a;' },
  { id: 'css-borders', title: 'CSS Borders', short: 'Borders define edges around HTML elements.', example: 'border: 2px solid #7404f5;' },
  { id: 'css-margins', title: 'CSS Margins', short: 'Margins create space outside an element border.', example: 'margin: 16px auto;' },
  { id: 'css-padding', title: 'CSS Padding', short: 'Padding creates space inside an element border.', example: 'padding: 12px 20px;' },
  { id: 'css-heightwidth', title: 'CSS Height/width', short: 'Set element dimensions with width and height.', example: 'width: 300px; height: 120px;' },
  { id: 'css-boxmodel', title: 'CSS Box Model', short: 'Content, padding, border, and margin together.', example: 'box-sizing: border-box;' },
  { id: 'css-text', title: 'CSS Text', short: 'Style alignment, spacing, and decorations.', example: 'text-align: center;' },
  { id: 'css-fonts', title: 'CSS Fonts', short: 'Choose font families, sizes, and weights.', example: 'font-family: sans-serif;' },
  { id: 'css-icons', title: 'CSS Icons', short: 'Render icon fonts or SVGs inside layouts.', example: 'font-size: 24px;' },
  { id: 'css-links', title: 'CSS Links', short: 'Style link states like hover and visited.', example: 'a:hover { color: #9f4ffc; }' },
  { id: 'css-lists', title: 'CSS Lists', short: 'Customize list markers and spacing.', example: 'list-style-type: disc;' },
  { id: 'css-tables', title: 'CSS Tables', short: 'Style borders, collapse, and cell padding.', example: 'border-collapse: collapse;' },
  { id: 'css-display', title: 'CSS Display', short: 'Control block, inline, flex, or grid layout.', example: 'display: flex;' },
  { id: 'css-position', title: 'CSS Position', short: 'Static, relative, absolute, fixed, or sticky.', example: 'position: sticky; top: 0;' },
  { id: 'css-overflow', title: 'CSS Overflow', short: 'Handle content that exceeds its container.', example: 'overflow: auto;' },
]

export const CSS_COMPILER_PRESETS = {
  cssintro: {
    html: `<h1>This is a heading</h1>\n<p>This is a paragraph.</p>`,
    css: `body {\n  background-color: lightblue;\n}\nh1 {\n  color: white;\n  text-align: center;\n}\np {\n  font-family: verdana;\n  font-size: 20px;\n}`,
    js: `console.log('CSS Intro compiler ready')`,
  },
}