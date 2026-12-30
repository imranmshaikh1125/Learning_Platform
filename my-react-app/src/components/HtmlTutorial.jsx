import React, { useMemo, useState } from 'react'

export const HTML_TOPICS_DATA = [
  // =========================================================================
  // 1. HTML Elements
  // =========================================================================
  {
    id: 'html-elements',
    title: '1. HTML Elements',
    compilerPreset: 'html-elements',
    subtopics: [
      {
        id: 'elem-anatomy',
        title: 'Anatomy, Tags & Void Elements',
        sections: [
          {
            heading: 'Learning Objectives',
            bullets: [
              'Identify the exact difference between an HTML tag and an HTML element',
              'Break down start tags, content, attributes, and closing tags',
              'Distinguish container elements from empty (void) elements in HTML5',
              'Understand how browsers build the DOM tree from nested elements',
            ],
          },
          {
            heading: 'What Is an HTML Element?',
            paragraphs: [
              'An HTML element is the complete structural unit that a browser parses into a DOM node. For normal elements, it starts with an opening tag, continues with text or child elements, and ends with a closing tag.',
              'Developers often say "tag" when they mean "element", but in strict terms <p> is a start tag, </p> is an end tag, and <p>Hello world</p> together is the element.',
            ],
            code: `<h1>A Heading</h1>
<p class="intro">A paragraph with a class attribute.</p>
<a href="https://example.com" target="_blank" rel="noopener noreferrer">Visit Example</a>`,
            table: {
              headers: ['Part', 'Example', 'Exact Role'],
              rows: [
                ['Start tag', '<p class="intro">', 'Opens the element and holds attributes'],
                ['Content', 'A paragraph...', 'Inner text or nested child elements'],
                ['End tag', '</p>', 'Closes the element with a forward slash'],
              ],
            },
          },
          {
            heading: 'Empty (Void) Elements',
            paragraphs: [
              'Void elements cannot wrap text or child elements, so they never have a closing tag. Even without inner content, attributes like src, alt, charset, and rel still pass critical data.',
            ],
            code: `<p>First line<br>Second line inside the same paragraph.</p>
<hr>
<img src="girl.jpg" alt="Girl wearing a jacket" width="500" height="600">
<meta charset="UTF-8">
<link rel="stylesheet" href="styles.css">`,
            bullets: [
              'Never write </br> or </img> — those are invalid closing tags.',
              'Self-closing slashes like <br /> are optional in HTML5 and mostly seen in JSX/XML.',
            ],
          },
        ],
      },
      {
        id: 'elem-nesting',
        title: 'Nesting, Error Recovery & Quiz',
        sections: [
          {
            heading: 'Tree Nesting & LIFO Closing Order',
            paragraphs: [
              'HTML documents are hierarchical trees. The last tag you open must be the first tag you close (LIFO). Overlapping tags force the browser to mutate the DOM behind your back.',
            ],
            code: `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>DOM Tree Demo</title>
  </head>
  <body>
    <main>
      <h1>Main Heading</h1>
      <p>Read <strong>carefully and <em>accurately</em></strong>.</p>
    </main>
  </body>
</html>`,
            code2: `<!-- Broken overlap: browser error recovery can split nodes -->
<p>Read <strong>carefully and <em>accurately</strong></em>.</p>

<!-- Risky missing closing tags -->
<p>First paragraph
<p>Second paragraph`,
          },
          {
            heading: 'Tag Case, Common Mistakes & Quiz',
            bullets: [
              'HTML tags are case-insensitive (<P> works), but always use lowercase for readability and consistency.',
              'Do not put block elements like <div> or <ul> inside a <p> tag.',
              'Inspect the live DOM in DevTools (F12 → Elements) to verify how the browser actually parsed your markup.',
            ],
            note: 'Practice Task: Create a nested card with <section>, <h2>, <p>, <strong>, <em>, <br>, and <hr>, then check its DOM tree in DevTools.',
            quiz: [
              '1. What are the three parts of a normal HTML element?',
              '2. Is <br> a container or a void element?',
              '3. Which element is the root of an HTML document?',
              '4. Fix this nesting: <p><b><i>Text</b></i></p>',
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 2. HTML Attributes
  // =========================================================================
  {
    id: 'html-attributes',
    title: '2. HTML Attributes',
    compilerPreset: 'html-attributes',
    subtopics: [
      {
        id: 'attr-basics',
        title: 'Syntax, Common & Global Attributes',
        sections: [
          {
            heading: 'How Attributes Work',
            paragraphs: [
              'Attributes modify element behaviour, destinations, styling hooks, or accessibility metadata. They always live inside the opening tag as name="value" pairs separated by spaces.',
            ],
            table: {
              headers: ['Attribute', 'Used On', 'Purpose'],
              rows: [
                ['href', '<a>, <link>', 'Destination URL or relative file path'],
                ['src', '<img>, <script>, <video>', 'Source path of external resource'],
                ['width, height', '<img>, <canvas>', 'Pixel dimensions to prevent layout shift'],
                ['alt', '<img>', 'Fallback description and screen-reader text'],
                ['style', 'Any element', 'Inline CSS declarations'],
                ['lang', '<html>, any element', 'Language code for TTS, hyphenation, and SEO'],
                ['title', 'Any element', 'Advisory tooltip shown on hover'],
              ],
            },
            code: `<a href="https://www.example.com">Visit Example</a>
<img src="girl.jpg" alt="Girl wearing a jacket" width="500" height="600">
<p title="I am a tooltip">Hover over this paragraph.</p>`,
          },
          {
            heading: 'Global Attributes You Will Use Daily',
            table: {
              headers: ['Global Attribute', 'Role'],
              rows: [
                ['id', 'Unique identifier on the page (anchors, labels, JS)'],
                ['class', 'Space-separated reusable names for CSS & JS'],
                ['dir', 'Text direction: ltr, rtl, or auto'],
                ['hidden', 'Boolean attribute hiding the element'],
                ['tabindex', 'Keyboard focus order (0 natural, -1 programmatic)'],
                ['data-*', 'Custom data read via element.dataset'],
                ['inert', 'Disables clicks and keyboard focus on a subtree'],
              ],
            },
            code: `<p lang="hi">यह पैराग्राफ हिंदी में है।</p>
<li data-sku="BK-101" data-price="499">Notebook</li>
<input type="checkbox" checked>
<button disabled>Out of stock</button>`,
          },
        ],
      },
      {
        id: 'attr-paths-quotes',
        title: 'Paths, Quoting Rules & Quiz',
        sections: [
          {
            heading: 'lang, URLs & Quoting Rules',
            paragraphs: [
              'Always quote attribute values. An unquoted value with spaces breaks at the first space. If the value contains double quotes, wrap the attribute in single quotes.',
            ],
            code: `<html lang="en">
<html lang="en-US">
<html lang="hi">

<!-- Good -->
<p title="Description of W3Schools">Text</p>
<p title='John "ShotGun" Nelson'>Text</p>
<p title="John 'ShotGun' Nelson">Text</p>

<!-- Broken -->
<p title=Description of W3Schools>Text</p>`,
            bullets: [
              'Relative URLs (src="photo.jpg" or src="/images/photo.jpg") survive domain changes better than hotlinked external URLs.',
              'Common mistakes: missing quotes, src on <a> instead of href, omitting alt on <img>.',
            ],
            quiz: [
              '1. Where must attributes be placed?',
              '2. Which attribute declares page language on <html>?',
              '3. Why are relative image paths usually safer than external URLs?',
              '4. Does <button disabled="false"> enable the button?',
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 3. HTML Headings
  // =========================================================================
  {
    id: 'html-headings',
    title: '3. HTML Headings',
    compilerPreset: 'html-headings',
    subtopics: [
      {
        id: 'heading-levels',
        title: 'Levels, Outline & Examples',
        sections: [
          {
            heading: 'Six Heading Levels',
            paragraphs: [
              'HTML defines six heading levels from <h1> (most important) down to <h6> (least important). Browsers give them default font sizes and top/bottom margins, so hierarchy is visible out of the box.',
              'Treat headings like a book outline: <h1> is the title, <h2> chapters, <h3> sub-sections, and <h4>–<h6> finer divisions.',
            ],
            code: `<h1>Most important</h1>
<h2>Section</h2>
<h3>Sub-section</h3>
<h4>Detail</h4>
<h5>Minor</h5>
<h6>Least important</h6>`,
          },
          {
            heading: 'Document Outline Example',
            paragraphs: [
              'A clean outline lets readers scan a page in seconds, helps search engines map subtopics, and lets screen-reader users jump directly between sections.',
            ],
            code: `<h1>Travel Guide</h1>

<h2>Europe</h2>
<h3>France</h3>
<h3>Italy</h3>

<h2>Asia</h2>
<h3>India</h3>
<h3>Thailand</h3>`,
            table: {
              headers: ['Tag', 'Outline Role', 'Typical Usage'],
              rows: [
                ['<h1>', 'Page title', 'One primary topic per page'],
                ['<h2>', 'Major section', 'Chapters, pricing, features, FAQ'],
                ['<h3>', 'Sub-section', 'Cards, modules, grouped items'],
                ['<h4>–<h6>', 'Fine detail', 'Footnotes, nested panels, sidebars'],
              ],
            },
          },
        ],
      },
      {
        id: 'heading-rules',
        title: 'Accessibility Rules & Quiz',
        sections: [
          {
            heading: 'Rules & Common Mistakes',
            bullets: [
              'Use one clear <h1> per page for the main subject.',
              'Do not skip levels (for example, jumping from <h1> straight to <h4>).',
              'Never pick a heading tag just because its default size looks right—style font size and weight with CSS.',
              'Avoid empty headings or putting full paragraphs inside <h1>–<h6>.',
            ],
            code: `<!-- Avoid: visual sizing via wrong tag -->
<h4 style="font-size: 2rem;">Hero Title</h4>

<!-- Better: semantic heading + CSS class -->
<h1 class="hero-title">Hero Title</h1>`,
            note: 'Practice Task: Build a 3-section study page with one <h1>, three <h2> sections, and two <h3> subtopics under each.',
            quiz: [
              '1. How many <h1> tags should a standard page have?',
              '2. Is it right to use <h3> only for its default font size?',
              '3. Why do screen-reader users care about skipped heading levels?',
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 4. HTML Paragraphs
  // =========================================================================
  {
    id: 'html-paragraphs',
    title: '4. HTML Paragraphs',
    compilerPreset: 'html-paragraphs',
    subtopics: [
      {
        id: 'para-flow',
        title: 'Whitespace, <br> & <hr>',
        sections: [
          {
            heading: 'The Paragraph Element & Whitespace Collapsing',
            paragraphs: [
              'A <p> element starts on a new line and receives vertical margins above and below. Inside HTML source code, consecutive spaces, tabs, and newlines collapse into a single space when rendered.',
              'You cannot indent paragraphs or create tall gaps by pressing Enter repeatedly in your editor.',
            ],
            code: `<p>This is a paragraph.</p>
<p>This is another paragraph.</p>

<p>
  This paragraph
  has many lines
  in the source,
  but shows as one line of text.
</p>`,
          },
          {
            heading: 'Thematic Breaks (<hr>) & Line Breaks (<br>)',
            paragraphs: [
              '<hr> represents a thematic shift between topics (often drawn as a horizontal rule). <br> breaks a line inside existing text without starting a new paragraph.',
            ],
            code: `<h1>Heading one</h1>
<p>Some text about the first topic.</p>
<hr>
<h2>Heading two</h2>

<p>Flat 4B, Sunrise Apartments<br>Andheri West<br>Mumbai 400058</p>`,
            bullets: [
              'Do not nest <div>, <ul>, or another <p> inside <p>—browsers auto-close the outer <p>.',
              'Do not stack <br><br><br> for layout spacing; use CSS margin or gap.',
            ],
          },
        ],
      },
      {
        id: 'para-pre',
        title: 'Preserving Layout with <pre>',
        sections: [
          {
            heading: 'Code & Poetry with <pre>',
            paragraphs: [
              'When exact spacing, indentation, and line breaks matter—such as ASCII diagrams, poetry, or short snippets—wrap content in <pre>. It renders in a monospace font by default.',
            ],
            code: `<pre>
My Bonnie lies over the ocean.
My Bonnie lies over the sea.
Oh, bring back my Bonnie to me.
</pre>`,
            note: 'Practice Task: Write an address with <br>, separate a poem with <hr>, and keep a stanza formatted inside <pre>.',
            quiz: [
              '1. How does <br> differ from starting a new <p>?',
              '2. Which element preserves spaces and line breaks?',
              '3. Why should you avoid stacking multiple <br> tags?',
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 5. HTML Styles (style attribute)
  // =========================================================================
  {
    id: 'html-styles-attr',
    title: '5. HTML Styles (style attribute)',
    compilerPreset: 'html-styles',
    subtopics: [
      {
        id: 'style-syntax',
        title: 'Inline Syntax & Properties',
        sections: [
          {
            heading: 'Syntax & Common Inline Properties',
            paragraphs: [
              'The style attribute applies CSS declarations directly to one element using property: value; pairs separated by semicolons.',
            ],
            code: `<body style="background-color: powderblue;">
  <h1 style="background-color: blue; color: white;">Heading</h1>
  <p style="color: tomato; font-family: verdana;">Paragraph</p>
  <h1 style="font-size: 300%;">Big heading</h1>
  <p style="font-size: 160%;">Large text</p>
  <h1 style="text-align: center;">Centred heading</h1>
</body>`,
            table: {
              headers: ['Property', 'What It Changes', 'Example Value'],
              rows: [
                ['background-color', 'Surface behind content', 'powderblue, #141022'],
                ['color', 'Foreground text colour', 'tomato, white'],
                ['font-family', 'Typeface stack', 'Verdana, sans-serif'],
                ['font-size', 'Text scale', '160%, 1.25rem'],
                ['text-align', 'Horizontal alignment', 'left, center, right, justify'],
              ],
            },
          },
        ],
      },
      {
        id: 'style-tradeoffs',
        title: 'Trade-offs, Maintenance & Quiz',
        sections: [
          {
            heading: 'When to Use & When to Avoid',
            bullets: [
              'Great for quick one-off experiments, demos, or HTML emails with strict CSS rules.',
              'Hard to maintain across multi-page apps because changes require editing every tag.',
              'High specificity makes overriding styles in external stylesheets messy.',
            ],
            note: 'Practice Task: Style a banner with background-color, color, font-size, and text-align, then move the same rules into a class.',
            quiz: [
              '1. What is the exact syntax of the style attribute?',
              '2. Which property centres text horizontally?',
              '3. Why do teams prefer external CSS over inline style?',
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 6. HTML Formatting
  // =========================================================================
  {
    id: 'html-formatting',
    title: '6. HTML Formatting',
    compilerPreset: 'html-formatting',
    subtopics: [
      {
        id: 'fmt-semantic',
        title: 'Semantic vs Visual Tags',
        sections: [
          {
            heading: 'Meaning vs Look',
            paragraphs: [
              'Some formatting tags communicate importance or edits to assistive tech and parsers, while others only describe visual styling.',
            ],
            table: {
              headers: ['Tag', 'Meaning', 'Usual Look'],
              rows: [
                ['<b>', 'Bold, no extra importance', 'Bold'],
                ['<strong>', 'Important / urgent', 'Bold (stressed by TTS)'],
                ['<i>', 'Alternate voice, term, foreign phrase', 'Italic'],
                ['<em>', 'Emphasis', 'Italic (stressed by TTS)'],
                ['<mark>', 'Highlighted context', 'Yellow highlight'],
                ['<small>', 'Side notes, fine print', 'Smaller text'],
                ['<del>', 'Removed content', 'Strikethrough'],
                ['<ins>', 'Added content', 'Underline'],
                ['<sub>', 'Subscript', 'Lowered baseline'],
                ['<sup>', 'Superscript', 'Raised baseline'],
              ],
            },
            code: `<p><strong>Warning:</strong> Back up your files.</p>
<p>The ship name <i>Victory</i> appears in the story.</p>
<p>Do not forget to buy <mark>milk</mark> today.</p>
<p><small>Terms and conditions apply.</small></p>
<p>My favourite colour is <del>blue</del> <ins>red</ins>.</p>
<p>Water is H<sub>2</sub>O. Einstein: E = mc<sup>2</sup>.</p>`,
          },
        ],
      },
      {
        id: 'fmt-guidance',
        title: 'Selection Rules & Quiz',
        sections: [
          {
            heading: 'Choosing the Right Element',
            bullets: [
              'Prefer <strong> for warnings/key takeaways and <em> for sentence stress.',
              'Use <b> and <i> only for idiomatic/typographic shifts without extra importance.',
              'Use <sub> and <sup> for chemistry, math exponents, and footnote markers.',
            ],
            note: 'Practice Task: Format a product price with <del>old</del> and <ins>new</ins>, plus a chemical formula using <sub>.',
            quiz: [
              '1. What is the difference between <b> and <strong>?',
              '2. Which tag writes H2O with a proper subscript?',
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 7. HTML Quotations
  // =========================================================================
  {
    id: 'html-quotations',
    title: '7. HTML Quotations',
    compilerPreset: 'html-quotations',
    subtopics: [
      {
        id: 'quote-blocks',
        title: 'Blockquotes, Inline Quotes & Citations',
        sections: [
          {
            heading: '<blockquote>, <q>, <abbr> & <cite>',
            paragraphs: [
              'Use <blockquote> for multi-line borrowed passages; its cite attribute holds the source URL without rendering on screen. Use <q> for short inline quotes where the browser supplies quotation marks.',
            ],
            code: `<p>Here is a line from the WWF website:</p>
<blockquote cite="https://www.worldwildlife.org/who/index.html">
  Working together, people and nature can thrive.
</blockquote>

<p>The mission is to <q>build a future in harmony with nature</q>.</p>
<p>The <abbr title="World Health Organization">WHO</abbr> was founded in 1948.</p>
<p><cite>The Scream</cite> was painted by Edvard Munch in 1893.</p>`,
          },
          {
            heading: '<address> & <bdo>',
            paragraphs: [
              '<address> is strictly for contact details of the page or article author/owner. <bdo dir="rtl"> overrides text direction explicitly.',
            ],
            code: `<address>
  Written by John Doe.<br>
  Email: <a href="mailto:john@example.com">john@example.com</a><br>
  Mumbai, India
</address>

<bdo dir="rtl">This line is written right to left.</bdo>`,
            note: 'Practice Task: Add one <blockquote> with cite, one <abbr> with title, and an <address> block with a mailto link.',
            quiz: [
              '1. Which tag fits a two-line standalone quote?',
              '2. What does <abbr title="..."> expose on hover?',
              '3. Is cite visible on the screen by default?',
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 8. HTML Comments
  // =========================================================================
  {
    id: 'html-comments',
    title: '8. HTML Comments',
    compilerPreset: 'html-comments',
    subtopics: [
      {
        id: 'comments-guide',
        title: 'Syntax, Uses & Security',
        sections: [
          {
            heading: 'HTML Comment Syntax',
            paragraphs: [
              'Comments are notes inside HTML source code that browsers ignore when painting the page. Notice the exclamation mark (!) appears only in the opening delimiter <!-- and never in the closing -->.',
              'You can place comments on their own line, across multiple lines, or inline inside a sentence.',
            ],
            code: `<!-- Single-line reminder -->
<p>Visible paragraph.</p>

<!--
  <section class="promo">
    <h2>Holiday Sale (paused)</h2>
  </section>
-->

<p>This <!-- inline note --> is a paragraph.</p>`,
          },
          {
            heading: 'Practical Uses, Gotchas & Security',
            bullets: [
              'Document complex nested layouts so teammates know where sections close.',
              'Temporarily disable markup blocks while debugging layout issues.',
              'Comments cannot be nested—an inner --> prematurely closes the outer comment.',
              'Anyone can view comments via View Source or DevTools—never store passwords, API keys, or internal URLs in comments.',
            ],
            note: 'Practice Task: Comment out an image block and leave a TODO note explaining when to re-enable it.',
            quiz: [
              '1. Is text inside <!-- ... --> rendered in the browser?',
              '2. Can you nest one HTML comment inside another?',
              '3. Why is it unsafe to leave secrets in HTML comments?',
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 9. HTML Colors
  // =========================================================================
  {
    id: 'html-colors',
    title: '9. HTML Colors',
    compilerPreset: 'html-colors',
    subtopics: [
      {
        id: 'colors-formats',
        title: 'Names, HEX, RGB, HSL & Alpha',
        sections: [
          {
            heading: 'Five Ways to Specify Colours',
            paragraphs: [
              'Modern CSS and HTML style attributes support 140 standard colour names, hexadecimal (#rrggbb), RGB/RGBA, and HSL/HSLA.',
              'Equal red, green, and blue channels always produce a shade of grey (rgb(0,0,0) black, rgb(128,128,128) grey, rgb(255,255,255) white).',
            ],
            table: {
              headers: ['Format', 'Syntax Example', 'Notes'],
              rows: [
                ['Named', 'DodgerBlue, Tomato', '140 built-in keywords'],
                ['HEX', '#ff6347, #404040', '2 hex digits per channel (00–ff)'],
                ['RGB', 'rgb(255, 99, 71)', 'Integers from 0 to 255'],
                ['HSL', 'hsl(120, 100%, 50%)', 'Hue 0–360°, Sat 0–100%, Light 0–100%'],
                ['Alpha', 'rgba(255,99,71,0.5)', '0 transparent, 1 opaque; HEX uses 8 digits'],
              ],
            },
            code: `<h1 style="background-color: DodgerBlue; color: white;">Named</h1>
<p style="color: #ff6347;">HEX colour</p>
<p style="background-color: rgba(255, 99, 71, 0.25);">RGBA 25% opacity</p>
<p style="background-color: hsla(9, 100%, 64%, 0.35);">HSLA 35% opacity</p>
<h2 style="border: 2px solid #9f4ffc;">Border colour</h2>`,
          },
          {
            heading: 'Contrast, Accessibility & Quiz',
            bullets: [
              'Normal body text needs at least a 4.5:1 contrast ratio against its background (WCAG AA).',
              'Large text (≥ 18pt or bold ≥ 14pt) needs at least a 3:1 contrast ratio.',
              'Never rely on colour alone to communicate errors or status—pair with icons or text labels.',
            ],
            quiz: [
              '1. What colour does hsl(120, 100%, 50%) produce?',
              '2. What does an alpha value of 0 represent?',
              '3. What is the minimum contrast ratio for normal text?',
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 10. CSS Basics
  // =========================================================================
  {
    id: 'css-basics',
    title: '10. CSS Basics',
    compilerPreset: 'html-styles',
    subtopics: [
      {
        id: 'css-methods',
        title: 'Three Ways, Cascade & Box Model',
        sections: [
          {
            heading: 'Inline, Internal & External CSS',
            paragraphs: [
              'CSS (Cascading Style Sheets) controls colours, typography, spacing, backgrounds, and responsive layouts. You can attach CSS inline, inside a <style> tag in <head>, or via an external .css file using <link>.',
            ],
            code: `<!-- 1. Inline -->
<h1 style="color: blue;">Inline heading</h1>

<!-- 2. Internal -->
<style>
  body { background-color: powderblue; }
  h1   { color: blue; }
  p    { color: red; }
</style>

<!-- 3. External (recommended for multi-page sites) -->
<link rel="stylesheet" href="/css/styles.css">`,
          },
          {
            heading: 'The CSS Box Model',
            paragraphs: [
              'Every element renders as a rectangular box built from four layers from inside to outside: Content, Padding, Border, and Margin.',
            ],
            code: `* {
  box-sizing: border-box;
}

.card {
  color: #e4e4e7;
  font-family: Verdana, sans-serif;
  border: 2px solid powderblue;   /* line around element */
  padding: 24px;                  /* space inside border */
  margin: 32px;                   /* space outside border */
}`,
            quiz: [
              '1. Which CSS attachment method scales best across a whole website?',
              '2. What does "cascading" mean when styles conflict?',
              '3. Explain the difference between padding and margin.',
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 11. HTML Links
  // =========================================================================
  {
    id: 'html-links',
    title: '11. HTML Links',
    compilerPreset: 'html-links',
    subtopics: [
      {
        id: 'links-core',
        title: 'Anchors, Targets, Bookmarks & States',
        sections: [
          {
            heading: 'Hyperlinks, Protocols & Target',
            paragraphs: [
              'The <a> element creates hyperlinks via its href attribute. Use rel="noopener noreferrer" whenever target="_blank" opens an external page in a new tab.',
            ],
            code: `<a href="https://www.example.com/">Visit Example</a>
<a href="https://www.example.com/" target="_blank" rel="noopener noreferrer">Open in new tab</a>
<a href="about.html">About us</a>
<a href="/css/default.html">CSS section</a>
<a href="mailto:someone@example.com">Send email</a>
<a href="tel:+919876543210">Call us</a>
<a href="#chapter4">Jump to Chapter 4</a>
<h2 id="chapter4">Chapter 4</h2>`,
          },
          {
            heading: 'CSS Link States (LVHA Order)',
            paragraphs: [
              'Keep link pseudo-classes in exact order—link, visited, hover, active (LVHA)—so hover and active rules are never overridden.',
            ],
            code: `a:link    { color: green; text-decoration: none; }
a:visited { color: pink; text-decoration: none; }
a:hover   { color: red; text-decoration: underline; }
a:active  { color: yellow; text-decoration: underline; }

a.button {
  background-color: #7404f5;
  color: white;
  padding: 12px 20px;
  text-decoration: none;
  display: inline-block;
  border-radius: 8px;
}`,
            quiz: [
              '1. Which attribute holds the destination URL?',
              '2. How do you safely open a link in a new tab?',
              '3. How do you jump to a section on the same page?',
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 12. HTML Images
  // =========================================================================
  {
    id: 'html-images',
    title: '12. HTML Images',
    compilerPreset: 'html-images',
    subtopics: [
      {
        id: 'img-core',
        title: 'Attributes, Responsive & Formats',
        sections: [
          {
            heading: 'Image Tag, Dimensions & Floating',
            paragraphs: [
              'Always provide both src and alt on every <img>. Setting intrinsic width and height lets the browser reserve space before the file downloads, preventing layout shift (CLS).',
            ],
            code: `<img src="girl.jpg" alt="Girl wearing a jacket" width="500" height="600" style="max-width: 100%; height: auto;">

<p>
  <img src="smiley.gif" alt="Smiley face" style="float: right; width: 42px; height: 42px;">
  This paragraph wraps neatly around the floated image.
</p>`,
            code2: `.hero {
  background-image: url("banner.webp");
  background-repeat: no-repeat;
  background-attachment: fixed;
  background-size: cover;
}`,
            table: {
              headers: ['Format', 'Extension', 'Best For'],
              rows: [
                ['JPEG', '.jpg, .jpeg', 'Photographs with smooth gradients'],
                ['PNG', '.png', 'Screenshots, crisp edges, transparency'],
                ['GIF', '.gif', 'Simple looping animations'],
                ['SVG', '.svg', 'Logos and icons (scales infinitely)'],
                ['WebP', '.webp', 'Smaller modern web images'],
              ],
            },
            quiz: [
              '1. Which two attributes are mandatory on <img>?',
              '2. Why should you declare width and height?',
              '3. What does background-size: cover do?',
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 13. HTML Page Title
  // =========================================================================
  {
    id: 'html-page-title',
    title: '13. HTML Page Title',
    compilerPreset: 'html-head',
    subtopics: [
      {
        id: 'title-guide',
        title: 'SEO, Tabs & Best Practices',
        sections: [
          {
            heading: 'The <title> Element',
            paragraphs: [
              'Placed inside <head>, <title> defines the page title shown in browser tabs, bookmark lists, shared link previews, and search engine result headlines.',
            ],
            code: `<head>
  <meta charset="UTF-8">
  <title>HTML Images: Sizes, Paths, and Formats</title>
</head>

<!-- Avoid vague titles -->
<title>Page 2</title>`,
            bullets: [
              'Keep titles unique on every page of your website.',
              'Aim for ~50–60 characters so search engines do not truncate important keywords.',
              'Place the most specific topic words first, followed by brand name.',
            ],
            quiz: [
              '1. Where inside an HTML document must <title> live?',
              '2. Why should every route have its own unique title?',
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 14. HTML Tables
  // =========================================================================
  {
    id: 'html-tables',
    title: '14. HTML Tables',
    compilerPreset: 'html-tables',
    subtopics: [
      {
        id: 'tbl-basics',
        title: 'Basics & Full Structure',
        sections: [
          {
            heading: 'Core & Semantic Table Tags',
            table: {
              headers: ['Tag', 'Purpose'],
              rows: [
                ['<table>', 'Wraps the whole data table'],
                ['<caption>', 'Visible accessible title for the table'],
                ['<colgroup> / <col>', 'Style whole columns together'],
                ['<thead> / <tbody> / <tfoot>', 'Header, body, and summary/totals sections'],
                ['<tr>', 'One table row'],
                ['<th>', 'Header cell (use scope="col" or scope="row")'],
                ['<td>', 'Normal data cell'],
              ],
            },
            code: `<table>
  <caption>Monthly savings</caption>
  <thead>
    <tr><th scope="col">Month</th><th scope="col">Savings</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">January</th><td>₹100</td></tr>
    <tr><th scope="row">February</th><td>₹50</td></tr>
  </tbody>
  <tfoot>
    <tr><th scope="row">Total</th><td>₹150</td></tr>
  </tfoot>
</table>`,
          },
        ],
      },
      {
        id: 'tbl-styling',
        title: 'Styling, Colspan/Rowspan & Stripes',
        sections: [
          {
            heading: 'Borders, Merging & Responsive Wrapper',
            code: `table, th, td { border: 1px solid #444; border-collapse: collapse; }
th, td { padding: 12px; text-align: left; }
tr:nth-child(even) { background-color: #151122; }
tr:hover { background-color: #221a3a; }`,
            code2: `<div style="overflow-x: auto;">
  <table>
    <tr><th colspan="2">Name</th><th>Age</th></tr>
    <tr><td>Jill</td><td>Smith</td><td>43</td></tr>
    <tr><th rowspan="2">Phone</th><td colspan="2">555-1234</td></tr>
    <tr><td colspan="2">555-8745</td></tr>
  </table>
</div>`,
            note: 'Practice Project: Build a class timetable (Mon–Fri columns, time slots as row headers, one 2-hour lab with rowspan, zebra stripes, hover highlight, and caption).',
            quiz: [
              '1. Which CSS property merges double borders into one?',
              '2. Which attribute merges cells horizontally across columns?',
              '3. What does tr:nth-child(even) select?',
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 15. HTML Lists
  // =========================================================================
  {
    id: 'html-lists',
    title: '15. HTML Lists',
    compilerPreset: 'html-lists',
    subtopics: [
      {
        id: 'lst-types',
        title: 'ul, ol, dl & Markers',
        sections: [
          {
            heading: 'Three List Types',
            table: {
              headers: ['List', 'Tag', 'Item Tags', 'Default Marker'],
              rows: [
                ['Unordered', '<ul>', '<li>', 'Bullets'],
                ['Ordered', '<ol>', '<li>', 'Numbers'],
                ['Description', '<dl>', '<dt> term, <dd> detail', 'None'],
              ],
            },
            code: `<ul style="list-style-type: square;">
  <li>Coffee</li>
  <li>Tea</li>
</ul>

<ol type="A" start="50">
  <li>First</li>
  <li>Second</li>
</ol>

<dl>
  <dt>HTML</dt>
  <dd>Markup language for document structure.</dd>
</dl>`,
          },
        ],
      },
      {
        id: 'lst-nested',
        title: 'Nested Lists, Nav Menu & Project',
        sections: [
          {
            heading: 'Nesting & Horizontal Navigation',
            code: `<ul>
  <li>Coffee</li>
  <li>Tea
    <ul>
      <li>Black tea</li>
      <li>Green tea</li>
    </ul>
  </li>
</ul>`,
            code2: `ul.nav { list-style-type: none; margin: 0; padding: 0; display: flex; background: #141022; }
ul.nav a { display: block; color: white; padding: 14px 18px; text-decoration: none; }
ul.nav a:hover { background: #7404f5; }`,
            note: 'Practice Project: Create a recipe page with ordered steps, unordered ingredients (with nested spices), and a description list of cooking terms.',
            quiz: [
              '1. Which list type fits a glossary?',
              '2. Which CSS property removes default list bullets?',
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 16. HTML Block & Inline
  // =========================================================================
  {
    id: 'html-block-inline',
    title: '16. HTML Block & Inline',
    compilerPreset: 'html-block-inline',
    subtopics: [
      {
        id: 'block-inline-rules',
        title: 'Behaviour & Nesting Rules',
        sections: [
          {
            heading: 'Block vs Inline Comparison',
            table: {
              headers: ['Feature', 'Block', 'Inline'],
              rows: [
                ['Starts on new line', 'Yes', 'No'],
                ['Default width', 'Full available width', 'Shrink-wraps content'],
                ['width / height CSS', 'Honoured', 'Ignored (use inline-block)'],
                ['Can contain block children', 'Yes', 'No (invalid HTML)'],
              ],
            },
            code: `<div>Block element on its own line.</div>
<p>Inline <span style="color: #9f4ffc;">highlight</span> inside a paragraph.</p>`,
            quiz: [
              '1. Is <span> block or inline?',
              '2. Can an inline element wrap a <div>?',
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 17. HTML Div
  // =========================================================================
  {
    id: 'html-div',
    title: '17. HTML Div',
    compilerPreset: 'html-div',
    subtopics: [
      {
        id: 'div-layouts',
        title: 'Flexbox, Grid & Semantics',
        sections: [
          {
            heading: 'Using <div> as a Layout Container',
            paragraphs: [
              '<div> is a generic block container with no inherent meaning. Use semantic tags (<header>, <nav>, <main>, <section>, <article>, <aside>, <footer>) whenever a landmark exists, and reach for <div> for styling/layout wrappers.',
            ],
            code: `/* Centre a fixed-width div */
.box { width: 320px; margin: 0 auto; }

/* 1D Flexbox row */
.row { display: flex; gap: 16px; }

/* 2D CSS Grid */
.grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }`,
            quiz: [
              '1. Which two modern CSS layout modes place divs side by side?',
              '2. How do you horizontally centre a fixed-width block div?',
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 18. HTML Classes
  // =========================================================================
  {
    id: 'html-classes',
    title: '18. HTML Classes',
    compilerPreset: 'html-classes',
    subtopics: [
      {
        id: 'classes-guide',
        title: 'Shared, Multiple & JS Hooks',
        sections: [
          {
            heading: 'Reusable Styling with class',
            paragraphs: [
              'Multiple elements can share the same class, and one element can hold several space-separated classes. Class names are case-sensitive in CSS and JavaScript selectors.',
            ],
            code: `<div class="city featured">
  <h2>Mumbai</h2>
  <p>Financial capital of India.</p>
</div>
<div class="city">
  <h2>Pune</h2>
  <p>Education hub of Maharashtra.</p>
</div>

<style>
  .city { padding: 20px; border: 1px solid #333; margin-bottom: 12px; }
  .featured { border-color: #9f4ffc; }
</style>`,
            quiz: [
              '1. How do you assign two classes to one element?',
              '2. Are class names case-sensitive?',
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 19. HTML Id
  // =========================================================================
  {
    id: 'html-id',
    title: '19. HTML Id',
    compilerPreset: 'html-id',
    subtopics: [
      {
        id: 'id-guide',
        title: 'Unique IDs, Class vs Id & JS',
        sections: [
          {
            heading: 'class vs id',
            table: {
              headers: ['Feature', 'class', 'id'],
              rows: [
                ['Uniqueness', 'Reusable across many elements', 'Unique per document'],
                ['CSS Selector', '.name', '#name'],
                ['Main Uses', 'Shared design tokens & components', 'Anchors, <label for>, JS lookup'],
              ],
            },
            code: `<h1 id="greeting">Welcome</h1>
<button onclick="document.getElementById('greeting').textContent = 'Have a nice day!'">
  Update Heading
</button>`,
            bullets: [
              'IDs must contain at least one character, no spaces, and should not start with a digit.',
            ],
            quiz: [
              '1. Which CSS symbol selects an id?',
              '2. Which JavaScript method selects a single element by id?',
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 20. HTML Buttons
  // =========================================================================
  {
    id: 'html-buttons',
    title: '20. HTML Buttons',
    compilerPreset: 'html-buttons',
    subtopics: [
      {
        id: 'btn-types',
        title: 'Types, Accessibility & Disabled',
        sections: [
          {
            heading: 'Button Types Inside Forms',
            table: {
              headers: ['type', 'Behaviour'],
              rows: [
                ['submit', 'Submits the form (default inside <form>)'],
                ['button', 'Does nothing until wired with JavaScript'],
                ['reset', 'Resets all form inputs to initial values'],
              ],
            },
            code: `<form action="/action_page.php">
  <label for="fname">First name:</label>
  <input id="fname" name="fname" type="text">
  <button type="submit">Submit</button>
  <button type="reset">Reset</button>
  <button type="button" onclick="alert('Hello!')">Click Me</button>
  <button type="button" disabled>Unavailable</button>
</form>`,
            quiz: [
              '1. What is the default type of a <button> inside a <form>?',
              '2. Which type clears all inputs back to their defaults?',
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 21. HTML Iframes
  // =========================================================================
  {
    id: 'html-iframes',
    title: '21. HTML Iframes',
    compilerPreset: 'html-iframes',
    subtopics: [
      {
        id: 'iframe-guide',
        title: 'Embedding, Security & Target',
        sections: [
          {
            heading: 'Embedding External Pages Safely',
            paragraphs: [
              'An <iframe> nests another HTML document inside your page. Always add a descriptive title attribute for screen readers, use loading="lazy" for below-the-fold embeds, and restrict untrusted pages with sandbox.',
            ],
            code: `<iframe src="demo.html" width="100%" height="260" style="border:none;" title="Interactive Demo" loading="lazy"></iframe>

<iframe src="demo.html" name="viewer" title="Viewer"></iframe>
<p><a href="https://example.com" target="viewer">Load in frame</a></p>`,
            quiz: [
              '1. Which attribute describes an iframe for screen readers?',
              '2. How do you remove the default iframe border?',
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 22. HTML Responsive Design
  // =========================================================================
  {
    id: 'html-responsive',
    title: '22. HTML Responsive Design',
    compilerPreset: 'html-responsive',
    subtopics: [
      {
        id: 'resp-guide',
        title: 'Viewport, Picture & Media Queries',
        sections: [
          {
            heading: 'Mobile-First Essentials',
            code: `<meta name="viewport" content="width=device-width, initial-scale=1.0">

<picture>
  <source srcset="hero-small.jpg" media="(max-width: 600px)">
  <source srcset="hero-medium.jpg" media="(max-width: 1200px)">
  <img src="hero-large.jpg" alt="Hero banner" style="max-width:100%;height:auto;">
</picture>

<h1 style="font-size: clamp(1.5rem, 4vw, 3rem);">Fluid Heading</h1>`,
            code2: `.layout { display: flex; flex-direction: column; gap: 16px; }
@media (min-width: 768px) {
  .layout { flex-direction: row; }
}`,
            quiz: [
              '1. Which <meta> tag is mandatory for responsive mobile scaling?',
              '2. What does max-width: 100% prevent that width: 100% can cause?',
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 23. HTML Forms (Overview & Elements)
  // =========================================================================
  {
    id: 'html-forms-overview',
    title: '23. HTML Forms (Overview & Elements)',
    compilerPreset: 'html-forms',
    subtopics: [
      {
        id: 'forms-elements',
        title: 'Core Form Controls',
        sections: [
          {
            heading: 'Form Elements Reference',
            table: {
              headers: ['Element', 'Purpose'],
              rows: [
                ['<input>', 'Single-line, date, number, file, checkbox, radio'],
                ['<label>', 'Accessible name linked via for="id"'],
                ['<select> / <option> / <optgroup>', 'Drop-down lists & option groups'],
                ['<textarea>', 'Multi-line text area'],
                ['<fieldset> / <legend>', 'Groups related fields with a caption'],
                ['<datalist>', 'Autocomplete suggestions attached via list="..."'],
                ['<output>', 'Displays calculated values'],
              ],
            },
            code: `<form action="/submit" method="post">
  <fieldset>
    <legend>Personal details</legend>
    <label for="fname">First name:</label>
    <input id="fname" name="fname" type="text" required>

    <label for="city">City:</label>
    <select id="city" name="city">
      <optgroup label="Maharashtra">
        <option value="mumbai">Mumbai</option>
        <option value="pune">Pune</option>
      </optgroup>
    </select>

    <label for="browser">Browser:</label>
    <input id="browser" list="browsers" name="browser">
    <datalist id="browsers">
      <option value="Chrome">
      <option value="Firefox">
      <option value="Edge">
    </datalist>

    <textarea name="message" rows="4" cols="30"></textarea>
    <button type="submit">Submit</button>
  </fieldset>
</form>`,
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 24. HTML Forms (Input Types & Attributes)
  // =========================================================================
  {
    id: 'html-forms-inputs',
    title: '24. HTML Forms (Input Types & Attributes)',
    compilerPreset: 'html-forms',
    subtopics: [
      {
        id: 'forms-input-types',
        title: 'Types & Validation Attributes',
        sections: [
          {
            heading: 'Common Input Types & Constraints',
            code: `<input type="password" name="pwd" minlength="8" required>
<input type="email" name="email" placeholder="you@example.com" required>
<input type="tel" name="phone" pattern="[0-9]{10}" inputmode="numeric">
<input type="number" name="qty" min="1" max="5" step="1">
<input type="range" name="vol" min="0" max="50">
<input type="date" name="dob" min="1990-01-01" max="2010-12-31">
<input type="color" name="favcolor">
<input type="file" name="resume" accept=".pdf">
<input type="text" name="code" value="READONLY" readonly>
<input type="text" name="off" value="NOT SENT" disabled>`,
            bullets: [
              'readonly prevents editing but still submits the field value.',
              'disabled prevents editing and omits the field from form submission.',
              'Hidden inputs are visible in DevTools—never trust client-side validation alone.',
            ],
            quiz: [
              '1. What is the difference between readonly and disabled?',
              '2. Which input type opens a calendar picker?',
            ],
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 25. HTML Forms (Form Attributes & Project)
  // =========================================================================
  {
    id: 'html-forms-attrs-project',
    title: '25. HTML Forms (Form Attributes & Project)',
    compilerPreset: 'html-forms',
    subtopics: [
      {
        id: 'forms-get-post',
        title: 'GET vs POST & Overrides',
        sections: [
          {
            heading: 'GET vs POST Comparison',
            table: {
              headers: ['Feature', 'GET', 'POST'],
              rows: [
                ['Data location', 'Query string in URL', 'HTTP request body'],
                ['Visible in URL', 'Yes', 'No'],
                ['Bookmarkable', 'Yes', 'No'],
                ['Best for', 'Searches, filters', 'Logins, signups, file uploads, payments'],
              ],
            },
            code: `<form action="/submit" method="post" enctype="multipart/form-data" id="regForm">
  <input type="text" name="fname" required maxlength="50">
  <input type="submit" value="Submit">
  <input type="submit" formaction="/admin" value="Submit as Admin">
  <input type="submit" formnovalidate value="Save Draft">
</form>

<label for="lname">Last name (outside form):</label>
<input id="lname" name="lname" type="text" form="regForm">`,
            note: 'Practice Project: Build a student registration form with name, email, 10-digit mobile, DOB, course select+optgroup, radio experience, checkboxes, textarea, city datalist, fieldset+legend, and a formnovalidate Save Draft button.',
            quiz: [
              '1. Which attribute overrides the parent form action on a submit button?',
              '2. Should a login form use GET or POST?',
              '3. Which attribute links an external input to a form id?',
            ],
          },
        ],
      },
    ],
  },
]

function SectionBlock({ section, topicId, sectionIndex, onOpenCompiler, defaultPreset }) {
  const [copiedKey, setCopiedKey] = useState(null)
  const copy = async (txt, key) => {
    if (!txt) return
    try {
      await navigator.clipboard.writeText(txt)
      setCopiedKey(key)
      window.setTimeout(() => setCopiedKey(null), 1500)
    } catch {}
  }

  const codes = [section.code, section.code2].filter(Boolean)
  const tables = [section.table, section.table2].filter(Boolean)

  return (
    <section
      id={`${topicId}-sec-${sectionIndex}`}
      className="space-y-4 border-t border-white/10 pt-6 first:border-t-0 first:pt-0"
    >
      <h2 className="text-xl font-bold text-white">{section.heading}</h2>
      {section.paragraphs?.map((t, i) => (
        <p key={i} className="text-sm leading-7 text-zinc-300">
          {t}
        </p>
      ))}
      {Array.isArray(section.bullets) && section.bullets.length > 0 && (
        <ul className="space-y-2 rounded-2xl border border-white/10 bg-[#120f1d] p-4 text-sm text-zinc-200">
          {section.bullets.map((b, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9f4ffc]" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      )}
      {codes.map((snippet, ci) => (
        <div key={ci} className="overflow-hidden rounded-2xl border border-white/10 bg-[#09090d]">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#141022] px-4 py-2.5">
            <span className="font-mono text-xs font-semibold text-purple-200">
              Example {codes.length > 1 ? ci + 1 : ''}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => copy(snippet, ci)}
                className="rounded-lg border border-white/15 bg-white/5 px-3 py-1 text-xs text-zinc-200 hover:bg-white/10"
              >
                {copiedKey === ci ? 'Copied' : 'Copy'}
              </button>
              <button
                type="button"
                onClick={() => onOpenCompiler?.(section.preset || defaultPreset, snippet)}
                className="rounded-lg bg-[#7404f5] px-3.5 py-1 text-xs font-semibold text-white hover:bg-[#9f4ffc]"
              >
                Try it Yourself
              </button>
            </div>
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-zinc-100">
            <code>{snippet}</code>
          </pre>
        </div>
      ))}
      {tables.map((tbl, ti) => (
        <div key={ti} className="overflow-x-auto rounded-2xl border border-white/10 bg-[#09090d]">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#151122] text-purple-200">
              <tr>
                {tbl.headers.map((h, i) => (
                  <th key={i} className="px-4 py-3 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {tbl.rows.map((r, ri) => (
                <tr key={ri}>
                  {r.map((c, ci) => (
                    <td
                      key={ci}
                      className={`px-4 py-2.5 ${ci === 0 ? 'font-mono text-white' : 'text-zinc-300'}`}
                    >
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
      {Array.isArray(section.quiz) && section.quiz.length > 0 && (
        <div className="space-y-1.5 rounded-2xl border border-[#9f4ffc]/30 bg-[#140f24] p-4 text-xs text-purple-100">
          <p className="font-semibold uppercase tracking-wider text-purple-300">Quick Quiz</p>
          {section.quiz.map((q, i) => (
            <p key={i} className="leading-relaxed">
              {q}
            </p>
          ))}
        </div>
      )}
      {section.note && (
        <div className="rounded-2xl border border-amber-400/30 bg-[#171214] px-4 py-3 text-xs leading-relaxed text-amber-100">
          <strong className="font-semibold text-amber-300">Note:</strong> {section.note}
        </div>
      )}
    </section>
  )
}

export default function HtmlTutorial({
  activeTopic,
  completedTopics = [],
  onSelectTopic,
  onMarkDone,
  onOpenCompiler,
}) {
  const topics = HTML_TOPICS_DATA
  const doneSet = useMemo(
    () => new Set(Array.isArray(completedTopics) ? completedTopics : []),
    [completedTopics]
  )
  const [query, setQuery] = useState('')
  const [expandedGroups, setExpandedGroups] = useState({})
  const [activeSubtopicId, setActiveSubtopicId] = useState(null)

  const currentIndex = useMemo(() => {
    const idx = topics.findIndex((t) => t.id === activeTopic)
    return idx >= 0 ? idx : 0
  }, [topics, activeTopic])

  const topic = topics[currentIndex]
  const activeSubtopic = topic.subtopics?.length
    ? topic.subtopics.find((s) => s.id === activeSubtopicId) || topic.subtopics[0]
    : null
  const sectionsToRender = activeSubtopic ? activeSubtopic.sections : topic.sections

  const filteredTopics = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return topics
    return topics.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.subtopics?.some((s) => s.title.toLowerCase().includes(q))
    )
  }, [topics, query])

  const completedCount = topics.filter((t) => doneSet.has(t.id)).length
  const progressPct = topics.length ? Math.round((completedCount / topics.length) * 100) : 0
  const isDone = doneSet.has(topic.id)

  const handleParentClick = (item) => {
    onSelectTopic?.(item.id)
    if (item.subtopics?.length) {
      setExpandedGroups((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
      setActiveSubtopicId(item.subtopics[0].id)
    } else {
      setActiveSubtopicId(null)
    }
  }

  const goTo = (idx) => {
    if (idx < 0 || idx >= topics.length) return
    const nextTopic = topics[idx]
    onSelectTopic?.(nextTopic.id)
    setActiveSubtopicId(nextTopic.subtopics?.[0]?.id || null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 lg:grid-cols-[290px_minmax(0,1fr)]">
      <aside className="h-fit rounded-2xl border border-white/10 bg-[#0d0b14] p-4 lg:sticky lg:top-20">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-widest text-purple-300">
            HTML Tutorial
          </h2>
          <span className="font-mono text-xs text-zinc-400">
            {completedCount}/{topics.length}
          </span>
        </div>
        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-[#9f4ffc] transition-all"
            style={{ width: `${progressPct}%` }}
          />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search topics..."
          className="mt-3 w-full rounded-xl border border-white/10 bg-[#151122] px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-[#9f4ffc] focus:outline-none"
        />
        <nav className="mt-3 max-h-[65vh] space-y-1 overflow-y-auto pr-1">
          {filteredTopics.map((item) => {
            const active = item.id === topic.id
            const done = doneSet.has(item.id)
            const hasSubs = Boolean(item.subtopics?.length)
            const isExpanded = Boolean(expandedGroups[item.id] || active)
            return (
              <div key={item.id} className="space-y-1">
                <button
                  type="button"
                  onClick={() => handleParentClick(item)}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs transition ${
                    active
                      ? 'border border-[#9f4ffc]/60 bg-[#7404f5]/25 font-semibold text-white'
                      : 'text-zinc-300 hover:bg-white/5'
                  }`}
                >
                  <span className="truncate">{item.title}</span>
                  <span className="flex shrink-0 items-center gap-1.5">
                    {hasSubs && (
                      <span className="text-[10px] text-purple-300">
                        {isExpanded ? '▾' : '▸'}
                      </span>
                    )}
                    <span className={done ? 'text-emerald-300' : 'text-zinc-600'}>
                      {done ? '✓' : '○'}
                    </span>
                  </span>
                </button>
                {hasSubs && isExpanded && (
                  <div className="ml-3 space-y-1 border-l border-white/10 pl-2.5">
                    {item.subtopics.map((sub) => {
                      const subActive = active && activeSubtopic?.id === sub.id
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => {
                            onSelectTopic?.(item.id)
                            setActiveSubtopicId(sub.id)
                          }}
                          className={`block w-full rounded-lg px-2.5 py-1.5 text-left text-[11px] transition ${
                            subActive
                              ? 'bg-[#9f4ffc]/25 font-semibold text-purple-100'
                              : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-200'
                          }`}
                        >
                          {sub.title}
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </nav>
      </aside>

      <article className="space-y-8 rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_top_right,rgba(159,79,252,0.14),transparent_42%),#0d0b14] p-6 text-zinc-200 sm:p-8">
        <header className="flex flex-wrap items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full border border-[#9f4ffc]/40 bg-[#7404f5]/20 px-3 py-0.5 font-semibold text-purple-200">
                {currentIndex + 1} / {topics.length}
              </span>
              {activeSubtopic && (
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-0.5 text-zinc-300">
                  {activeSubtopic.title}
                </span>
              )}
              {isDone && (
                <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-0.5 font-semibold text-emerald-200">
                  Completed
                </span>
              )}
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {activeSubtopic ? `${topic.title} — ${activeSubtopic.title}` : topic.title}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => onMarkDone?.('html', topic.id)}
            disabled={isDone}
            className="rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-4 py-2 text-xs font-semibold text-emerald-200 transition hover:bg-emerald-500/25 disabled:opacity-60"
          >
            {isDone ? 'Done ✓' : 'Mark Done'}
          </button>
        </header>
        <div className="space-y-8">
          {sectionsToRender.map((section, idx) => (
            <SectionBlock
              key={`${topic.id}-${activeSubtopic?.id || 'main'}-${idx}`}
              section={section}
              topicId={activeSubtopic?.id || topic.id}
              sectionIndex={idx}
              defaultPreset={topic.compilerPreset}
              onOpenCompiler={onOpenCompiler}
            />
          ))}
        </div>
        <footer className="flex items-center justify-between border-t border-white/10 pt-5">
          <button
            type="button"
            onClick={() => goTo(currentIndex - 1)}
            disabled={currentIndex <= 0}
            className="rounded-xl border border-white/10 bg-[#141022] px-4 py-2.5 text-xs font-semibold text-zinc-200 hover:border-white/25 disabled:opacity-40"
          >
            Previous
          </button>
          <button
            type="button"
            onClick={() => goTo(currentIndex + 1)}
            disabled={currentIndex >= topics.length - 1}
            className="rounded-xl bg-[#7404f5] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#9f4ffc] disabled:opacity-40"
          >
            Next
          </button>
        </footer>
      </article>
    </section>
  )
}