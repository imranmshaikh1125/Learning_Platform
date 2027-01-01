import React, { useMemo, useRef, useState } from 'react'

export const HTML_TOPICS_DATA = [
  // =========================================================================
  // 1. HTML Introduction & Basics
  // =========================================================================
  {
    id: 'html-introduction',
    title: '1. HTML Introduction & Basics',
    compilerPreset: 'htmlintro',
    subtopics: [
      {
        id: 'intro-basics',
        title: 'Overview, Document, Structure & History',
        sections: [
          {
            heading: 'What is HTML?',
            paragraphs: [
              'HTML is the standard markup language for creating web pages and defining how content is structured in a browser.',
            ],
            bullets: [
              'HTML stands for Hyper Text Markup Language.',
              'It defines the structural skeleton of a web page.',
              'A document is made up of a series of elements.',
              'Elements tell the browser how to display headings, text, media, and links.',
              'See <a href="#html-elements" class="text-purple-300 underline">HTML Elements</a> and <a href="#html-attributes" class="text-purple-300 underline">HTML Attributes</a> next.',
            ],
          },
          {
            heading: 'A Simple HTML Document',
            code: `<!DOCTYPE html>
<html>
<head>
  <title>Page Title</title>
</head>
<body>
  <h1>My First Heading</h1>
  <p>My first paragraph.</p>
</body>
</html>`,
            note: 'Run this snippet in the live editor and edit &lt;title&gt; and &lt;h1&gt; to test changes.',
          },
          {
            heading: 'Example Explained',
            bullets: [
              '&lt;!DOCTYPE html&gt; declares that this is an HTML5 document.',
              '&lt;html&gt; is the root element of the page.',
              '&lt;head&gt; stores metadata and document setup info.',
              '&lt;title&gt; sets the browser tab or title bar text.',
              '&lt;body&gt; contains all visible content such as headings, paragraphs, images, links, tables, and lists.',
              '&lt;h1&gt; defines a primary heading.',
              '&lt;p&gt; defines a paragraph.',
            ],
          },
          {
            heading: 'Web Browsers',
            paragraphs: [
              'Web browsers such as Chrome, Edge, Firefox, and Safari read HTML documents and render them visually. They do not display raw tags on screen; instead, they use tags to determine layout and formatting.',
            ],
          },
          {
            heading: 'HTML Page Structure',
            paragraphs: [
              'Below is the standard structure of an HTML document:',
            ],
            code: `<html>
  <head>
    <title>Page title</title>
  </head>
  <body>
    <h1>This is a heading</h1>
    <p>This is a paragraph.</p>
    <p>This is another paragraph.</p>
  </body>
</html>`,
            images: [
              {
                src: '/images/html-page-structure.png',
                alt: 'HTML page structure diagram showing head and body sections',
                caption: 'Store this file at public/images/html-page-structure.png',
              },
            ],
            note: 'Content inside &lt;body&gt; appears in the viewport, while &lt;title&gt; appears in the browser tab.',
          },
          {
            heading: 'HTML History',
            paragraphs: [
              'HTML has evolved across several versions since the early days of the Web:',
            ],
            table: {
              headers: ['Year', 'Version'],
              rows: [
                ['1989', 'Tim Berners-Lee invented the World Wide Web'],
                ['1991', 'Tim Berners-Lee invented HTML'],
                ['1993', 'Dave Raggett drafted HTML+'],
                ['1995', 'HTML Working Group defined HTML 2.0'],
                ['1997', 'W3C Recommendation: HTML 3.2'],
                ['1999', 'W3C Recommendation: HTML 4.01'],
                ['2000', 'W3C Recommendation: XHTML 1.0'],
                ['2008', 'WHATWG HTML5 First Public Draft'],
                ['2012', 'WHATWG HTML5 Living Standard'],
                ['2014', 'W3C Recommendation: HTML5'],
                ['2016', 'W3C Candidate Recommendation: HTML 5.1'],
                ['2017', 'W3C Recommendation: HTML 5.1 2nd Edition'],
                ['2017', 'W3C Recommendation: HTML 5.2'],
              ],
            },
            note: 'This course follows current HTML5 conventions.',
          },
        ],
      },
    ],
  },
  // =========================================================================
  // 2. HTML Elements
  // =========================================================================
  {
    id: 'html-elements',
    title: '2. HTML Elements',
    compilerPreset: 'htmlintro',
    subtopics: [
      {
        id: 'elem-overview',
        title: 'Elements, Nesting & Void Tags',
        sections: [
          {
            heading: 'HTML Elements',
            paragraphs: [
              'An HTML element consists of a start tag, content, and an end tag: &lt;tagname&gt;Content goes here...&lt;/tagname&gt;.',
            ],
            code: `<h1>A Heading</h1>
<p>A paragraph.</p>`,
            table: {
              headers: ['Start tag', 'Element content', 'End tag'],
              rows: [
                ['<h1>', 'A Heading', '</h1>'],
                ['<p>', 'A paragraph.', '</p>'],
                ['<br>', 'none', 'none'],
              ],
            },
            note: 'Elements with no content or closing tag (such as &lt;br&gt;) are called empty elements.',
          },
          {
            heading: 'Nested HTML Elements',
            paragraphs: [
              'Elements can contain other elements. Every HTML document is built from nested elements.',
            ],
            code: `<!DOCTYPE html>
<html>
<body>
  <h1>My First Heading</h1>
  <p>My first paragraph.</p>
</body>
</html>`,
          },
          {
            heading: 'Example Explained',
            code: `<body>
  <h1>My First Heading</h1>
  <p>My first paragraph.</p>
</body>`,
            code2: `<h1>My First Heading</h1>
<p>My first paragraph.</p>`,
            bullets: [
              '&lt;html&gt; wraps the full document.',
              '&lt;body&gt; wraps the visible elements.',
              '&lt;h1&gt; defines the main heading.',
              '&lt;p&gt; defines a paragraph.',
            ],
          },
          {
            heading: 'Never Skip the End Tag',
            paragraphs: [
              'Some browsers still render markup when closing tags are omitted, but relying on error recovery can break layout and DOM structure.',
            ],
            code: `<html>
<body>
  <p>This is a paragraph
  <p>This is a paragraph
</body>
</html>`,
            note: 'Always close non-void tags explicitly.',
          },
          {
            heading: 'Empty HTML Elements',
            paragraphs: [
              'Empty elements have no inner content. &lt;br&gt; inserts a line break without a closing tag.',
            ],
            code: `<p>This is a <br> paragraph with a line break.</p>`,
          },
          {
            heading: 'HTML is Not Case Sensitive',
            paragraphs: [
              'Tag names are case-insensitive in HTML (&lt;P&gt; matches &lt;p&gt;), but lowercase is standard for clean code.',
            ],
            note: 'Use lowercase tag names consistently across your project.',
          },
        ],
      },
    ],
  },
  // =========================================================================
  // 3. HTML Attributes
  // =========================================================================
  {
    id: 'html-attributes',
    title: '3. HTML Attributes',
    compilerPreset: 'htmlintro',
    subtopics: [
      {
        id: 'attr-overview',
        title: 'Common Attributes & Rules',
        sections: [
          {
            heading: 'HTML Attributes',
            bullets: [
              'Attributes provide additional metadata or behavior for HTML elements.',
              'They are placed inside the start tag, usually as name="value" pairs.',
            ],
          },
          {
            heading: 'The href Attribute',
            paragraphs: [
              'The &lt;a&gt; tag defines a hyperlink, and href specifies the destination URL. Learn more in the <a href="#html-links" class="text-purple-300 underline">HTML Links</a> section.',
            ],
            code: `<a href="https://example.com" target="_blank" rel="noopener noreferrer">Visit Example</a>`,
          },
          {
            heading: 'The src Attribute',
            paragraphs: [
              'The &lt;img&gt; tag embeds an image using src. Place local assets in public/images/ so /images/... works in production.',
            ],
            code: `<img src="/images/img_girl.jpg" alt="Girl in a jacket">`,
            bullets: [
              '<strong>Absolute URL:</strong> External full URL (for example, https://example.com/images/img_girl.jpg).',
              '<strong>Relative URL:</strong> Local path relative to your site root (for example, /images/img_girl.jpg), which stays valid across domain changes.',
            ],
          },
          {
            heading: 'The width and height Attributes',
            paragraphs: [
              'Declaring width and height in pixels reserves layout space before the image loads.',
            ],
            code: `<img src="/images/img_girl.jpg" alt="Girl in a jacket" width="500" height="600">`,
          },
          {
            heading: 'The alt Attribute',
            paragraphs: [
              'The alt attribute provides fallback text for screen readers and broken image loads.',
            ],
            code: `<img src="/images/img_girl.jpg" alt="Girl with a jacket">`,
            code2: `<img src="/images/img_typo.jpg" alt="Fallback demo when file is missing">`,
          },
          {
            heading: 'The style Attribute',
            paragraphs: [
              'Use style for inline CSS declarations such as color, font size, and alignment.',
            ],
            code: `<p style="color:red;">This is a red paragraph.</p>`,
          },
          {
            heading: 'The lang Attribute',
            paragraphs: [
              'Declare the document language on &lt;html&gt; to help browsers, search engines, and assistive tools.',
            ],
            code: `<!DOCTYPE html>
<html lang="en">
<body>
  <p>English document</p>
</body>
</html>`,
            code2: `<!DOCTYPE html>
<html lang="en-US">
<body>
  <p>US English document</p>
</body>
</html>`,
          },
          {
            heading: 'The title Attribute',
            paragraphs: [
              'The title attribute displays tooltip text on hover.',
            ],
            code: `<p title="I'm a tooltip">Hover over this paragraph.</p>`,
          },
          {
            heading: 'Lowercase, Quotes & Summary',
            paragraphs: [
              'Keep attribute names lowercase and wrap values in quotes—especially when values contain spaces.',
            ],
            code: `<a href="https://example.com/html/">Visit HTML tutorial</a>`,
            code2: `<p title='John "ShotGun" Nelson'>Quoted attribute example</p>`,
            bullets: [
              'All HTML elements can accept attributes.',
              'href sets the link destination.',
              'src sets the image path.',
              'width and height define pixel dimensions.',
              'alt provides alternative text.',
              'style applies inline CSS.',
              'lang declares document language.',
              'title defines hover tooltip text.',
            ],
          },
        ],
      },
    ],
  },
  // =========================================================================
  // 4. HTML Headings & Paragraphs
  // =========================================================================
  {
    id: 'html-headings-paragraphs',
    title: '4. HTML Headings & Paragraphs',
    compilerPreset: 'htmlintro',
    subtopics: [
      {
        id: 'heading-basics',
        title: 'Headings (h1 to h6)',
        sections: [
          {
            heading: 'Why Do We Need Headings?',
            paragraphs: [
              'Think of a webpage like a book. A book has a title, chapters, and smaller topics inside each chapter. Headings do the same job on a webpage: they tell the reader what the next part is about.',
              'In HTML, headings are written with the &lt;h1&gt; to &lt;h6&gt; tags. The number shows the level. &lt;h1&gt; is the top-level title, and &lt;h6&gt; is the deepest sub-level.',
            ],
            code: `<h1>Masala Chai Recipe</h1>
<h2>Ingredients</h2>
<h2>Steps</h2>
<h3>Preparing the Spices</h3>
<h3>Boiling the Milk</h3>`,
            note: 'Browsers add a little space above and below each heading so that sections are easy to tell apart.',
          },
          {
            heading: 'Heading Levels at a Glance',
            table: {
              headers: ['Tag', 'Typical use'],
              rows: [
                ['<h1>', 'The main title of the whole page'],
                ['<h2>', 'Major sections under the main title'],
                ['<h3>', 'Sub-sections inside a section'],
                ['<h4>', 'Smaller points inside a sub-section'],
                ['<h5>', 'Fine-grained labels, rarely needed'],
                ['<h6>', 'The deepest level, for very detailed notes'],
              ],
            },
            note: 'Keep the levels in order. Jumping from &lt;h1&gt; straight to &lt;h4&gt; makes the structure confusing for readers and screen reader users.',
          },
          {
            heading: 'Building a Clear Outline',
            paragraphs: [
              'Before writing a page, sketch its outline first. Each heading level should match one level of that outline. Here is a course page for a Python beginner program:',
            ],
            code: `<h1>Python for Beginners</h1>
<h2>Module 1: Getting Started</h2>
<h3>Installing Python</h3>
<h3>Your First Program</h3>
<h2>Module 2: Variables and Data</h2>
<h3>Numbers and Strings</h3>
<h4>Converting Between Types</h4>`,
            bullets: [
              'Search engines use headings to understand what a page covers.',
              'Readers scan headings first, then decide which part to read in full.',
              'Screen reader users jump from heading to heading to move around quickly.',
            ],
            note: 'Keep one &lt;h1&gt; for the main title. Other sections should use &lt;h2&gt; and below.',
          },
          {
            heading: 'Headings Are for Structure, Not Looks',
            paragraphs: [
              'A common beginner mistake is choosing a heading level because the text looks the right size. Heading tags describe meaning. If you only want text to look bigger, bolder, or smaller, use CSS, or use a tag such as &lt;strong&gt; for emphasis.',
            ],
            code: `<!-- Wrong: a heading used only to make text small -->
<h4>Free shipping on orders above Rs. 499</h4>`,
            code2: `<!-- Better: a paragraph with emphasis -->
<p><strong>Free shipping</strong> on orders above Rs. 499.</p>`,
            note: 'Ask yourself: "Does this text start a new section?" If yes, use a heading. If not, use a paragraph.',
          },
          {
            heading: 'Changing Heading Size with CSS',
            paragraphs: [
              'Every heading level has a default size in the browser. You can override it with the style attribute and the CSS font-size property. The element stays a heading in meaning. Only its look changes.',
            ],
            code: `<h2 style="font-size:36px; color:#7404f5;">Welcome to My Portfolio</h2>`,
            note: 'Changing the size does not change how important the heading is to search engines or screen readers.',
          },
          {
            heading: 'Quick Check',
            quiz: [
              'Q1. Which heading tag should appear only once on a page?',
              'Q2. Why is <h4> a poor choice for making small text look tiny?',
              'Q3. What does the number in <h2> tell the browser and the reader?',
            ],
          },
        ],
      },
      {
        id: 'paragraph-basics',
        title: 'Paragraphs & Extra Spaces',
        sections: [
          {
            heading: 'What Is a Paragraph?',
            paragraphs: [
              'A paragraph is a group of related sentences. In HTML, the &lt;p&gt; tag marks where one paragraph begins and ends.',
              'Each paragraph starts on a new line and takes the full width of its container. Browsers also leave a small gap above and below it.',
            ],
            code: `<p>Our cafe serves fresh filter coffee from 7 AM to 11 PM.</p>
<p>Every cup is brewed in small batches, so the taste stays consistent.</p>`,
          },
          {
            heading: 'Why Browsers Ignore Extra Spaces',
            paragraphs: [
              'When you indent or break lines in your code to keep it readable, the browser does not show those extra gaps. It treats any run of spaces, tabs, or line breaks as a single space. This keeps the layout flexible, so the same page fits a phone, a laptop, or a wide monitor.',
            ],
            code: `<p>
        Hello,      my name
        is   Ananya.
        I   love    painting.
</p>`,
            bullets: [
              'What you type: Hello, my name (new line) is Ananya. (new line) I love painting.',
              'What the browser shows: Hello, my name is Ananya. I love painting.',
            ],
            note: 'Need to keep the spacing exactly as typed? Use the &lt;pre&gt; tag, covered in the last subtopic.',
          },
          {
            heading: 'Empty Paragraphs Are Not Spacers',
            paragraphs: [
              'Some beginners add empty &lt;p&gt;&lt;/p&gt; tags or several &lt;br&gt; tags just to push content down. This makes the code messy and breaks when the layout changes. Use CSS margin or padding for spacing instead.',
            ],
            code: `<!-- Avoid -->
<p></p>
<p></p>
<p>Contact us today.</p>`,
            code2: `<!-- Better: control the spacing with CSS -->
<p style="margin-top:40px;">Contact us today.</p>`,
          },
          {
            heading: 'Block and Container Tags',
            paragraphs: [
              'Paragraphs are one type of block element. The table below compares paragraphs with the containers you will use often while building pages.',
            ],
            table: {
              headers: ['Tag', 'Purpose'],
              rows: [
                ['<p>', 'Groups a block of text into one paragraph'],
                ['<div>', 'A generic container for grouping and layout, with no default spacing'],
                ['<span>', 'A small inline container for part of a line of text'],
              ],
            },
            note: 'Use &lt;p&gt; for real paragraphs of text. Use &lt;div&gt; when you only need a box to group other elements.',
          },
          {
            heading: 'Quick Check',
            quiz: [
              'Q1. Why does an indented paragraph look the same as a non-indented one in the browser?',
              'Q2. What is a better way to add vertical space than inserting empty <p> tags?',
            ],
          },
        ],
      },
      {
        id: 'breaks-rules',
        title: 'Line Breaks, Dividers & Preformatted Text',
        sections: [
          {
            heading: 'Line Breaks with br',
            paragraphs: [
              'The &lt;br&gt; tag moves the text to the next line without starting a new paragraph. It is useful when the lines belong together, such as a postal address or a short list of details.',
            ],
            code: `<p>
  Ravi Kumar<br>
  221 Park Street<br>
  Kolkata 700016<br>
  India
</p>`,
            note: '&lt;br&gt; is an empty element. It has no closing tag, and it should not be used to create gaps between paragraphs.',
          },
          {
            heading: 'When to Use br or a New Paragraph',
            paragraphs: [
              'Ask yourself whether the lines are one idea or separate ideas. Lines that belong to one idea use &lt;br&gt;. Separate ideas should each get their own &lt;p&gt;.',
            ],
            code: `<p>
  The morning light arrives<br>
  Soft on the sleeping hills<br>
  A bird begins its song
</p>
<p>
  Then the whole valley wakes up<br>
  And the day has begun
</p>`,
          },
          {
            heading: 'Keeping Text Exactly as Written with pre',
            paragraphs: [
              'The &lt;pre&gt; tag keeps text exactly as you typed it. Spaces, tabs, and line breaks are all shown. The text uses a monospace font, which is why this tag is common for code, terminal output, and text-based tables.',
            ],
            code: `<pre>
Subject        Day       Time
Mathematics    Monday    9:00 AM
Chemistry      Tuesday   11:30 AM
English        Friday    2:00 PM
</pre>`,
            note: 'Text inside &lt;pre&gt; does not wrap by default, so very long lines may need horizontal scrolling.',
          },
          {
            heading: 'Dividing Content with hr',
            paragraphs: [
              'The &lt;hr&gt; tag marks a thematic break, which means the topic changes. Browsers usually show it as a thin horizontal line. Use it between clearly different sections, not just for decoration.',
            ],
            code: `<h2>Weekly Newsletter</h2>
<p>Welcome back! Here is what happened this week.</p>
<hr>
<h2>Upcoming Events</h2>
<p>Join us on Saturday for a community clean-up drive.</p>
<hr>
<h2>Thank You</h2>
<p>See you next week.</p>`,
          },
          {
            heading: 'Quick Reference',
            table: {
              headers: ['Tag', 'Purpose'],
              rows: [
                ['<br>', 'Starts a new line inside the same paragraph'],
                ['<hr>', 'Marks a change of topic with a divider line'],
                ['<pre>', 'Shows text exactly as written, with spaces and line breaks'],
              ],
            },
            quiz: [
              'Q1. Which tag would you use to keep the exact spacing of a timetable?',
              'Q2. Why should <br> not be used to create the gap between two paragraphs?',
              'Q3. Is <hr> an empty element?',
            ],
            note: 'For the full list of HTML tags, check the MDN Web Docs element index.',
          },
        ],
      },
    ],
  },
  // =========================================================================
  // 5. HTML Formatting & Comments
  // =========================================================================
  {
    id: 'html-formatting-comments',
    title: '5. HTML Formatting & Comments',
    compilerPreset: 'htmlintro',
    subtopics: [
      {
        id: 'text-emphasis',
        title: 'Bold, Strong, Italic & Emphasis',
        sections: [
          {
            heading: 'Why Formatting Tags Exist',
            paragraphs: [
              'Formatting tags change how text looks or how it is understood. Some tags only change the look. Others also tell the browser and screen readers that the words carry extra meaning.',
              'Knowing the difference helps you pick the right tag, instead of choosing one only because it looks the way you want.',
            ],
            code: `<p>Monsoon Diaries is a gentle story about a family in Pune.</p>
<p><strong>Important:</strong> The cinema opens at 4 PM on weekdays.</p>`,
          },
          {
            heading: 'Bold with b and strong',
            paragraphs: [
              'The &lt;b&gt; tag makes text bold without adding any extra importance. It suits product names in a review or keywords in a summary.',
              'The &lt;strong&gt; tag marks text that is important, such as a warning or a deadline. Browsers show it in bold by default, but the main point is its meaning.',
            ],
            code: `<p>In this review, <b>Monsoon Diaries</b> gets four stars for its music.</p>
<p><strong>Warning:</strong> Do not share your one-time password with anyone.</p>`,
            note: 'Use &lt;strong&gt; only for real importance. Do not use it just to make text look heavy.',
          },
          {
            heading: 'Italic with i and em',
            paragraphs: [
              'The &lt;i&gt; tag sets text in italic for a different voice or mood. Typical uses are foreign words, scientific names, ship names, and a character\'s thoughts.',
              'The &lt;em&gt; tag adds stress to a word. Stress can change the meaning of a whole sentence, and screen readers often read emphasized words with extra weight.',
            ],
            code: `<p>The Latin phrase <i>carpe diem</i> means "seize the day".</p>
<p>I did <em>not</em> take your money. Someone else did.</p>`,
            note: 'Read the second example with the stress on different words. The meaning changes each time, and that is exactly what &lt;em&gt; communicates.',
          },
          {
            heading: 'Choosing the Right Tag',
            table: {
              headers: ['Tag', 'Meaning it adds', 'Typical use'],
              rows: [
                ['<b>', 'None, only a bold look', 'Product names, keywords in a summary'],
                ['<strong>', 'Strong importance', 'Warnings, deadlines, key facts'],
                ['<i>', 'Alternate voice or mood', 'Foreign words, scientific names, thoughts'],
                ['<em>', 'Stress on a word', 'Changing where emphasis falls in a sentence'],
              ],
            },
            quiz: [
              'Q1. Which tag fits a safety warning better: <b> or <strong>?',
              'Q2. Why is "carpe diem" a better fit for <i> than for <em>?',
            ],
          },
        ],
      },
      {
        id: 'text-markers',
        title: 'Mark, Small, Del, Ins, Sub & Sup',
        sections: [
          {
            heading: 'Highlighting with mark',
            paragraphs: [
              'The &lt;mark&gt; tag highlights text that matters to the reader right now. A common example is a search match, or a key phrase in your own study notes.',
            ],
            code: `<p>Search results for "monsoon": <mark>monsoon</mark> sale starts Monday.</p>
<p>Revision note: remember the <mark>three laws of motion</mark> for tomorrow's test.</p>`,
            note: 'Highlighting is about relevance to the reader at that moment. It is different from &lt;strong&gt;, which marks lasting importance.',
          },
          {
            heading: 'Fine Print with small',
            paragraphs: [
              'The &lt;small&gt; tag is used for side comments and fine print, such as copyright lines, disclaimers, or terms. It is not a way to make headings smaller.',
            ],
            code: `<footer>
  <p>Shop open from 10 AM to 9 PM.</p>
  <small>Prices include GST. Offer valid till stock lasts.</small>
</footer>`,
          },
          {
            heading: 'Showing Changes with del and ins',
            paragraphs: [
              'The &lt;del&gt; tag marks text that has been removed. Browsers usually strike it through. The &lt;ins&gt; tag marks text that has been added, and browsers usually underline it.',
              'Both tags can take a datetime attribute to record when the change was made. This is useful for price updates, edited documents, and schedule changes.',
            ],
            code: `<p>Gym membership: <del>Rs. 1,200</del> <ins>Rs. 999</ins> per month.</p>
<p>Meeting moved from <del datetime="2025-01-08">Monday</del> <ins datetime="2025-01-08">Wednesday</ins>.</p>`,
            note: 'The strike-through and underline are default styles. You can change them with CSS, but the tags still carry the meaning of removed and added text.',
          },
          {
            heading: 'Chemistry and Math with sub and sup',
            paragraphs: [
              'The &lt;sub&gt; tag places text slightly below the normal line. It is used in chemical formulas such as H&lt;sub&gt;2&lt;/sub&gt;O.',
              'The &lt;sup&gt; tag places text slightly above the line. It is used for powers, such as 5&lt;sup&gt;2&lt;/sup&gt;, and for footnote markers.',
            ],
            code: `<p>Water is H<sub>2</sub>O and table salt is NaCl.</p>
<p>The area of a square with side 5 is 5<sup>2</sup> = 25.</p>
<p>The offer was confirmed by the bank<sup>1</sup>.</p>`,
          },
          {
            heading: 'Combining Formatting Tags',
            paragraphs: [
              'You can nest formatting tags inside each other. Make sure they close in the reverse order they were opened.',
            ],
            code: `<p><strong><em>Do not</em></strong> leave the oven on overnight.</p>
<p>Price: <del>Rs. 500</del> <ins><strong>Rs. 350</strong></ins></p>`,
            note: 'Correct nesting looks like &lt;strong&gt;&lt;em&gt;text&lt;/em&gt;&lt;/strong&gt;. Overlapping tags such as &lt;strong&gt;&lt;em&gt;text&lt;/strong&gt;&lt;/em&gt; are invalid.',
          },
          {
            heading: 'Quick Reference',
            table: {
              headers: ['Tag', 'Purpose'],
              rows: [
                ['<mark>', 'Highlights text that is relevant right now'],
                ['<small>', 'Side comments and fine print'],
                ['<del>', 'Text that has been removed'],
                ['<ins>', 'Text that has been added'],
                ['<sub>', 'Subscript text, placed below the baseline'],
                ['<sup>', 'Superscript text, placed above the baseline'],
              ],
            },
            quiz: [
              'Q1. Which tag would you use to show a revised price along with the old one?',
              'Q2. What is the difference between <mark> and <strong>?',
              'Q3. Which tag is correct for writing the formula for water, H2O?',
            ],
          },
        ],
      },
      {
        id: 'html-comments',
        title: 'HTML Comments',
        sections: [
          {
            heading: 'What Is a Comment?',
            paragraphs: [
              'A comment is a note written inside your HTML code for developers. The browser ignores it, so it never appears on the page.',
              'Comments are useful for explaining why something is written a certain way, or for leaving a reminder for your team.',
            ],
            code: `<!-- Navigation bar: update these links when a new page is added -->
<nav>
  <a href="/">Home</a>
</nav>`,
          },
          {
            heading: 'Comment Syntax',
            paragraphs: [
              'A comment starts with &lt;!-- and ends with --&gt;. The exclamation mark belongs only to the opening part. Everything between the two markers is ignored by the browser.',
              'A comment can span several lines.',
            ],
            code: `<!-- This is a single-line comment -->
<p>This paragraph is visible on the page.</p>`,
            code2: `<!--
  This is a multi-line comment.
  Use it for longer notes about a section.
-->
<p>This paragraph is also visible.</p>`,
          },
          {
            heading: 'Comments Are Not Private',
            paragraphs: [
              'Anyone who visits your page can read your comments. Right-click the page and choose View Page Source, or open the browser DevTools, and every comment is there.',
              'Never write passwords, API keys, or personal details inside a comment.',
            ],
            note: 'Treat every comment as public text. Write it as if the visitor will read it.',
          },
          {
            heading: 'Hiding a Section with Comments',
            paragraphs: [
              'You can temporarily disable part of a page by wrapping it in comment markers. This is handy while testing, because you can bring the section back by removing the markers.',
            ],
            code: `<p>Welcome to our bakery.</p>
<!--
<div class="festival-banner">
  Diwali sweets are now available!
</div>
-->
<p>Fresh bread is baked every morning.</p>`,
            note: 'Comments cannot be nested inside one another. If a block already contains a comment, remove the inner comment before wrapping the block.',
          },
          {
            heading: 'Inline Comments and Debugging',
            paragraphs: [
              'A comment can also sit in the middle of a line. This lets you disable one word or one phrase while you test.',
              'When a layout breaks and you cannot find the cause, comment out one element at a time. The moment the page looks right again, you have found the element that is causing the problem.',
            ],
            code: `<p>Our store is open <!-- TODO: confirm holiday hours --> every day.</p>
<!-- <img src="/images/banner.jpg" alt="Store banner"> -->`,
          },
          {
            heading: 'Comment Styles That Help Teams',
            paragraphs: [
              'Many teams follow a shared pattern for comments so that notes are easy to search. Here are a few common ones:',
            ],
            table: {
              headers: ['Comment type', 'Example'],
              rows: [
                ['TODO', '<!-- TODO: add alt text to the logo -->'],
                ['FIXME', '<!-- FIXME: menu overlaps on small phones -->'],
                ['Section label', '<!-- ===== Footer starts here ===== -->'],
                ['Explanation', '<!-- Table layout kept for old email clients -->'],
              ],
            },
            quiz: [
              'Q1. Will a comment appear on the rendered web page? Why or why not?',
              'Q2. What is wrong with writing <!-- admin password: 1234 --> in your code?',
              'Q3. Can you place a comment in the middle of a sentence?',
            ],
            note: 'Remove finished TODO and FIXME comments before you publish the site, or move them to your project tracker.',
          },
        ],
      },
    ],
  },
  // =========================================================================
  // 6. HTML Colors
  // =========================================================================
  {
    id: 'html-colors',
    title: '6. HTML Colors',
    compilerPreset: 'htmlintro',
    subtopics: [
      {
        id: 'color-basics',
        title: 'Color Names, Background, Text & Border',
        sections: [
          {
            heading: 'How Colors Work on a Webpage',
            paragraphs: [
              'Colors are applied with CSS. While learning, you can write that CSS directly on an element using the style attribute.',
              'The same color can be written in several ways. A name is quick to remember, while RGB, HEX, and HSL let you choose an exact shade.',
            ],
            table: {
              headers: ['Format', 'Sample', 'Good for'],
              rows: [
                ['Name', 'teal', 'Quick demos and practice'],
                ['RGB', 'rgb(15, 118, 110)', 'Mixing red, green, and blue light'],
                ['HEX', '#0f766e', 'Copying colors from design tools'],
                ['HSL', 'hsl(175, 77%, 26%)', 'Creating lighter or darker shades'],
              ],
            },
          },
          {
            heading: 'Using Color Names',
            paragraphs: [
              'CSS has more than 140 named colors. You write the name as the value, with no symbols or numbers.',
            ],
            code: `<p style="color:crimson;">Chilli: very spicy</p>
<p style="color:darkgoldenrod;">Turmeric: warm and earthy</p>
<p style="color:seagreen;">Coriander: fresh and light</p>`,
            note: 'Color names are not case sensitive, so SeaGreen and seagreen give the same result.',
          },
          {
            heading: 'Background and Text Color',
            paragraphs: [
              'The background-color property fills the area behind an element. The color property changes its text. Set them together so the text stays easy to read.',
            ],
            code: `<div style="background-color:midnightblue; color:white; padding:20px;">
  <h2>Night Sky Camp</h2>
  <p>Bring a blanket and enjoy the stars with us.</p>
</div>`,
            code2: `<p style="background-color:honeydew; color:darkgreen; padding:12px;">
  Your train ticket is confirmed.
</p>`,
          },
          {
            heading: 'Border Color',
            paragraphs: [
              'The border shorthand usually takes a width, a line style, and a color. You can also color just one side, which works well for message boxes.',
            ],
            code: `<div style="border:2px dashed darkorange; padding:12px;">
  Coupon code: CHAI20
</div>`,
            code2: `<p style="border-left:5px solid firebrick; padding:12px;">
  Payment failed. Please check your card details.
</p>`,
            note: 'Do not skip the line style. Without solid, dashed, or another visible style, the border will not appear.',
          },
          {
            heading: 'Keep Text Readable',
            paragraphs: [
              'Pale text on a pale background is hard to read, especially on a phone in sunlight. Strong contrast helps everyone, including people with low vision.',
            ],
            code: `<!-- Hard to read -->
<p style="background-color:white; color:lightgray;">Exam starts at 10 AM</p>`,
            code2: `<!-- Easy to read -->
<p style="background-color:white; color:darkslategray;">Exam starts at 10 AM</p>`,
            bullets: [
              'Aim for a contrast ratio of at least 4.5:1 for normal text.',
              'Do not rely on color alone. Add words such as "Error" or "Success" too.',
            ],
            quiz: [
              'Q1. Which property changes text color, and which one fills the background?',
              'Q2. Why might a border not appear even after you set its color?',
            ],
          },
        ],
      },
      {
        id: 'color-rgb',
        title: 'RGB & RGBA',
        sections: [
          {
            heading: 'Mixing Light with RGB',
            paragraphs: [
              'Screens create colors by mixing red, green, and blue light. In rgb(red, green, blue), each value usually runs from 0 (off) to 255 (full strength).',
              'With 256 levels per channel, you get 16,777,216 possible combinations.',
            ],
            table: {
              headers: ['Value', 'Result', 'Why'],
              rows: [
                ['rgb(0, 0, 0)', 'Black', 'All lights are off'],
                ['rgb(255, 255, 255)', 'White', 'All lights are at full strength'],
                ['rgb(255, 255, 0)', 'Yellow', 'Red and green light combine'],
                ['rgb(0, 255, 255)', 'Cyan', 'Green and blue light combine'],
              ],
            },
          },
          {
            heading: 'RGB in a Real Design',
            code: `<div style="background-color:rgb(255, 244, 230); color:rgb(92, 45, 20); padding:20px;">
  <h2>Mitti Pottery Studio</h2>
  <p>Handmade clay cups, shaped and fired in Jaipur.</p>
</div>`,
          },
          {
            heading: 'Making Grays',
            paragraphs: [
              'When red, green, and blue are equal, no color dominates and you get a neutral gray. Lower numbers are darker, and higher numbers are lighter.',
            ],
            code: `<div style="background-color:rgb(245, 245, 245); padding:16px;">
  <h3 style="color:rgb(35, 35, 35);">Order #2048</h3>
  <p style="color:rgb(85, 85, 85);">Expected delivery: Thursday</p>
</div>`,
          },
          {
            heading: 'Transparency with RGBA',
            paragraphs: [
              'RGBA adds a fourth value called alpha. It controls opacity: 0 is fully transparent, 0.5 is half transparent, and 1 is fully opaque.',
            ],
            code: `<div style="background:linear-gradient(to right, orange, purple); padding:30px;">
  <p style="background-color:rgba(0, 0, 0, 0.65); color:white; padding:16px;">
    Sunset boat ride, 5:30 PM
  </p>
</div>`,
            note: 'An RGBA background only makes the background transparent. The CSS opacity property fades the whole element, including its text.',
          },
          {
            heading: 'Try It: RGB Mixer',
            paragraphs: [
              'Move the sliders to see how each channel affects the final color.',
            ],
            code: `<div id="preview" style="height:100px; border:1px solid gray;"></div>
<p id="value"></p>
<label>Red <input id="r" type="range" min="0" max="255" value="40"></label><br>
<label>Green <input id="g" type="range" min="0" max="255" value="140"></label><br>
<label>Blue <input id="b" type="range" min="0" max="255" value="120"></label>
<script>
  const sliders = ['r', 'g', 'b'].map((id) => document.getElementById(id));
  function updateColor() {
    const values = sliders.map((slider) => slider.value);
    const color = 'rgb(' + values.join(', ') + ')';
    document.getElementById('preview').style.backgroundColor = color;
    document.getElementById('value').textContent = color;
  }
  sliders.forEach((slider) => slider.addEventListener('input', updateColor));
  updateColor();
</script>`,
            quiz: [
              'Q1. What kind of color do you get from rgb(120, 120, 120)?',
              'Q2. What does an alpha value of 0 mean?',
            ],
          },
        ],
      },
      {
        id: 'color-hex',
        title: 'HEX & HEXA',
        sections: [
          {
            heading: 'Reading a HEX Code',
            paragraphs: [
              'A HEX color holds the same red, green, and blue values as RGB, written in base 16. Its pattern is #RRGGBB, with two characters for each channel.',
              'Hexadecimal digits run from 0 to 9, then A to F. The lowest pair is 00 (0), and the highest is FF (255).',
            ],
            table: {
              headers: ['Part of #0f766e', 'Channel', 'Decimal value'],
              rows: [
                ['0f', 'Red', '15'],
                ['76', 'Green', '118'],
                ['6e', 'Blue', '110'],
              ],
            },
            note: 'To convert a pair, multiply the first digit by 16 and add the second. For 76, that is 7 × 16 + 6 = 118.',
          },
          {
            heading: 'HEX in a Real Design',
            code: `<div style="background-color:#0f766e; color:#ffffff; padding:20px;">
  <h2>GreenCart</h2>
  <p>Farm vegetables delivered before breakfast.</p>
</div>`,
          },
          {
            heading: 'Short HEX Codes',
            paragraphs: [
              'If both characters match in every pair, you can shorten the code to three characters. The browser doubles each one.',
            ],
            table: {
              headers: ['Short', 'Full'],
              rows: [
                ['#fff', '#ffffff'],
                ['#333', '#333333'],
                ['#f80', '#ff8800'],
              ],
            },
            note: '#0f766e cannot be shortened because the characters in its pairs do not match.',
          },
          {
            heading: 'HEX Grays',
            paragraphs: [
              'Repeat the same pair three times to make a gray. This gives you simple shades for text, borders, and backgrounds.',
            ],
            code: `<div style="background-color:#fafafa; border:1px solid #d4d4d4; padding:16px;">
  <strong style="color:#262626;">Library Notice</strong>
  <p style="color:#525252;">Return borrowed books by Friday.</p>
</div>`,
          },
          {
            heading: 'Adding Transparency to HEX',
            paragraphs: [
              'Add two more characters to set the alpha: #RRGGBBAA. Here, 00 is fully transparent and FF is fully opaque.',
            ],
            code: `<p style="background-color:#0f766e1a; color:#134e4a; padding:12px;">
  You saved Rs. 80 on this order.
</p>`,
            table: {
              headers: ['Opacity', 'HEX alpha'],
              rows: [
                ['100%', 'FF'],
                ['75%', 'BF (approx.)'],
                ['50%', '80 (approx.)'],
                ['25%', '40 (approx.)'],
                ['10%', '1A (approx.)'],
                ['0%', '00'],
              ],
            },
            quiz: [
              'Q1. Which channel does the middle pair in #RRGGBB control?',
              'Q2. What is the full form of #0af?',
            ],
          },
        ],
      },
      {
        id: 'color-hsl',
        title: 'HSL & HSLA',
        sections: [
          {
            heading: 'Understanding HSL',
            paragraphs: [
              'HSL describes a color using hue, saturation, and lightness. Many people find it easier to adjust by hand than RGB or HEX.',
            ],
            bullets: [
              '<strong>Hue:</strong> the position on the color wheel. 0 is red, 120 is green, 240 is blue, and 360 returns to red.',
              '<strong>Saturation:</strong> the color strength. 0% is gray, and 100% is the most vivid.',
              '<strong>Lightness:</strong> 0% is black, and 100% is white.',
            ],
            code: `<p style="color:hsl(280, 60%, 35%);">Lavender soap, made in small batches.</p>`,
          },
          {
            heading: 'Changing Saturation',
            paragraphs: [
              'Keep the hue and lightness fixed, then lower the saturation. The color slowly loses its strength and moves toward gray.',
            ],
            code: `<div style="background-color:hsl(210, 90%, 40%); color:white; padding:12px;">Vivid blue</div>
<div style="background-color:hsl(210, 45%, 40%); color:white; padding:12px;">Muted blue</div>
<div style="background-color:hsl(210, 0%, 40%); color:white; padding:12px;">Gray</div>`,
          },
          {
            heading: 'Build a Palette with Lightness',
            paragraphs: [
              'Change only the lightness to create matching shades. You can use a light shade for the background, a medium one for the border, and a dark one for the text.',
            ],
            code: `<div style="background-color:hsl(150, 50%, 94%); border:2px solid hsl(150, 50%, 45%); color:hsl(150, 50%, 18%); padding:16px;">
  <h3>Plant Care Tip</h3>
  <p>Water your tulsi in the morning, when the soil feels dry.</p>
</div>`,
          },
          {
            heading: 'Grays with HSL',
            paragraphs: [
              'Set the saturation to 0% and adjust the lightness. The hue no longer matters because no color is left.',
            ],
            code: `<div style="background-color:hsl(0, 0%, 15%); color:hsl(0, 0%, 92%); padding:16px;">
  Dark mode is on
</div>`,
          },
          {
            heading: 'Transparency with HSLA',
            paragraphs: [
              'HSLA adds an alpha value from 0 to 1. The color stays the same while more or less of the background shows through.',
            ],
            code: `<div style="background:linear-gradient(to right, gold, deeppink); padding:24px;">
  <div style="background-color:hsla(0, 0%, 100%, 0.85); color:hsl(330, 60%, 25%); padding:16px;">
    Holi Music Night: entry from 6 PM
  </div>
</div>`,
            note: 'Modern CSS also accepts alpha inside rgb() and hsl(), such as hsl(330 60% 25% / 0.5). The rgba() and hsla() forms still work.',
          },
          {
            heading: 'Quick Check',
            quiz: [
              'Q1. Which HSL value would you change to make a color darker?',
              'Q2. Why does hue have no visible effect when saturation is 0%?',
              'Q3. Which format would you choose to build a palette of matching shades, and why?',
            ],
          },
        ],
      },
    ],
  },
  // =========================================================================
  // 7. HTML Links & Images
  // =========================================================================
  {
    id: 7,
    title: '7. HTML Links & Images',
    compilerPreset: 'htmlintro',
    subtopics: [
      {
        id: 'link-basics',
        title: 'HTML Links',
        sections: [
          {
            heading: 'Creating a link with the a tag',
            paragraphs: [
              'A link lets the visitor move from one page to another with a single click. In HTML, links are made with the <a> (anchor) tag.',
              'The href attribute holds the address the browser should open. The text between the opening and closing tags is what the visitor clicks.',
            ],
            code: `<p>
  <a href="/about">Read our story</a>
</p>
<p>
  <a href="/courses">See the courses we offer</a>
</p>`,
            bullets: [
              '<a> is the opening and closing tag',
              'href tells the browser where to go',
              'The text between the tags is the clickable part',
            ],
            note: 'Click karke try karo. /about aur /courses aapki site ke pages naye tab me khulenge.',
          },
          {
            heading: 'Links to your own pages',
            paragraphs: [
              'Links to pages inside your own site usually start with a slash (/). The slash means "start from the site root", so /contact always points to the contact page, no matter which page the visitor is on.',
            ],
            code: `<p>
  Have a question? <a href="/contact">Contact our team</a>
  or check our <a href="/courses">course list</a>.
</p>`,
            bullets: [
              '/about opens the About page',
              '/courses opens the Courses page',
              '/contact opens the Contact page',
            ],
          },
          {
            heading: 'Default link colors',
            paragraphs: [
              'Browsers show links in a default color so the visitor can spot them. The color also tells the visitor whether they have already opened that link.',
            ],
            table: {
              headers: ['Link state', 'Default color'],
              rows: [
                ['Not visited yet', 'Blue'],
                ['Already visited', 'Purple'],
                ['While clicking', 'Red'],
              ],
            },
            note: 'Ye colors browser ke hisaab se thoda alag ho sakte hain. CSS se inhe badal sakte ho, jo next subtopic me dikhaya gaya hai.',
            quiz: {
              question: 'Which attribute stores the address of a link?',
              options: ['src', 'link', 'href', 'url'],
              answer: 2,
            },
          },
        ],
      },
      {
        id: 'link-targets-paths',
        title: 'Link Targets & Paths',
        sections: [
          {
            heading: 'Opening a link in a new tab',
            paragraphs: [
              'By default, a link opens in the same tab. Add target="_blank" to open it in a new tab. Wikipedia, MDN and GitHub links are good examples to try this with.',
            ],
            code: `<a href="https://en.wikipedia.org/wiki/Tea" target="_blank" rel="noopener noreferrer">
  Read about tea on Wikipedia
</a>`,
            note: 'rel="noopener noreferrer" ko target="_blank" ke saath likhna achha practice hai. Isse naya tab purane page ko control nahi kar pata.',
          },
          {
            heading: 'Target values',
            paragraphs: [
              'The target attribute decides where the linked page opens. The four common values are below.',
            ],
            table: {
              headers: ['Target value', 'Where the page opens'],
              rows: [
                ['_self', 'Same tab (default)'],
                ['_blank', 'New tab'],
                ['_parent', 'Parent frame (frames ke saath kaam aata hai)'],
                ['_top', 'Full window, frames se bahar'],
              ],
            },
            quiz: {
              question: 'Which target value opens the link in a new tab?',
              options: ['_self', '_top', '_blank', '_parent'],
              answer: 2,
            },
          },
          {
            heading: 'Email and phone links',
            paragraphs: [
              'Links can also start an email or a phone call. mailto: opens the visitor\'s email app, and tel: opens the phone dialer on mobile.',
            ],
            code2: `<a href="mailto:hello@chaicorner.in?subject=Table%20booking">Email us for a table</a>
<a href="tel:+911234567890">Call us now</a>`,
            note: 'Desktop par mailto: aur tel: ka behaviour alag ho sakta hai, isliye preview me kuch na dikhe to ye normal hai.',
          },
          {
            heading: 'Absolute, relative and root-relative paths',
            paragraphs: [
              'The href can be a full web address, a path relative to the current file, or a path from the site root.',
            ],
            table: {
              headers: ['Type', 'Example', 'Meaning'],
              rows: [
                ['Absolute', 'https://en.wikipedia.org/wiki/Chai', 'Full web address, kisi bhi site par le jaata hai'],
                ['Relative', 'images/logo.png', 'Current file ke folder se shuru hota hai'],
                ['Root-relative', '/courses', 'Site ke root se shuru hota hai'],
              ],
            },
            bullets: [
              'Dusri site ke liye absolute path use karo',
              'Apni site ke andar root-relative path (/courses) sabse safe hai',
              'Relative path tabhi kaam karega jab wo file project me sach me maujood ho',
            ],
          },
          {
            heading: 'Title attribute',
            paragraphs: [
              'The title attribute shows a small tooltip when the mouse stays on the link. It gives extra information without changing the link text.',
            ],
            code: `<a href="/courses" title="Full fee, timing and syllabus">Our courses</a>`,
            quiz: {
              question: 'What does the title attribute do on a link?',
              options: [
                'Changes the link color',
                'Opens the link in a new tab',
                'Shows a tooltip on hover',
                'Makes the link bold',
              ],
              answer: 2,
            },
          },
        ],
      },
      {
        id: 'link-styling',
        title: 'Link Styling & Bookmarks',
        sections: [
          {
            heading: 'Styling links with pseudo-classes',
            paragraphs: [
              'CSS pseudo-classes let you style each state of a link. Write them in this order so they work properly.',
            ],
            code: `<a class="nav-link" href="/about">About us</a>
<a class="nav-link" href="/courses">Our courses</a>`,
            css: `.nav-link:link { color: darkgreen; }
.nav-link:visited { color: purple; }
.nav-link:hover { color: orange; }
.nav-link:active { color: red; }`,
            bullets: [
              ':link means the link is not visited yet',
              ':visited means the visitor has already opened it',
              ':hover means the mouse is on the link',
              ':active means the link is being clicked',
            ],
            note: 'Yaad rakho order: LoVe HAte (:link, :visited, :hover, :active). Galat order me hover ka rang visited ko override kar sakta hai.',
          },
          {
            heading: 'Button-style link',
            paragraphs: [
              'Links can look like buttons. Use display: inline-block so you can set padding and background on the link.',
            ],
            code2: `<a href="/courses" style="display:inline-block; background:#7404f5; color:white; padding:10px 18px; border-radius:8px; text-decoration:none;">
  Browse courses
</a>`,
          },
          {
            heading: 'Bookmark links (jump inside a page)',
            paragraphs: [
              'A bookmark link jumps to a part of the same page. Give a heading an id, then point the link at it with a hash (#) followed by that id.',
              'Click Fee or Timing in the example below. The page will scroll to that heading.',
            ],
            code: `<p>
  Jump to:
  <a href="#fee">Fee</a> |
  <a href="#timing">Timing</a>
</p>
<h2 id="fee">Course Fee</h2>
<p>The full web development course costs Rs. 4,999.</p>
<p>You can pay in two easy monthly installments.</p>
<p>The fee includes class notes, projects, and a certificate.</p>
<p>There is no extra charge for doubt-solving sessions.</p>
<h2 id="timing">Class Timing</h2>
<p>The morning batch runs from 8 AM to 10 AM.</p>
<p>The evening batch runs from 6 PM to 8 PM.</p>
<p>Weekend practice sessions are held on Saturdays.</p>
<p>Class recordings are shared after every session.</p>`,
            note: 'Bookmark ko doosre page par bhi use kar sakte ho, jaise /courses#fee. Par tabhi kaam karega jab us page par id="fee" maujood ho.',
            quiz: {
              question: 'What does the link href="#fee" do?',
              options: [
                'Opens a new website called fee',
                'Jumps to the element with id="fee" on the same page',
                'Sends an email',
                'Downloads a file',
              ],
              answer: 1,
            },
          },
        ],
      },
      {
        id: 'img-basics',
        title: 'HTML Images',
        sections: [
          {
            heading: 'The img tag',
            paragraphs: [
              'Images are added with the <img> tag. It has no closing tag, and it needs at least two attributes: src and alt.',
            ],
            code: `<img src="/images/chai-cup.jpg" alt="A cup of masala chai on a wooden table">`,
            bullets: [
              'src is the path to the image file',
              'alt is the text that describes the image',
              'img ko closing tag ki zarurat nahi hoti',
            ],
            images: [
              { src: '/images/chai-cup.jpg', alt: 'A cup of masala chai on a wooden table' },
            ],
          },
          {
            heading: 'What happens when the image is missing',
            paragraphs: [
              'If the file is not found, the browser shows the alt text instead of the image. This is why alt text matters.',
            ],
            code: `<img src="/images/old-menu-2019.jpg" alt="Old menu from 2019">`,
            note: 'Is file ko jaan-boojhkar save nahi kiya gaya, isliye yahan alt text dikhega.',
          },
          {
            heading: 'Writing good alt text',
            paragraphs: [
              'Alt text should describe what the image shows. If the image is only for decoration and adds no information, leave alt empty (alt="").',
            ],
            code2: `<!-- Informative: visitor ko image ka matlab samajhna zaroori hai -->
<img src="/images/bookshop-front.jpg" alt="Front of a small bookshop with a green door">
<!-- Decorative: sirf design ke liye -->
<img src="/images/paper-texture.jpg" alt="">`,
          },
          {
            heading: 'Image formats',
            paragraphs: [
              'Different image formats suit different jobs. Choose the one that fits your image.',
            ],
            table: {
              headers: ['Format', 'Best for', 'Notes'],
              rows: [
                ['JPEG (.jpg)', 'Photos', 'Chhoti file size, transparency nahi hoti'],
                ['PNG (.png)', 'Logos, screenshots', 'Transparent background support karta hai'],
                ['GIF (.gif)', 'Chhoti animations', 'Limited colors, animation support'],
                ['SVG (.svg)', 'Icons, logos', 'Vector format, kisi bhi size par sharp rehta hai'],
                ['WebP (.webp)', 'Web ke liye optimised images', 'Chhoti file size, modern browsers me support'],
              ],
            },
            quiz: {
              question: 'Which alt value should be used for a purely decorative image?',
              options: ['alt="decoration"', 'alt="image"', 'alt=""', 'No alt attribute at all'],
              answer: 2,
            },
          },
        ],
      },
      {
        id: 'img-size-placement',
        title: 'Image Size & Placement',
        sections: [
          {
            heading: 'Setting width and height',
            paragraphs: [
              'You can set the image size with width and height attributes. Numbers without a unit are treated as pixels.',
            ],
            code: `<img src="/images/mountain-trail.jpg" alt="A trail through the mountains" width="300" height="200">`,
            bullets: [
              'width aur height dono likhoge to browser pehle se jagah bana leta hai',
              'Agar sirf ek likho, to dusra apne aap adjust hota hai (CSS se)',
            ],
          },
          {
            heading: 'Sizing with CSS',
            paragraphs: [
              'The style attribute gives more control. Setting height: auto keeps the image in proportion, so it does not look stretched.',
            ],
            code: `<img src="/images/mountain-trail.jpg" alt="A trail through the mountains" style="width:250px; height:auto;">`,
          },
          {
            heading: 'Responsive images',
            paragraphs: [
              'A responsive image shrinks on small screens but never grows beyond a set size. Use width 100% together with max-width.',
            ],
            code: `<img src="/images/city-night.jpg" alt="City lights at night" style="width:100%; max-width:500px; height:auto;">`,
            note: 'Mobile par ye image screen ki poori width le legi, lekin 500px se badi nahi hogi.',
          },
          {
            heading: 'Image from another website',
            paragraphs: [
              'You can also show an image from another site by using its full address. Here picsum.photos gives random sample photos.',
            ],
            code: `<img src="https://picsum.photos/400/250" alt="Random sample photo" width="400" height="250">`,
            note: 'Doosri site ki image use karte waqt dhyan rakho ki uska use allowed ho.',
          },
          {
            heading: 'Floating text beside an image',
            paragraphs: [
              'Use float: left to put the image on the left side and let the text wrap around it. Add a clear div after it so the next content starts below the image.',
            ],
            code: `<img src="/images/bookshop-front.jpg" alt="Bookshop front" style="float:left; width:200px; margin-right:12px;">
<p>
  This small bookshop opens early in the morning. Students come here
  for notebooks, guide books and a quick cup of tea after class.
</p>
<div style="clear:both;"></div>
<p>This paragraph starts below the image.</p>`,
          },
          {
            heading: 'Image as a link',
            paragraphs: [
              'Wrap an img inside an a tag to make the image clickable. The logo below goes to the home page, and the sample photo opens picsum.photos in a new tab.',
            ],
            code: `<a href="/">
  <img src="/images/logo.png" alt="LearnPro logo" width="120">
</a>
<a href="https://picsum.photos" target="_blank" rel="noopener noreferrer">
  <img src="https://picsum.photos/200/120" alt="Sample photo link" width="200" height="120">
</a>`,
          },
          {
            heading: 'Animated GIF',
            paragraphs: [
              'A GIF is shown the same way as any other image. The animation plays automatically.',
            ],
            code: `<img src="/images/loading-dots.gif" alt="Loading animation" width="80">`,
            table: {
              headers: ['Attribute / CSS', 'Use'],
              rows: [
                ['width, height', 'Image ka size set karta hai'],
                ['style="width:100%"', 'Parent ki width ke barabar karta hai'],
                ['max-width', 'Image ko itna bada hone se rokta hai'],
                ['float:left / float:right', 'Text ko image ke around wrap karta hai'],
              ],
            },
            quiz: {
              question: 'Which CSS property keeps an image in proportion when its width changes?',
              options: ['height: auto', 'float: none', 'border: none', 'display: block'],
              answer: 0,
            },
          },
        ],
      },
      {
        id: 'img-backgrounds',
        title: 'Background Images',
        sections: [
          {
            heading: 'Background image with CSS',
            paragraphs: [
              'A background image is set with the CSS background-image property. It is useful for banners and section backgrounds where the picture is only decoration.',
            ],
            code: `<div class="hero">
  <h2>Sunset at the beach</h2>
  <p>A background image behind this text.</p>
</div>`,
            css: `.hero {
  background-image: url('/images/sunset-beach.jpg');
  height: 300px;
  color: white;
  padding: 20px;
}`,
          },
          {
            heading: 'background-size and background-position',
            paragraphs: [
              'background-size: cover fills the whole box and may crop the image. background-position: center keeps the important part in the middle.',
            ],
            code: `<div class="hero">
  <h2>Sunset at the beach</h2>
  <p>Same box, but the image now fills it properly.</p>
</div>`,
            css: `.hero {
  background-image: url('/images/sunset-beach.jpg');
  background-size: cover;
  background-position: center;
  height: 300px;
  color: white;
  padding: 20px;
}`,
            bullets: [
              'cover: box poori bhar deta hai, kuch part crop ho sakta hai',
              'contain: poori image dikhata hai, khali jagah reh sakti hai',
              'center: image ko beech me rakhta hai',
            ],
          },
          {
            heading: 'Repeating a small pattern',
            paragraphs: [
              'By default, background images repeat in both directions. This is useful for small textures like paper.',
            ],
            code: `<div class="notebook">
  <p>Notes written on a textured paper background.</p>
</div>`,
            css: `.notebook {
  background-image: url('/images/paper-texture.jpg');
  background-repeat: repeat;
  padding: 20px;
}`,
            note: 'background-repeat: no-repeat likhoge to image sirf ek baar dikhegi.',
          },
          {
            heading: 'Whole page background',
            paragraphs: [
              'You can also set the background of the whole page by targeting the body element.',
            ],
            code: `<p>This whole page has a paper texture background.</p>`,
            css: `body {
  background-image: url('/images/paper-texture.jpg');
  background-repeat: repeat;
  font-family: sans-serif;
}`,
          },
          {
            heading: 'img tag or background-image?',
            paragraphs: [
              'Choose based on the job. If the image has meaning for the reader, use img. If it is only decoration, use background-image.',
            ],
            table: {
              headers: ['Situation', 'Use'],
              rows: [
                ['Student ya product ki photo', '<img> tag (alt text ke saath)'],
                ['Section ka decorative background', 'background-image (CSS)'],
                ['Text ke upar pattern ya texture', 'background-image (CSS)'],
                ['Logo ya icon jo click karna ho', '<img> tag (a ke andar)'],
              ],
            },
            quiz: {
              question: 'Which property sets a decorative image behind a box?',
              options: ['background-image', 'src', 'href', 'alt'],
              answer: 0,
            },
          },
        ],
      },
    ],
  },
  
    // =========================================================================
  // 8. HTML Tables
  // =========================================================================
  {
    id: 'html-tables',
    title: '8. HTML Tables',
    compilerPreset: 'htmlintro',
    subtopics: [
      {
        id: 'table-basics',
        title: 'HTML Tables',
        sections: [
          {
            heading: 'HTML Tables',
            paragraphs: [
              'An HTML table is used to show data in rows and columns, such as a menu, marks, or a timetable. There are three basic tags to know:',
            ],
            bullets: [
              '&lt;table&gt; - the container for the whole table',
              '&lt;tr&gt; - one row (a horizontal line)',
              '&lt;td&gt; - one normal data cell',
              '&lt;th&gt; - one header cell (bold and centered by default)',
            ],
            code: `<table>
  <tr>
    <th>Item</th>
    <th>Price</th>
    <th>Size</th>
  </tr>
  <tr>
    <td>Adrak Chai</td>
    <td>Rs 20</td>
    <td>Small</td>
  </tr>
  <tr>
    <td>Elaichi Chai</td>
    <td>Rs 25</td>
    <td>Medium</td>
  </tr>
  <tr>
    <td>Kulhad Chai</td>
    <td>Rs 30</td>
    <td>Large</td>
  </tr>
</table>`,
            note: 'Browsers do not show table borders by default. We will add borders with CSS in the next subtopics.',
          },
          {
            heading: 'Table Cells',
            paragraphs: [
              'Each cell is made with td or th. td is for normal data, and th is for headers. A cell can contain text, a list, a link, or other elements.',
            ],
            code: `<table>
  <tr>
    <td>Chai</td>
    <td>Rs 20</td>
  </tr>
  <tr>
    <td>Samosa</td>
    <td>Rs 15</td>
  </tr>
</table>`,
            code2: `<table>
  <tr>
    <td>
      <ul>
        <li>Chai</li>
        <li>Biscuit</li>
      </ul>
    </td>
    <td>Rs 40</td>
  </tr>
</table>`,
            note: 'A cell can hold a list or a link. Directly inside a table, only tr is allowed, and tr holds the cells.',
            quiz: {
              question: 'Which tag is used to create a header cell?',
              options: ['td', 'th', 'tr', 'thead'],
              answer: 1,
            },
          },
          {
            heading: 'Table Rows',
            paragraphs: [
              'Each row is made with the tr tag. Write one tr for each row you need. Ideally every row should have the same number of cells, otherwise the table will look uneven.',
            ],
            code: `<table>
  <tr>
    <td>Chai</td>
    <td>Rs 20</td>
  </tr>
  <tr>
    <td>Samosa</td>
    <td>Rs 15</td>
  </tr>
  <tr>
    <td>Biscuit</td>
    <td>Rs 10</td>
  </tr>
</table>`,
          },
        ],
      },
      {
        id: 'table-headers',
        title: 'Header Cells & Tags',
        sections: [
          {
            heading: 'Header Cells',
            paragraphs: [
              'th creates a header cell. By default its text is bold and centered. You can change the background and alignment with CSS.',
            ],
            code: `<table>
  <tr>
    <th>Item</th>
    <th>Price</th>
  </tr>
  <tr>
    <td>Masala Chai</td>
    <td>Rs 25</td>
  </tr>
  <tr>
    <td>Samosa</td>
    <td>Rs 15</td>
  </tr>
</table>`,
            css: `table, th, td {
  border: 1px solid #999;
  border-collapse: collapse;
  padding: 6px 12px;
}
th {
  background: #ffe8b0;
}`,
          },
          {
            heading: 'HTML Table Tags',
            paragraphs: [
              'All the common table tags and what they do, in one place. Useful for revision.',
            ],
            table: {
              headers: ['Tag', 'Purpose'],
              rows: [
                ['table', 'Creates the whole table'],
                ['caption', 'Title of the table'],
                ['tr', 'One row'],
                ['th', 'Header cell'],
                ['td', 'Data cell'],
                ['thead', 'Header section at the top'],
                ['tbody', 'Main data rows'],
                ['tfoot', 'Footer section (such as a total)'],
                ['col', 'Styles a column'],
                ['colgroup', 'Groups columns together'],
              ],
            },
            note: 'For the full list, see the MDN Web Docs element index.',
          },
          {
            heading: 'Table Head, Body & Footer',
            paragraphs: [
              'thead is the header part at the top, tbody holds the main data, and tfoot is the bottom part (such as a total). This grouping is optional, but it makes larger tables easier to read.',
            ],
            code: `<table>
  <thead>
    <tr>
      <th>Item</th>
      <th>Qty</th>
      <th>Amount</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Chai</td>
      <td>2</td>
      <td>Rs 40</td>
    </tr>
    <tr>
      <td>Samosa</td>
      <td>1</td>
      <td>Rs 15</td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <td>Total</td>
      <td>3</td>
      <td>Rs 55</td>
    </tr>
  </tfoot>
</table>`,
            css: `table, th, td {
  border: 1px solid #999;
  border-collapse: collapse;
  padding: 6px 12px;
}
tfoot td {
  font-weight: bold;
  background: #f1f5f9;
}`,
            quiz: {
              question: 'What is the tfoot tag used for?',
              options: ['Footer or total row', 'Header', 'Images', 'Borders'],
              answer: 0,
            },
          },
        ],
      },
      {
        id: 'table-borders',
        title: 'Table Borders & Colors',
        sections: [
          {
            heading: 'Add a Table Border',
            paragraphs: [
              'Use the CSS border property to add borders to a table or its cells. You need to select table, th, and td together, otherwise only the outer border of the table will show.',
            ],
            code: `<table>
  <tr>
    <th>Fruit</th>
    <th>Qty</th>
    <th>Price</th>
  </tr>
  <tr>
    <td>Apple</td>
    <td>2</td>
    <td>Rs 60</td>
  </tr>
  <tr>
    <td>Banana</td>
    <td>5</td>
    <td>Rs 25</td>
  </tr>
</table>`,
            css: `table, th, td {
  border: 1px solid black;
}`,
          },
          {
            heading: 'Collapsed Table Borders',
            paragraphs: [
              'In the example above, the cell borders look doubled. Adding border-collapse: collapse merges both borders into one line.',
            ],
            code: `<table>
  <tr>
    <th>Fruit</th>
    <th>Qty</th>
    <th>Price</th>
  </tr>
  <tr>
    <td>Apple</td>
    <td>2</td>
    <td>Rs 60</td>
  </tr>
  <tr>
    <td>Banana</td>
    <td>5</td>
    <td>Rs 25</td>
  </tr>
</table>`,
            css: `table, th, td {
  border: 1px solid black;
  border-collapse: collapse;
}`,
          },
          {
            heading: 'Border Style & Color',
            paragraphs: [
              'border-style sets the pattern of the line, and border-color sets its color. Common styles:',
            ],
            bullets: [
              'dotted - a line of small dots',
              'dashed - a line of short dashes',
              'solid - a normal straight line',
              'double - two lines',
              'groove, ridge, inset, outset - borders with a 3D-like effect',
              'none - no border',
            ],
            code: `<table>
  <tr>
    <th>Drink</th>
    <th>Price</th>
  </tr>
  <tr>
    <td>Chai</td>
    <td>Rs 20</td>
  </tr>
  <tr>
    <td>Coffee</td>
    <td>Rs 35</td>
  </tr>
</table>`,
            css: `table {
  border-collapse: collapse;
}
th, td {
  border-style: dashed;
  border-color: #0a9396;
  border-width: 2px;
  padding: 6px 12px;
}`,
          },
          {
            heading: 'Round Table Borders',
            paragraphs: [
              'border-radius rounds the corners of the table. It only works when border-collapse is separate, which is also the default.',
            ],
            code: `<table>
  <tr>
    <th>Snack</th>
    <th>Price</th>
  </tr>
  <tr>
    <td>Biscuit</td>
    <td>Rs 10</td>
  </tr>
  <tr>
    <td>Samosa</td>
    <td>Rs 15</td>
  </tr>
</table>`,
            css: `table {
  border: 2px solid #333;
  border-radius: 12px;
  border-collapse: separate;
}
th, td {
  border: 1px solid #333;
  padding: 6px 12px;
}`,
            quiz: {
              question: 'What do you add to merge double cell borders into one line?',
              options: ['border-collapse: collapse', 'border-style: none', 'cell-merge: true', 'border-width: 0'],
              answer: 0,
            },
          },
        ],
      },
      {
        id: 'table-sizes',
        title: 'Table Width, Height & Sizes',
        sections: [
          {
            heading: 'Table Width',
            paragraphs: [
              'Use the CSS width property to set a table width. width: 100% makes the table fill the full space. Both pixels (px) and percent (%) work.',
            ],
            code: `<table>
  <tr>
    <th>Name</th>
    <th>City</th>
    <th>Visits</th>
  </tr>
  <tr>
    <td>Ravi</td>
    <td>Jaipur</td>
    <td>12</td>
  </tr>
  <tr>
    <td>Meena</td>
    <td>Pune</td>
    <td>8</td>
  </tr>
</table>`,
            css: `table {
  width: 100%;
  border-collapse: collapse;
}
th, td {
  border: 1px solid #999;
  padding: 6px;
}`,
            code2: `<table style="width: 50%; border: 1px solid #999; border-collapse: collapse;">
  <tr>
    <td>Ravi</td>
    <td>Jaipur</td>
  </tr>
  <tr>
    <td>Meena</td>
    <td>Pune</td>
  </tr>
</table>`,
            note: 'You can also set the width inline, but in real projects a CSS file is usually cleaner.',
          },
          {
            heading: 'Table Column Width',
            paragraphs: [
              'To set a column width, add a class to one cell in that column (usually a th in the first row) and give that class a width. The other cells follow it.',
            ],
            code: `<table>
  <tr>
    <th class="item">Item</th>
    <th>Price</th>
  </tr>
  <tr>
    <td>Adrak Chai</td>
    <td>Rs 20</td>
  </tr>
  <tr>
    <td>Samosa</td>
    <td>Rs 15</td>
  </tr>
</table>`,
            css: `table {
  border-collapse: collapse;
}
th, td {
  border: 1px solid #999;
  padding: 6px;
}
.item {
  width: 200px;
}`,
          },
          {
            heading: 'Table Row Height',
            paragraphs: [
              'To set a row height, apply the height property to the tr. It acts as a minimum height. If the content is larger, the row will grow.',
            ],
            code: `<table>
  <tr>
    <th>Item</th>
    <th>Price</th>
  </tr>
  <tr class="tall">
    <td>Masala Chai</td>
    <td>Rs 25</td>
  </tr>
  <tr>
    <td>Samosa</td>
    <td>Rs 15</td>
  </tr>
</table>`,
            css: `table {
  border-collapse: collapse;
}
th, td {
  border: 1px solid #999;
  padding: 6px;
}
.tall {
  height: 80px;
}`,
            quiz: {
              question: 'What do you write to make a table take the full width?',
              options: ['width: 100%', 'size: full', 'table-width: max', 'span: all'],
              answer: 0,
            },
          },
        ],
      },
      {
        id: 'table-header-advanced',
        title: 'Header Cells Advanced',
        sections: [
          {
            heading: 'Vertical Table Headers',
            paragraphs: [
              'When the first column contains labels (like Name or Age), make those first cells th too. This makes them behave as headers, and screen readers understand the table better.',
            ],
            code: `<table>
  <tr>
    <th>Name</th>
    <td>Ravi</td>
    <td>Meena</td>
  </tr>
  <tr>
    <th>Age</th>
    <td>21</td>
    <td>24</td>
  </tr>
  <tr>
    <th>City</th>
    <td>Jaipur</td>
    <td>Pune</td>
  </tr>
</table>`,
            css: `table, th, td {
  border: 1px solid #999;
  border-collapse: collapse;
  padding: 6px 12px;
}
th {
  background: #e0f2fe;
  text-align: left;
}`,
          },
          {
            heading: 'Align Text in Cells',
            paragraphs: [
              'By default, td text is left-aligned and th text is centered. Use the text-align property to change this.',
            ],
            code: `<table>
  <tr>
    <th>Item</th>
    <th>Price</th>
  </tr>
  <tr>
    <td>Chai</td>
    <td class="price">Rs 20</td>
  </tr>
  <tr>
    <td>Samosa</td>
    <td class="price">Rs 15</td>
  </tr>
</table>`,
            css: `table, th, td {
  border: 1px solid #999;
  border-collapse: collapse;
  padding: 6px 12px;
}
th {
  text-align: left;
}
.price {
  text-align: right;
}`,
          },
        ],
      },
      {
        id: 'table-span',
        title: 'Colspan & Rowspan',
        sections: [
          {
            heading: 'HTML Table - Colspan',
            paragraphs: [
              'The colspan attribute stretches a cell across two or more columns. The value is the number of columns to cover.',
            ],
            code: `<table>
  <tr>
    <th colspan="2">Customer Details</th>
  </tr>
  <tr>
    <td>Name</td>
    <td>Ravi</td>
  </tr>
  <tr>
    <td>City</td>
    <td>Jaipur</td>
  </tr>
</table>`,
            css: `table, th, td {
  border: 1px solid #999;
  border-collapse: collapse;
  padding: 6px 12px;
}
th {
  background: #ffe8b0;
}`,
            quiz: {
              question: 'Which attribute stretches a cell across two columns?',
              options: ['colspan', 'cols', 'span', 'colmerge'],
              answer: 0,
            },
          },
          {
            heading: 'HTML Table - Rowspan',
            paragraphs: [
              'The rowspan attribute stretches a cell across two or more rows. In the rows that the cell covers, do not write that cell again.',
            ],
            code: `<table>
  <tr>
    <th>Day</th>
    <th>Item</th>
    <th>Qty</th>
  </tr>
  <tr>
    <td rowspan="2">Monday</td>
    <td>Chai</td>
    <td>20</td>
  </tr>
  <tr>
    <td>Samosa</td>
    <td>15</td>
  </tr>
</table>`,
            css: `table, th, td {
  border: 1px solid #999;
  border-collapse: collapse;
  padding: 6px 12px;
}
th {
  background: #ffe8b0;
}`,
            note: 'In the row below a rowspan cell, do not write that cell again, or an extra cell will appear.',
          },
        ],
      },
      {
        id: 'table-caption',
        title: 'Table Caption',
        sections: [
          {
            heading: 'Table Caption',
            paragraphs: [
              'A caption gives the table a title. It goes inside the table, before the first tr.',
            ],
            code: `<table>
  <caption>Monthly Savings</caption>
  <tr>
    <th>Month</th>
    <th>Savings</th>
  </tr>
  <tr>
    <td>January</td>
    <td>Rs 1500</td>
  </tr>
  <tr>
    <td>February</td>
    <td>Rs 1800</td>
  </tr>
</table>`,
            css: `table, th, td {
  border: 1px solid #999;
  border-collapse: collapse;
  padding: 6px 12px;
}
caption {
  font-weight: bold;
  font-size: 18px;
  margin-bottom: 8px;
}`,
            note: 'The caption tag must come right after the opening table tag, before any tr.',
            quiz: {
              question: 'Where does the caption tag go inside a table?',
              options: ['First, before tr', 'Last', 'Outside the table', 'After tfoot'],
              answer: 0,
            },
          },
        ],
      },
      {
        id: 'table-padding-spacing',
        title: 'Padding & Cell Spacing',
        sections: [
          {
            heading: 'Cell Padding',
            paragraphs: [
              'padding is the space between the cell content and the cell border. By default it is 0, so the text sits right against the border. You can set padding on all sides at once, or set each side separately.',
            ],
            bullets: [
              'padding-top - space above the content',
              'padding-right - space on the right',
              'padding-bottom - space below the content',
              'padding-left - space on the left',
            ],
            code: `<table>
  <tr>
    <th>Item</th>
    <th>Price</th>
  </tr>
  <tr>
    <td>Chai</td>
    <td>Rs 20</td>
  </tr>
</table>`,
            css: `table, th, td {
  border: 1px solid #999;
  border-collapse: collapse;
}
th, td {
  padding: 10px;
}`,
          },
          {
            heading: 'Individual Cell Padding',
            paragraphs: [
              'If each side needs a different padding, write padding-top, padding-right, padding-bottom, and padding-left separately.',
            ],
            code: `<table>
  <tr>
    <th>Item</th>
    <th>Price</th>
  </tr>
  <tr>
    <td>Chai</td>
    <td>Rs 20</td>
  </tr>
</table>`,
            css: `table, th, td {
  border: 1px solid #999;
  border-collapse: collapse;
}
td {
  padding-top: 20px;
  padding-right: 10px;
  padding-bottom: 20px;
  padding-left: 30px;
}`,
            quiz: {
              question: 'What is the name of the space between cell content and its border?',
              options: ['padding', 'margin', 'spacing', 'gap'],
              answer: 0,
            },
          },
          {
            heading: 'Cell Spacing',
            paragraphs: [
              'Cell spacing is the gap between cells. You set it on the table with border-spacing. It only works when border-collapse is separate, which is the default.',
            ],
            code: `<table>
  <tr>
    <th>Item</th>
    <th>Price</th>
  </tr>
  <tr>
    <td>Chai</td>
    <td>Rs 20</td>
  </tr>
  <tr>
    <td>Samosa</td>
    <td>Rs 15</td>
  </tr>
</table>`,
            css: `table {
  border-collapse: separate;
  border-spacing: 12px;
}
th, td {
  border: 1px solid #999;
  padding: 8px;
}`,
            note: 'The old cellspacing attribute is no longer used. Use border-spacing instead.',
            quiz: {
              question: 'Which property sets the gap between cells?',
              options: ['border-spacing', 'cell-gap-x', 'padding-table', 'margin-cell'],
              answer: 0,
            },
          },
        ],
      },
    ],
  },

  // =========================================================================
  // 9. HTML Lists
  // =========================================================================
  {
    id: 'html-lists',
    title: '9. HTML Lists',
    compilerPreset: 'htmlintro',
    subtopics: [
      {
        id: 'list-basics',
        title: 'HTML Lists',
        sections: [
          {
            heading: 'HTML Lists',
            paragraphs: [
              'Lists are used to group related items together. There are three main types:',
            ],
            bullets: [
              '&lt;ul&gt; - unordered list (bullet points)',
              '&lt;ol&gt; - ordered list (numbers or letters)',
              '&lt;dl&gt; - description list (a term and its meaning)',
            ],
            code: `<ul>
  <li>Chai</li>
  <li>Samosa</li>
  <li>Biscuit</li>
</ul>`,
            quiz: {
              question: 'Which tag is used to create a numbered list?',
              options: ['ul', 'ol', 'dl', 'li'],
              answer: 1,
            },
          },
        ],
      },
      {
        id: 'list-unordered',
        title: 'Unordered List',
        sections: [
          {
            heading: 'Unordered HTML List',
            paragraphs: [
              'The ul tag creates an unordered list. Each item is written inside an li tag. By default, items show a bullet (dot).',
            ],
            code: `<ul>
  <li>Adrak Chai</li>
  <li>Masala Chai</li>
  <li>Elaichi Chai</li>
</ul>`,
          },
          {
            heading: 'Bullet Style (list-style-type)',
            paragraphs: [
              'Use the CSS list-style-type property to change the bullet shape. Common values: disc (default), circle, square, and none (no marker).',
            ],
            code: `<ul class="disc">
  <li>Chai</li>
  <li>Samosa</li>
</ul>
<ul class="square">
  <li>Chai</li>
  <li>Samosa</li>
</ul>
<ul class="none">
  <li>Chai</li>
  <li>Samosa</li>
</ul>`,
            css: `.disc { list-style-type: disc; }
.square { list-style-type: square; }
.none { list-style-type: none; }`,
          },
        ],
      },
      {
        id: 'list-ordered',
        title: 'Ordered List',
        sections: [
          {
            heading: 'Ordered HTML List',
            paragraphs: [
              'The ol tag creates an ordered list. Items are numbered (1, 2, 3) by default. Use it when the items follow a sequence, such as steps or a ranking.',
            ],
            code: `<ol>
  <li>Boil the water</li>
  <li>Add the tea leaves</li>
  <li>Add milk</li>
</ol>`,
          },
          {
            heading: 'Ordered List - The Type Attribute',
            paragraphs: [
              'The type attribute changes the numbering style. type="A" and type="a" are useful for letters.',
            ],
            table: {
              headers: ['Type', 'How it looks'],
              rows: [
                ['type="1"', '1, 2, 3 (default)'],
                ['type="A"', 'A, B, C'],
                ['type="a"', 'a, b, c'],
                ['type="I"', 'I, II, III'],
                ['type="i"', 'i, ii, iii'],
              ],
            },
            code: `<ol type="A">
  <li>Chai</li>
  <li>Samosa</li>
  <li>Biscuit</li>
</ol>`,
            quiz: {
              question: 'How does an ordered list with type="I" look?',
              options: ['1, 2, 3', 'A, B, C', 'I, II, III', 'i, ii, iii'],
              answer: 2,
            },
          },
          {
            heading: 'Start Attribute',
            paragraphs: [
              'By default, an ordered list starts at 1. To start from a different number, use the start attribute.',
            ],
            code: `<ol start="5">
  <li>Chai</li>
  <li>Samosa</li>
  <li>Biscuit</li>
</ol>`,
          },
        ],
      },
      {
        id: 'list-description',
        title: 'Description List',
        sections: [
          {
            heading: 'HTML Description Lists',
            paragraphs: [
              'A description list has terms and their descriptions. dl is the wrapper, dt holds the term (such as a name), and dd holds its meaning or details.',
            ],
            code: `<dl>
  <dt>Masala Chai</dt>
  <dd>Tea with ginger, cardamom, and black pepper</dd>
  <dt>Kulhad Chai</dt>
  <dd>Tea served in a clay cup</dd>
</dl>`,
            quiz: {
              question: 'Which tag is used for the term in a description list?',
              options: ['dd', 'dt', 'li', 'tr'],
              answer: 1,
            },
          },
        ],
      },
      {
        id: 'list-nested-horizontal',
        title: 'Nested & Horizontal Lists',
        sections: [
          {
            heading: 'Nested Lists',
            paragraphs: [
              'You can put one list inside another. This creates sub-items. Write the sub-list inside an li.',
            ],
            code: `<ul>
  <li>Chai
    <ul>
      <li>Ginger</li>
      <li>Cardamom</li>
    </ul>
  </li>
  <li>Samosa</li>
</ul>`,
          },
          {
            heading: 'Horizontal List with CSS',
            paragraphs: [
              'Use the CSS display property to turn a list into a horizontal row. This is very useful for navigation menus.',
            ],
            code: `<ul class="menu">
  <li><a href="#">Home</a></li>
  <li><a href="#">Menu</a></li>
  <li><a href="#">Contact</a></li>
</ul>`,
            css: `.menu {
  list-style-type: none;
  margin: 0;
  padding: 0;
  overflow: hidden;
  background: #2d6a4f;
}
.menu li {
  display: inline-block;
}
.menu a {
  display: block;
  color: white;
  padding: 12px 16px;
  text-decoration: none;
}`,
            note: 'The links here use # only to demonstrate styling. They do not go to any page.',
          },
        ],
      },
      {
        id: 'list-tags',
        title: 'List Tags & Summary',
        sections: [
          {
            heading: 'Chapter Summary',
            paragraphs: [
              'In this topic, we learned:',
            ],
            bullets: [
              'ul creates an unordered list',
              'ol creates an ordered list, and type or start can change the numbering',
              'li creates each list item',
              'dl, dt, and dd create a description list',
              'Lists can be nested inside other lists',
              'The CSS list-style-type and display properties change how a list looks',
            ],
          },
          {
            heading: 'HTML List Tags',
            paragraphs: [
              'The main list tags in one place:',
            ],
            table: {
              headers: ['Tag', 'Purpose'],
              rows: [
                ['ul', 'Creates an unordered list'],
                ['ol', 'Creates an ordered list'],
                ['li', 'One list item'],
                ['dl', 'Wrapper for a description list'],
                ['dt', 'Term in a description list'],
                ['dd', 'Description of the term'],
              ],
            },
            note: 'For the full list, see the MDN Web Docs element index.',
          },
        ],
      },
    ],
  },

    // =========================================================================
  // 10. HTML Blocks & Inline
  // =========================================================================
  {
    id: 'html-blocks-inline',
    title: '10. HTML Blocks & Inline',
    compilerPreset: 'htmlintro',
    subtopics: [
      {
        id: 'inline-elements',
        title: 'Inline Elements',
        sections: [
          {
            heading: 'Inline Elements',
            paragraphs: [
              'Inline elements do not start on a new line. They sit in the same line as the text around them, and they take only as much width as their content needs. A link or a bold word inside a sentence is an inline element.',
            ],
            code: `<p>Visit our <a href="#">counter</a> and try the <strong>kulhad chai</strong> today.</p>`,
            bullets: [
              '&lt;a&gt; - link',
              '&lt;img&gt; - image',
              '&lt;strong&gt; - bold, important text',
              '&lt;em&gt; - italic, emphasis',
              '&lt;span&gt; - generic inline container',
            ],
            note: 'An inline element cannot contain a block element like div, p, or h1.',
            quiz: {
              question: 'Which of these is an inline element?',
              options: ['div', 'p', 'span', 'h1'],
              answer: 2,
            },
          },
          {
            heading: 'Block vs Inline at a Glance',
            paragraphs: [
              'The biggest difference between block and inline elements is whether they start a new line and how much width they take.',
            ],
            table: {
              headers: ['Feature', 'Block', 'Inline'],
              rows: [
                ['Starts on a new line?', 'Yes', 'No'],
                ['Width', 'Full width of the parent', 'Only as wide as the content'],
                ['Can width/height be set with CSS?', 'Yes', 'No (width and height are ignored)'],
                ['Examples', 'div, p, h1, ul', 'a, span, strong, img'],
              ],
            },
          },
        ],
      },
      {
        id: 'div-element',
        title: 'The div Element',
        sections: [
          {
            heading: 'The div Element',
            paragraphs: [
              'A div is a block-level container. It has no special meaning on its own. It is used to group other HTML elements together. By default it starts on a new line and takes the full width of its parent. It has no required attributes, but class, id, and style are very common.',
            ],
            code: `<div>
  <p>This is the first block.</p>
</div>
<div>
  <p>This is the second block, placed below the first.</p>
</div>`,
            css: `div {
  border: 1px dashed #888;
  padding: 8px;
  margin-bottom: 8px;
}`,
          },
          {
            heading: 'Use div to Group a Card',
            paragraphs: [
              'On real pages, div is used to group a section, such as a card or a product box. The heading, text, and image inside it stay together as one unit.',
            ],
            code: `<div class="card">
  <h3>Adrak Chai</h3>
  <p>Hot kulhad chai with ginger and a little jaggery, Rs 20.</p>
</div>`,
            css: `.card {
  border: 2px solid #333;
  padding: 12px;
  background: #fef3c7;
  border-radius: 8px;
}`,
          },
        ],
      },
      {
        id: 'div-layout',
        title: 'Center & Stack div Elements',
        sections: [
          {
            heading: 'Center a div Element',
            paragraphs: [
              'To center a block element horizontally, give it a width (or max-width) and set margin to auto. The left and right margins then share the free space equally.',
            ],
            code: `<div class="coupon">
  <h3>Chai Lover Offer</h3>
  <p>Get 10% off on your second cup.</p>
</div>`,
            css: `.coupon {
  max-width: 360px;
  margin: auto;
  padding: 12px;
  border: 2px solid #111;
  text-align: center;
  background: #fff7ed;
}`,
            quiz: {
              question: 'Which property centers a block element horizontally?',
              options: ['margin: auto', 'center: true', 'align: middle', 'float: center'],
              answer: 0,
            },
          },
          {
            heading: 'Stacking Multiple div Elements',
            paragraphs: [
              'A page can have as many div elements as you need. By default they stack one below another, like a column of blocks.',
            ],
            code: `<div class="tile jaipur">
  <h3>Jaipur</h3>
  <p>The Pink City, forts and lassi.</p>
</div>
<div class="tile pune">
  <h3>Pune</h3>
  <p>Misal pav and old peths.</p>
</div>
<div class="tile kolkata">
  <h3>Kolkata</h3>
  <p>Rasgulla and a tram ride.</p>
</div>`,
            css: `.tile {
  padding: 12px;
  margin-bottom: 10px;
}
.jaipur { background: #fef08a; }
.pune { background: #fecaca; }
.kolkata { background: #d1fae5; }`,
          },
        ],
      },
      {
        id: 'div-flex-grid',
        title: 'Side by Side Layouts',
        sections: [
          {
            heading: 'Side by Side with Flexbox',
            paragraphs: [
              'Flexbox is a layout system that arranges children in a row or a column. Set display: flex on the parent, and the children sit side by side. flex: 1 makes them share the width equally.',
            ],
            code: `<div class="row">
  <div class="tile jaipur">
    <h3>Jaipur</h3>
    <p>Pink City.</p>
  </div>
  <div class="tile pune">
    <h3>Pune</h3>
    <p>Misal pav.</p>
  </div>
  <div class="tile kolkata">
    <h3>Kolkata</h3>
    <p>Rasgulla.</p>
  </div>
</div>`,
            css: `.row {
  display: flex;
  gap: 10px;
}
.tile {
  flex: 1;
  padding: 12px;
}
.jaipur { background: #fef08a; }
.pune { background: #fecaca; }
.kolkata { background: #d1fae5; }`,
            quiz: {
              question: 'Which property puts child elements side by side in a row?',
              options: ['display: flex', 'float: none', 'position: row', 'inline: true'],
              answer: 0,
            },
          },
          {
            heading: 'Side by Side with CSS Grid',
            paragraphs: [
              'CSS Grid is a two-dimensional layout system, so you control rows and columns together. Set display: grid on the parent and define the columns with grid-template-columns.',
            ],
            code: `<div class="grid">
  <div class="tile jaipur">Jaipur</div>
  <div class="tile pune">Pune</div>
  <div class="tile kolkata">Kolkata</div>
</div>`,
            css: `.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
}
.tile {
  padding: 12px;
}
.jaipur { background: #fef08a; }
.pune { background: #fecaca; }
.kolkata { background: #d1fae5; }`,
            note: 'Flexbox is best for a single row or column. Grid is best when you need rows and columns together.',
          },
        ],
      },
      {
        id: 'span-element',
        title: 'The span Element',
        sections: [
          {
            heading: 'The span Element',
            paragraphs: [
              'A span is an inline container. It is used to style a small part of a line without breaking the line. Like div, it has no meaning on its own, and it is usually styled with a class or an id.',
            ],
            code: `<p>Today's special is <span class="hot">masala chai</span> and <span class="sweet">gulab jamun</span>.</p>`,
            css: `.hot {
  color: #dc2626;
  font-weight: bold;
}
.sweet {
  background: #fde68a;
}`,
          },
          {
            heading: 'div vs span',
            paragraphs: [
              'Both are containers, but they do different jobs. div groups whole blocks, and span groups a part of the text.',
            ],
            table: {
              headers: ['Feature', 'div', 'span'],
              rows: [
                ['Type', 'Block', 'Inline'],
                ['Starts on a new line?', 'Yes', 'No'],
                ['Width', 'Full width of the parent', 'Only as wide as the content'],
                ['Best for', 'Grouping sections', 'Styling a few words'],
              ],
            },
          },
        ],
      },
      {
        id: 'block-inline-summary',
        title: 'Chapter Summary & Tags',
        sections: [
          {
            heading: 'Chapter Summary',
            paragraphs: [
              'In this topic, we learned:',
            ],
            bullets: [
              'Block elements start on a new line and take the full width',
              'Inline elements stay in the same line and take only the width their content needs',
              'div is a block container, used to group sections',
              'span is an inline container, used to style part of a text',
              'margin: auto centers a block element that has a set width',
              'display: flex or display: grid places div elements side by side',
            ],
          },
          {
            heading: 'HTML Tags',
            paragraphs: [
              'The main tags from this topic in one place:',
            ],
            table: {
              headers: ['Tag', 'Purpose'],
              rows: [
                ['div', 'Block container, used to group elements'],
                ['span', 'Inline container, used for part of a text'],
                ['p', 'Paragraph (block)'],
                ['h1 to h6', 'Headings (block)'],
                ['a', 'Link (inline)'],
                ['img', 'Image (inline)'],
              ],
            },
            note: 'For the full list, see the MDN Web Docs element index.',
          },
        ],
      },
    ],
  },

  // =========================================================================
// 11. HTML Classes & IDs
// =========================================================================
{
  id: 'html-classes-ids',
  title: '11. HTML Classes & IDs',
  compilerPreset: 'htmlintro',
  subtopics: [
    {
      id: 'class-basics',
      title: 'The class Attribute',
      sections: [
        {
          heading: 'The class Attribute',
          paragraphs: [
            'The class attribute gives one or more names to an element. Those names let you style a group of elements with the same CSS rule, without writing separate rules for each one.',
            'In the example below, the note paragraph gets a class called chai-note. The CSS rule .chai-note then changes its color and style.'
          ],
          code: `<p class="chai-note">Adrak chai is our most ordered drink.</p>
<p>Kulhad chai is served hot every morning.</p>`,
          css: `.chai-note {
  color: #6b3f1d;
  font-style: italic;
}`,
          note: 'Only the paragraph with class="chai-note" gets the style. The second paragraph has no class, so it keeps the default look.'
        },
        {
          heading: 'Syntax for Class',
          paragraphs: [
            'In CSS, a class selector starts with a dot (.) followed by the class name. In HTML, you write the name inside the class attribute with no dot.',
            'The same class name can be used on any element, such as a heading, a div or a paragraph.'
          ],
          code: `<h2 class="section-title">Our Menu</h2>
<h2 class="section-title">Visit Us</h2>`,
          css: `.section-title {
  color: #92400e;
  border-bottom: 2px solid #d97706;
  padding-bottom: 4px;
}`,
          note: 'The class name is case sensitive. class="Section-Title" and class="section-title" are different names.'
        },
        {
          heading: 'Multiple Classes',
          paragraphs: [
            'One element can have more than one class. Put a space between the class names inside the class attribute.',
            'The element gets the styles from every class it has. If two classes set the same property, the rule that comes later in the CSS wins.'
          ],
          code: `<div class="card">Masala Chai - Rs 20</div>
<div class="card big">Adrak Chai Combo - Rs 60</div>`,
          css: `.card {
  padding: 10px 14px;
  margin: 8px 0;
  border: 1px solid #d6d3d1;
  border-radius: 6px;
}

.big {
  font-size: 22px;
  font-weight: bold;
}`,
          quiz: {
            question: 'Which class attribute gives an element two classes, card and big?',
            options: ['class="card,big"', 'class="card big"', 'class="card-big"', 'class="card | big"'],
            answer: 1
          },
          note: 'Class names are separated by spaces, not commas. A comma makes one class name that includes the comma.'
        },
        {
          heading: 'Different Elements Can Share a Class',
          paragraphs: [
            'A class is not tied to one tag. A div, a p, a button or a span can all have the same class, and they all get the same styles.',
            'This is useful for things like labels or badges that appear in different parts of the page.'
          ],
          code: `<div class="badge">Bestseller</div>
<p>Our <span class="badge">New</span> flavour is Paan Chai.</p>
<button class="badge">Order Now</button>`,
          css: `.badge {
  display: inline-block;
  padding: 4px 10px;
  border-radius: 999px;
  background: #fde68a;
  color: #78350f;
  font-size: 14px;
}`,
          table: {
            headers: ['Element', 'Can have class?', 'Example'],
            rows: [
              ['div', 'Yes', 'class="card"'],
              ['p', 'Yes', 'class="chai-note"'],
              ['span', 'Yes', 'class="badge"'],
              ['button', 'Yes', 'class="badge"']
            ]
          },
          note: 'Use classes for styles that repeat on many elements. Use an id, covered in the next subtopic, when only one element needs a specific style.'
        }
      ]
    },
    {
      id: 'id-basics',
      title: 'The id Attribute',
      sections: [
        {
          heading: 'The id Attribute',
          paragraphs: [
            'The id attribute gives one unique name to one element on the page. No other element on the same page should use that id.',
            'The id is useful for styling a single element, and for linking to it with a bookmark.'
          ],
          code: `<div id="shop-hours">
  <p>Open 7 AM to 10 PM, every day.</p>
</div>`,
          css: `#shop-hours {
  background: #ecfccb;
  padding: 12px;
  border-radius: 8px;
}`,
          quiz: {
            question: 'Which symbol is used in CSS to select an element by its id?',
            options: ['.', '#', '@', '*'],
            answer: 1
          },
          note: 'In CSS, #shop-hours selects the element with id="shop-hours". The # is only used in CSS selectors and in href links, not in the id attribute itself.'
        },
        {
          heading: 'Rules for id Names',
          paragraphs: [
            'An id name has a few rules. Follow them and your ids will work everywhere, including in bookmarks and JavaScript.'
          ],
          code: `<!-- Good ids -->
<h2 id="menu-prices">Menu Prices</h2>
<h2 id="contact">Contact</h2>

<!-- Bad ids -->
<h2 id="menu prices">Menu Prices</h2>
<h2 id="1st-floor">First Floor</h2>`,
          table: {
            headers: ['Rule', 'Example'],
            rows: [
              ['Must be unique on the page', 'Only one id="contact" per page'],
              ['No spaces inside the name', 'menu prices is wrong, menu-prices is right'],
              ['Should not start with a number', '1st-floor is wrong, floor-1 is right'],
              ['Case sensitive', 'Menu and menu are different ids']
            ]
          },
          note: 'Use lowercase letters, numbers and hyphens. This keeps your ids easy to read and avoids mistakes when you type links.'
        },
        {
          heading: 'Difference Between class and id',
          paragraphs: [
            'Both class and id give a name to an element, but they are used in different situations. A class can be reused, while an id should appear only once on a page.'
          ],
          code: `<h2 id="top-deal">Chai Combo Offer</h2>

<p class="chai-note">Adrak chai</p>
<p class="chai-note">Kulhad chai</p>`,
          table: {
            headers: ['Feature', 'class', 'id'],
            rows: [
              ['Used on how many elements?', 'Many', 'Only one'],
              ['CSS selector', '.name', '#name'],
              ['Can an element have more than one?', 'Yes, separate names with spaces', 'No, only one id'],
              ['Used in a bookmark link?', 'No', 'Yes, with href="#name"']
            ]
          },
          note: 'If you are unsure, use a class. Switch to an id when you need a unique target, such as a bookmark or a section you jump to.'
        }
      ]
    },
    {
      id: 'bookmarks-links',
      title: 'Bookmarks & Links',
      sections: [
        {
          heading: 'Bookmarks with id and Links',
          paragraphs: [
            'A bookmark is a link that jumps to a part of the same page. Put an id on the target element, then point a link at it with # followed by that same id.',
            'The example below is a small chai shop page. The nav at the top has five bookmarks. Click any of them and the page scrolls to that section.'
          ],
          code: `<nav>
  <a href="#specials">Specials</a>
  <a href="#menu">Menu</a>
  <a href="#location">Location</a>
  <a href="#reviews">Reviews</a>
  <a href="#contact">Contact</a>
</nav>

<header id="top">
  <h1>Chai Corner, Jaipur</h1>
  <p>Kadak chai, samosa and bun maska since 2015.</p>
</header>

<section id="specials">
  <h2>Today's Specials</h2>
  <p>Adrak Chai, Kulhad Masala Chai and Elaichi Chai at Rs 20 per cup.</p>
  <p>Bun Maska with a cup of chai at Rs 45.</p>
  <a href="#top">Back to top</a>
</section>

<section id="menu">
  <h2>Full Menu</h2>
  <p>Chai, coffee, cold drinks, snacks and sweets.</p>
  <p>Ask at the counter for the seasonal menu.</p>
  <a href="#top">Back to top</a>
</section>

<section id="location">
  <h2>Location</h2>
  <p>Corner shop near the old bus stand, Jaipur.</p>
  <p>Open 7 AM to 10 PM, every day.</p>
  <a href="#top">Back to top</a>
</section>

<section id="reviews">
  <h2>Reviews</h2>
  <p>"Best adrak chai in the city." - Ravi, regular customer</p>
  <p>"Bun maska is always warm." - Priya, college student</p>
  <a href="#top">Back to top</a>
</section>

<section id="contact">
  <h2>Contact</h2>
  <p>Call +91 12345 67890 or write to hello@chaicorner.in</p>
  <a href="#top">Back to top</a>
</section>`,
          css: `nav a {
  margin-right: 12px;
  color: #6b3f1d;
  font-weight: bold;
  text-decoration: none;
}

section {
  margin-top: 24px;
  padding: 12px 16px;
  border-left: 4px solid #d97706;
  background: #fffbeb;
  scroll-margin-top: 16px;
}`,
          note: 'The id value is case sensitive and must be unique on the page. If two elements have id="menu", the bookmark only jumps to the first one.'
        },
        {
          heading: 'Back to Top Link',
          paragraphs: [
            'A Back to top link is a bookmark that points to the top of the page. It only works when the page is tall enough to scroll. If the whole page fits on the screen, the click has nothing to move to.',
            'href="#" goes to the top of the page and does not need an id. href="#top" jumps to the element that has id="top", such as a header. Both examples below have enough content to scroll, so the link can be tested in the preview.'
          ],
          code: `<p>Scroll down, then click Back to top.</p>

<p>Masala Chai - Rs 20</p>
<p>Adrak Chai - Rs 20</p>
<p>Kulhad Chai - Rs 25</p>
<p>Elaichi Chai - Rs 25</p>
<p>Paan Chai - Rs 30</p>
<p>Kesar Chai - Rs 40</p>
<p>Bun Maska - Rs 45</p>
<p>Samosa - Rs 15</p>
<p>Kachori - Rs 20</p>
<p>Aloo Tikki - Rs 35</p>
<p>Masala Maggi - Rs 40</p>
<p>Cold Coffee - Rs 60</p>
<p>Lemon Soda - Rs 30</p>
<p>Sweet Lassi - Rs 50</p>
<p>Rasmalai - Rs 55</p>
<p>Gulab Jamun - Rs 25</p>
<p>Seasonal Special - Ask at the counter</p>

<a href="#">Back to top</a>`,
          code2: `<h1 id="top">Chai Corner, Jaipur</h1>
<p>Scroll down, then click Back to top.</p>

<p>Masala Chai - Rs 20</p>
<p>Adrak Chai - Rs 20</p>
<p>Kulhad Chai - Rs 25</p>
<p>Elaichi Chai - Rs 25</p>
<p>Paan Chai - Rs 30</p>
<p>Kesar Chai - Rs 40</p>
<p>Bun Maska - Rs 45</p>
<p>Samosa - Rs 15</p>
<p>Kachori - Rs 20</p>
<p>Aloo Tikki - Rs 35</p>
<p>Masala Maggi - Rs 40</p>
<p>Cold Coffee - Rs 60</p>
<p>Lemon Soda - Rs 30</p>
<p>Sweet Lassi - Rs 50</p>
<p>Rasmalai - Rs 55</p>
<p>Gulab Jamun - Rs 25</p>
<p>Seasonal Special - Ask at the counter</p>

<a href="#top">Back to top</a>`,
          table: {
            headers: ['href value', 'Where the page goes'],
            rows: [
              ['href="#"', 'Top of the page'],
              ['href="#top"', 'Element with id="top"'],
              ['href="#menu"', 'Element with id="menu"'],
              ['href="/about#team"', 'Team section on the /about page']
            ]
          },
          quiz: {
            question: 'Which href jumps to the element with id="location"?',
            options: ['href="location"', 'href="#location"', 'href="@location"', 'href="go-location"'],
            answer: 1
          },
          note: 'In the preview, scroll down first and then click Back to top. The # symbol tells the browser to look for an id on the same page. Without it, href="location" would look for a separate file called location.'
        }
      ]
    },
    {
      id: 'classes-ids-summary',
      title: 'Chapter Summary & Tags',
      sections: [
        {
          heading: 'Chapter Summary',
          paragraphs: [
            'Classes and ids both name elements, so CSS and links can find them. Classes are for groups of elements. Ids are for one unique element.',
            'Use a class when the same style is needed in many places. Use an id when you need to target one element, such as a bookmark or a single banner.'
          ],
          table: {
            headers: ['Attribute', 'Written as', 'Used in CSS as', 'Used in a link as'],
            rows: [
              ['class', 'class="card"', '.card', 'Not used in links'],
              ['id', 'id="contact"', '#contact', 'href="#contact"'],
              ['Back to top', 'n/a', 'n/a', 'href="#"']
            ]
          },
          note: 'Try adding class="highlight" to one section in the bookmark example, then add a .highlight rule in the CSS tab and run it. Seeing the style change is a quick way to understand how class selectors work.'
        }
      ]
    }
  ]
},

// =========================================================================
// 12. HTML Buttons
// =========================================================================
{
  id: 'html-buttons',
  title: '12. HTML Buttons',
  compilerPreset: 'htmlintro',
  subtopics: [
    {
      id: 'button-basics',
      title: 'HTML Buttons',
      sections: [
        {
          heading: 'The button Element',
          paragraphs: [
            'The button element creates a clickable button. Put the label text between the opening and closing tags. Unlike an input button, a button element can hold other HTML inside it.',
            'In the example below, the first button is a plain label. The second button has a bold word inside, which shows that a button can contain inline tags.'
          ],
          code: `<button>Order Chai</button>
<button>Order <strong>Adrak Chai</strong> now</button>`,
          note: 'Clicking these buttons does nothing yet, because no JavaScript is attached. A button only describes what it looks like. Telling it what to do needs JavaScript, which is a separate topic.'
        },
        {
          heading: 'Button Types',
          paragraphs: [
            'The type attribute tells the browser what job the button does. There are three values: button, submit and reset.',
            'type="button" is a plain button with no built-in action. A submit button sends its form to the server. A reset button clears the form fields back to their starting values. A button without a type attribute behaves like submit, so it is a good habit to always write the type.'
          ],
          code: `<button type="button">Add to Cart</button>
<button type="submit">Place Order</button>
<button type="reset">Clear Order</button>`,
          table: {
            headers: ['type value', 'What it does'],
            rows: [
              ['button', 'Plain button, no built-in action'],
              ['submit', 'Sends the form it belongs to'],
              ['reset', 'Clears the form fields to their starting values']
            ]
          },
          quiz: {
            question: 'What is the default type of a button that has no type attribute?',
            options: ['button', 'submit', 'reset', 'link'],
            answer: 1
          },
          note: 'Forms and their data are covered in a later topic. For now, just remember that type="button" is the safe choice when a button should not send anything.'
        }
      ]
    },
    {
      id: 'button-styling',
      title: 'Styling Buttons',
      sections: [
        {
          heading: 'Styling a Button with CSS',
          paragraphs: [
            'Buttons look plain by default. You can style them with a class and CSS, the same way you styled other elements in the earlier topics.',
            'Give each button a class, then write the look in the CSS tab. Here the primary button is brown and the secondary button is outlined.'
          ],
          code: `<button class="btn btn-primary">Order Chai</button>
<button class="btn btn-outline">View Menu</button>`,
          css: `.btn {
  padding: 10px 20px;
  font-size: 16px;
  border-radius: 6px;
  cursor: pointer;
}

.btn-primary {
  background-color: #92400e;
  color: #ffffff;
  border: none;
}

.btn-outline {
  background-color: #ffffff;
  color: #92400e;
  border: 2px solid #92400e;
}`,
          quiz: {
            question: 'Which CSS property changes the fill colour behind the text of a button?',
            options: ['color', 'background-color', 'font-color', 'button-fill'],
            answer: 1
          },
          note: 'color changes the text colour. background-color changes the colour behind the text. Mixing these two up is one of the most common mistakes with buttons.'
        },
        {
          heading: 'Hover, Focus & Cursor',
          paragraphs: [
            'A good button gives feedback. The :hover state changes the look when the mouse is over it, and the :focus-visible state shows a clear outline when the button is selected with the keyboard.',
            'cursor: pointer changes the mouse arrow to a hand, which tells the user the element can be clicked.'
          ],
          code: `<button class="btn btn-primary">Pay Now</button>
<button class="btn btn-primary">Add Extra Ginger</button>`,
          css: `.btn-primary:hover {
  background-color: #b45309;
}

.btn-primary:focus-visible {
  outline: 3px solid #fde68a;
  outline-offset: 2px;
}`,
          table: {
            headers: ['State', 'When it applies', 'Example use'],
            rows: [
              [':hover', 'Mouse is over the button', 'Darker background'],
              [':focus-visible', 'Button is selected with the keyboard', 'Visible outline'],
              [':active', 'Button is being pressed', 'Slightly smaller size']
            ]
          },
          note: 'Hover the buttons in the preview to see the colour change. Use Tab in the preview to move focus between buttons and watch the outline.'
        },
        {
          heading: 'Button Sizes & Shapes',
          paragraphs: [
            'You can make a set of buttons in different sizes by using classes. Round corners make the button look softer, and a large border-radius gives a pill shape.'
          ],
          code: `<button class="btn btn-small">Chai</button>
<button class="btn btn-medium">Masala Chai</button>
<button class="btn btn-large">Chai Combo Meal</button>`,
          css: `.btn {
  background-color: #92400e;
  color: #ffffff;
  border: none;
  border-radius: 999px;
  cursor: pointer;
}

.btn-small { padding: 4px 10px; font-size: 12px; }
.btn-medium { padding: 8px 16px; font-size: 16px; }
.btn-large { padding: 14px 28px; font-size: 20px; }`,
          note: 'Give the button a fixed width only when you need every button to be the same size. Otherwise, let the padding decide the width based on the text.'
        }
      ]
    },
    {
      id: 'button-states',
      title: 'Disabled & Button Groups',
      sections: [
        {
          heading: 'Disabled Buttons',
          paragraphs: [
            'Add the disabled attribute to stop a button from being clicked. It is a true or false attribute, so you only write the word disabled. There is no value needed.',
            'Disabled buttons are useful when an action is not allowed yet, for example when the cart is empty. Style them in CSS so the user can see they are not active.'
          ],
          code: `<button class="btn btn-primary">Place Order</button>
<button class="btn btn-primary" disabled>Place Order (cart empty)</button>`,
          css: `.btn-primary {
  background-color: #92400e;
  color: #ffffff;
  border: none;
  padding: 10px 18px;
  border-radius: 6px;
  cursor: pointer;
}

.btn-primary:disabled {
  background-color: #d6d3d1;
  color: #78716c;
  cursor: not-allowed;
}`,
          quiz: {
            question: 'Which attribute stops a button from being clicked?',
            options: ['readonly', 'disabled', 'locked', 'off'],
            answer: 1
          },
          note: 'A disabled button cannot be clicked and is skipped when using the Tab key. Use :disabled in CSS to change how it looks.'
        },
        {
          heading: 'Groups of Buttons',
          paragraphs: [
            'Buttons sit inline by default, so they line up in a row with spaces between them. If you want them to sit neatly in a row with equal gaps, wrap them in a div and use flexbox.'
          ],
          code: `<div class="button-row">
  <button class="btn btn-outline">Less Sugar</button>
  <button class="btn btn-outline">Extra Ginger</button>
  <button class="btn btn-outline">Kulhad Serve</button>
</div>`,
          css: `.button-row {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.btn-outline {
  background-color: #ffffff;
  color: #92400e;
  border: 2px solid #92400e;
  padding: 8px 14px;
  border-radius: 6px;
  cursor: pointer;
}`,
          note: 'gap adds space between flex items. flex-wrap: wrap moves the buttons to the next line on a small screen instead of squeezing them.'
        }
      ]
    },
    {
      id: 'button-reference',
      title: 'Button Reference & Summary',
      sections: [
        {
          heading: 'Button Attributes',
          paragraphs: [
            'Here are the attributes you will use most with the button element. Not every attribute matters for every button, but knowing the list helps when you read other people\'s code.'
          ],
          table: {
            headers: ['Attribute', 'Purpose', 'Example'],
            rows: [
              ['type', 'Sets the job of the button', 'type="button"'],
              ['disabled', 'Stops clicks and focus', 'disabled'],
              ['name', 'Name sent with the form data', 'name="size"'],
              ['value', 'Value sent with the form data', 'value="large"'],
              ['class', 'Applies CSS styles', 'class="btn btn-primary"'],
              ['id', 'Unique name for one button', 'id="place-order"']
            ]
          },
          note: 'For the full list of tags and attributes, see the MDN Web Docs element index at developer.mozilla.org.'
        },
        {
          heading: 'Chapter Summary',
          paragraphs: [
            'A button is an element you click. Its type attribute decides what it does, and CSS decides how it looks. Use disabled when an action is not allowed right now.'
          ],
          code: `<button type="button" class="btn btn-primary">Order Chai</button>
<button type="button" class="btn btn-outline" disabled>Sold Out</button>`,
          css: `.btn {
  padding: 10px 18px;
  border-radius: 6px;
  cursor: pointer;
}

.btn-primary {
  background-color: #92400e;
  color: #ffffff;
  border: none;
}

.btn-outline {
  background-color: #ffffff;
  color: #92400e;
  border: 2px solid #92400e;
}

.btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}`,
          note: 'Try changing the class on the first button from btn-primary to btn-outline, then run it. The button changes look without touching the HTML structure, which is the main idea behind separating content from styling.'
        }
      ]
    }
  ]
},

// =========================================================================
// 13. HTML Forms
// =========================================================================
{
  id: 'html-forms',
  title: '13. HTML Forms',
  compilerPreset: 'htmlintro',
  subtopics: [
    {
      id: 'form-basics',
      title: 'HTML Forms',
      sections: [
        {
          heading: 'The form Element',
          paragraphs: [
            'A form collects information from the user and sends it to a server. The form element is the container, and every field that belongs to the same request goes inside it.',
            'Only the fields inside the opening and closing form tags are sent together. The example below is a small order card for the chai shop.'
          ],
          code: `<form class="order-form" onsubmit="return false">
  <p>Ready to order your chai?</p>
  <input type="text" name="item" value="Adrak Chai">
  <button type="submit">Send Order</button>
</form>`,
          css: `.order-form {
  max-width: 320px;
  padding: 16px;
  border: 1px solid #d6d3d1;
  border-radius: 8px;
  background: #fffbeb;
}`,
          note: 'Forms cannot be nested. If you put a form inside another form, the browser ignores the inner form tag.'
        },
        {
          heading: 'Labels & the for Attribute',
          paragraphs: [
            'A label gives a field a readable name. Connect it to the field with the for attribute on the label and the id attribute on the input. The two values must match exactly.',
            'When the label is linked, clicking its text moves the cursor into the field. Screen readers also read the label out loud when the user reaches that field.'
          ],
          code: `<form class="order-form">
  <label for="cust-name">Your name</label><br>
  <input type="text" id="cust-name" name="customer_name"><br><br>

  <label for="cust-phone">Phone number</label><br>
  <input type="text" id="cust-phone" name="phone">
</form>`,
          css: `.order-form label {
  font-weight: bold;
  color: #78350f;
}

.order-form input {
  width: 220px;
  padding: 6px 8px;
  border: 1px solid #a8a29e;
  border-radius: 4px;
}`,
          quiz: {
            question: 'Which attribute on the label connects it to an input?',
            options: ['name', 'for', 'href', 'type'],
            answer: 1
          },
          note: 'The for and id values are case sensitive. If they do not match, the label still shows, but it is not linked to the input.'
        },
        {
          heading: 'The name Attribute',
          paragraphs: [
            'Every field that should be sent needs a name attribute. When the form is submitted, the browser sends pairs like name=value to the server.',
            'The id is for the page and the label. The name is for the data. A field without a name is skipped, even if it shows a value.'
          ],
          code: `<form>
  <input type="text" name="customer_name" value="Meera"><br>
  <input type="text" value="Not sent, no name"><br>
  <input type="text" name="phone" value="98765 43210">
</form>`,
          note: 'Use short lowercase names with underscores, such as customer_name. The server reads these names, so they must match exactly in the server code.'
        }
      ]
    },
    {
      id: 'form-choices',
      title: 'Radio & Checkbox',
      sections: [
        {
          heading: 'Radio Buttons',
          paragraphs: [
            'Radio buttons let the user choose exactly one option from a group. Every radio in the same group must share the same name. If the names differ, each radio becomes its own group, and the user can tick all of them.',
            'Add checked to one radio to select it when the page loads. Only one radio in a group can be checked at a time.'
          ],
          code: `<p>Choose your chai size:</p>
<form>
  <input type="radio" id="size-small" name="chai_size" value="small">
  <label for="size-small">Small (Rs 15)</label><br>

  <input type="radio" id="size-medium" name="chai_size" value="medium" checked>
  <label for="size-medium">Medium (Rs 20)</label><br>

  <input type="radio" id="size-large" name="chai_size" value="large">
  <label for="size-large">Large (Rs 30)</label>
</form>`,
          quiz: {
            question: 'What must all radio buttons in one group share?',
            options: ['id', 'name', 'class', 'value'],
            answer: 1
          },
          note: 'If the user has to pick one of several options, use radios. For a single yes or no answer, use one checkbox.'
        },
        {
          heading: 'Checkboxes',
          paragraphs: [
            'Checkboxes let the user pick zero, one or many options. Each checkbox works on its own, so ticking one does not clear the others.',
            'An unticked checkbox sends nothing. Checkboxes that share a name send one entry for every ticked box, and the server receives them together.'
          ],
          code: `<p>Add extras to your chai:</p>
<form>
  <input type="checkbox" id="extra-ginger" name="extra" value="ginger">
  <label for="extra-ginger">Extra ginger</label><br>

  <input type="checkbox" id="extra-cardamom" name="extra" value="cardamom" checked>
  <label for="extra-cardamom">Cardamom</label><br>

  <input type="checkbox" id="extra-honey" name="extra" value="honey">
  <label for="extra-honey">Honey</label>
</form>`,
          table: {
            headers: ['Feature', 'Radio', 'Checkbox'],
            rows: [
              ['Shape', 'Round circle', 'Square box'],
              ['How many can be picked', 'Only one per group', 'Any number'],
              ['Typical use', 'Pick a size', 'Pick extras']
            ]
          },
          note: 'A single checkbox with no other checkboxes in its group works well for a question like "Send me offer updates on WhatsApp?".'
        }
      ]
    },
    {
      id: 'form-actions',
      title: 'Action, Method & Buttons',
      sections: [
        {
          heading: 'The action Attribute',
          paragraphs: [
            'The action attribute tells the browser where to send the form data when it is submitted. The value is a URL, usually a server page that handles the order.',
            'In the preview, the page does not really leave, because onsubmit="return false" stops the browser from navigating. This line is only for the demo. On a real site you do not write it. The second block shows the request the browser would send when the user clicks Place Order.'
          ],
          code: `<form action="/place-order" method="post" onsubmit="return false">
  <label for="order-item">Item</label><br>
  <input type="text" id="order-item" name="item" value="Adrak Chai"><br><br>
  <button type="submit">Place Order</button>
</form>`,
          code2: `POST /place-order
Content-Type: application/x-www-form-urlencoded

item=Adrak+Chai`,
          note: 'The request has three parts: the method (POST), the path from action (/place-order), and the data as name=value pairs. The field name comes from the name attribute, not from the id or the label text.'
        },
        {
          heading: 'The method Attribute: GET and POST',
          paragraphs: [
            'The method attribute chooses how the data travels. GET adds the data to the address after a ? sign. POST sends it in the body of the request, so it stays out of the address bar.',
            'The default method is GET. Use POST for orders, logins and personal details such as a phone number. With method="get", the search form below would send the browser to /search-chai?flavour=masala, but the demo stops that navigation.'
          ],
          code: `<form action="/search-chai" method="get" onsubmit="return false">
  <input type="text" name="flavour" value="masala">
  <button type="submit">Search</button>
</form>

<form action="/place-order" method="post" onsubmit="return false">
  <input type="text" name="phone" value="98765 43210">
  <button type="submit">Order</button>
</form>`,
          table: {
            headers: ['Feature', 'GET', 'POST'],
            rows: [
              ['Where the data goes', 'In the URL after ?', 'In the request body'],
              ['Visible in the address bar', 'Yes', 'No'],
              ['Good for', 'Search and filters', 'Orders, logins, personal data'],
              ['Can be bookmarked', 'Yes', 'No']
            ]
          },
          quiz: {
            question: 'What is the default method of a form when no method attribute is given?',
            options: ['POST', 'GET', 'PUT', 'DELETE'],
            answer: 1
          },
          note: 'GET values are stored in browser history and server logs. Never send a password with method="get".'
        },
        {
          heading: 'Submit & Reset Buttons',
          paragraphs: [
            'A button with type="submit" sends the form it belongs to. A button with type="reset" sets every field in its form back to the value it had when the page loaded.',
            'A button inside a form with no type attribute acts as a submit button. Write type="submit" or type="reset" so the intent is clear to anyone reading the code. Try typing in the Less field, then click Clear. The text goes back to its starting value.'
          ],
          code: `<form action="/place-order" method="post" onsubmit="return false">
  <input type="text" name="sugar" value="Less">
  <button type="submit">Place Order</button>
  <button type="reset">Clear</button>
</form>`,
          table: {
            headers: ['type value', 'What it does'],
            rows: [
              ['submit', 'Sends the form it belongs to'],
              ['reset', 'Sets every field back to its starting value']
            ]
          },
          quiz: {
            question: 'Which element sends the form when it is clicked?',
            options: [
              'A button with type="reset"',
              'An a element with href',
              'A button with type="submit"',
              'A label element'
            ],
            answer: 2
          },
          note: 'Reset deletes everything the user typed, so it is easy to click by mistake. Keep it away from the submit button.'
        }
      ]
    },
    {
      id: 'form-controls',
      title: 'Select, Textarea & Summary',
      sections: [
        {
          heading: 'Select Dropdown',
          paragraphs: [
            'The select element creates a dropdown list. Each choice is an option element inside it. The value attribute on the option is what gets sent, and the text between the option tags is what the user sees.',
            'Add selected to an option to make it the default choice.'
          ],
          code: `<label for="milk">Choose milk</label>
<select id="milk" name="milk">
  <option value="full-cream">Full cream</option>
  <option value="toned" selected>Toned milk</option>
  <option value="oat">Oat milk</option>
  <option value="none">No milk (black chai)</option>
</select>`,
          note: 'The text shown to the user and the value sent to the server can be different. Here the server receives "toned" while the user sees "Toned milk".'
        },
        {
          heading: 'Textarea',
          paragraphs: [
            'Use textarea for a message that can run to several lines. Unlike input, it has an opening and a closing tag, and the text between them is the starting value.',
            'rows sets the visible height and cols sets the width. CSS can change both more precisely.'
          ],
          code: `<label for="note">Special instructions</label><br>
<textarea id="note" name="note" rows="4" cols="30">Less sugar, extra hot, serve in a kulhad.</textarea>`,
          css: `textarea {
  padding: 8px;
  border: 1px solid #a8a29e;
  border-radius: 6px;
}`,
          note: 'Do not use a value attribute on textarea. It does not work there. The text between the tags is the value.'
        },
        {
          heading: 'Fieldset & Legend',
          paragraphs: [
            'A fieldset groups related fields together. The legend gives that group a title, and the browser draws a box around the group. This makes long forms easier to read.'
          ],
          code: `<form action="/place-order" method="post" onsubmit="return false">
  <fieldset>
    <legend>Your Details</legend>

    <label for="d-name">Name</label>
    <input type="text" id="d-name" name="name"><br><br>

    <label for="d-city">City</label>
    <input type="text" id="d-city" name="city">
  </fieldset>
</form>`,
          css: `fieldset {
  padding: 12px 16px;
  border: 2px solid #d97706;
  border-radius: 8px;
  background: #fffbeb;
}

legend {
  padding: 0 6px;
  font-weight: bold;
  color: #92400e;
}`,
          note: 'Put the legend as the first child of the fieldset. The browser uses it as the title of the box.'
        },
        {
          heading: 'Chapter Summary',
          paragraphs: [
            'A form collects input and sends it to a server. Each field needs a label and a name. The action and method decide where the data goes and how it travels.'
          ],
          table: {
            headers: ['Element', 'Used for', 'Key attribute'],
            rows: [
              ['form', 'Wraps all the fields', 'action, method'],
              ['label', 'Text that names a field', 'for'],
              ['input (radio, checkbox)', 'Pick one or many options', 'name, checked'],
              ['select', 'Dropdown list', 'name'],
              ['textarea', 'Multi line text', 'rows, cols'],
              ['fieldset', 'Groups related fields', 'legend inside']
            ]
          },
          note: 'For the full list of form tags and attributes, see the MDN Web Docs element index at developer.mozilla.org.'
        }
      ]
    }
  ]
},

// =========================================================================
// 14. HTML Input Types
// =========================================================================
{
  id: 'html-input-types',
  title: '14. HTML Input Types',
  compilerPreset: 'htmlintro',
  subtopics: [
    {
      id: 'input-text-types',
      title: 'Text, Password & Readonly',
      sections: [
        {
          heading: 'Text and Password Inputs',
          paragraphs: [
            'type="text" is the default, so an input with no type attribute is a single line text box. type="password" looks almost the same, but the typed characters show as dots or stars.',
            'Masking only hides the text from people standing nearby. The value is still sent as plain text, so a password field should only be used on a site served over HTTPS.'
          ],
          code: `<form>
  <label for="shop-user">Shop username</label><br>
  <input type="text" id="shop-user" name="username" value="chai_lover"><br><br>

  <label for="shop-pass">Password</label><br>
  <input type="password" id="shop-pass" name="password">
</form>`,
          quiz: {
            question: 'Which input type hides the characters the user types?',
            options: ['text', 'hidden', 'password', 'secret'],
            answer: 2
          },
          note: 'Masking is only a display trick. It does not encrypt anything, so the server must still store and handle the password safely.'
        },
        {
          heading: 'Email, Search, Tel & URL',
          paragraphs: [
            'These types are text boxes with extra information for the browser. On a phone, email, tel and url each open a keyboard that suits the data, and search adds a clear button in many browsers.',
            'The browser also checks the format of email and url when the form is sent. The rules for those checks are in the Form Validation section further down this topic.'
          ],
          code: `<form>
  <label for="find-chai">Search the menu</label><br>
  <input type="search" id="find-chai" name="q" placeholder="Try masala"><br><br>

  <label for="phone">Phone number</label><br>
  <input type="tel" id="phone" name="phone" placeholder="9876543210"><br><br>

  <label for="mail">Email</label><br>
  <input type="email" id="mail" name="email" placeholder="you@example.com"><br><br>

  <label for="site">Your website</label><br>
  <input type="url" id="site" name="website" placeholder="https://example.com">
</form>`,
          table: {
            headers: ['type', 'Mobile keyboard', 'Extra behaviour'],
            rows: [
              ['text', 'Normal keyboard', 'None'],
              ['search', 'Keyboard with a Search key', 'Clear button in many browsers'],
              ['tel', 'Number pad', 'None by itself'],
              ['email', 'Keyboard with @ key', 'Format is checked on submit'],
              ['url', 'Keyboard with / and .com keys', 'Format is checked on submit']
            ]
          },
          quiz: {
            question: 'Which input type adds a clear button to the box in many browsers?',
            options: ['text', 'search', 'tel', 'url'],
            answer: 1
          },
          note: 'tel does not check the shape of the number on its own. Use the pattern rule from the Form Validation section to set a fixed shape.'
        },
        {
          heading: 'Readonly & Disabled Fields',
          paragraphs: [
            'readonly shows a value the user cannot change, but the value is still sent with the form. The user can still select and copy readonly text.',
            'disabled blocks the field completely. A disabled field is not sent with the form at all, so the server never receives it.'
          ],
          code: `<form>
  <label for="ref">Order reference</label><br>
  <input type="text" id="ref" name="ref" value="CHAI-1042" readonly><br><br>

  <label for="coupon">Coupon (not active yet)</label><br>
  <input type="text" id="coupon" name="coupon" value="CHAIFEST" disabled>
</form>`,
          table: {
            headers: ['Attribute', 'User can edit?', 'Sent with the form?'],
            rows: [
              ['readonly', 'No', 'Yes'],
              ['disabled', 'No', 'No']
            ]
          },
          quiz: {
            question: 'Which attribute stops the user from changing a value but still sends it with the form?',
            options: ['disabled', 'readonly', 'hidden', 'placeholder'],
            answer: 1
          },
          note: 'readonly only works on text-like fields. For a checkbox or radio that should not change, use disabled instead.'
        }
      ]
    },
    {
      id: 'input-number-date',
      title: 'Number, Range & Date',
      sections: [
        {
          heading: 'Number Input',
          paragraphs: [
            'type="number" accepts only numbers and shows small up and down arrows. The step attribute decides how much each arrow click changes the value.',
            'The default step is 1, so decimals are rejected unless you set a smaller step such as 0.5. Use number for amounts you calculate with, such as cups or spoons. For codes like a PIN, use text, because leading zeros can disappear in a number field.'
          ],
          code: `<form>
  <label for="cups">Number of cups</label><br>
  <input type="number" id="cups" name="cups" value="2" step="1"><br><br>

  <label for="sugar-spoons">Sugar spoons (half spoon steps)</label><br>
  <input type="number" id="sugar-spoons" name="sugar" value="1" step="0.5">
</form>`,
          quiz: {
            question: 'Which attribute sets how much one arrow click adds or removes?',
            options: ['max', 'step', 'min', 'size'],
            answer: 1
          },
          note: 'The smallest and largest values for number, date and similar fields are explained in the Form Validation section.'
        },
        {
          heading: 'Range Slider',
          paragraphs: [
            'type="range" creates a slider. The user drags it to a rough value, so the exact number matters less than the position. It uses min, max and step like a number field, and the default range is 0 to 100.',
            'A slider does not show its value on its own. The example places the current value in a span next to it.'
          ],
          code: `<form>
  <label for="sweet">Sweetness level</label><br>
  <input type="range" id="sweet" name="sweetness" min="0" max="5" step="1" value="2">
  <span>2 out of 5</span>
</form>`,
          css: `input[type="range"] {
  width: 200px;
  accent-color: #92400e;
}`,
          note: 'The span here always shows 2 out of 5. Updating it when the slider moves needs a small JavaScript event, which is a separate topic.'
        },
        {
          heading: 'Date, Time, Week & Month',
          paragraphs: [
            'These types open a picker in most browsers. The picker shows dates in the user\'s own language and format, but the value sent to the server always uses one fixed pattern.',
            'The table shows the format each type sends, so your server code knows what to expect.'
          ],
          code: `<form>
  <label for="pickup-date">Pickup date</label><br>
  <input type="date" id="pickup-date" name="pickup_date"><br><br>

  <label for="pickup-time">Pickup time</label><br>
  <input type="time" id="pickup-time" name="pickup_time" value="16:30"><br><br>

  <label for="event-week">Catering week</label><br>
  <input type="week" id="event-week" name="event_week"><br><br>

  <label for="sub-month">Subscription month</label><br>
  <input type="month" id="sub-month" name="sub_month"><br><br>

  <label for="delivery">Delivery date and time</label><br>
  <input type="datetime-local" id="delivery" name="delivery">
</form>`,
          table: {
            headers: ['type', 'Value format', 'Example value'],
            rows: [
              ['date', 'YYYY-MM-DD', '2025-03-15'],
              ['time', 'HH:MM', '16:30'],
              ['week', 'YYYY-Www', '2025-W11'],
              ['month', 'YYYY-MM', '2025-03'],
              ['datetime-local', 'YYYY-MM-DDTHH:MM', '2025-03-15T16:30']
            ]
          },
          quiz: {
            question: 'What is the value format sent by type="date"?',
            options: ['DD/MM/YYYY', 'YYYY-MM-DD', 'MM-DD-YY', 'Any text'],
            answer: 1
          },
          note: 'Many people in India write dates as DD/MM/YYYY, but the browser always sends YYYY-MM-DD. Your server must expect that fixed format.'
        }
      ]
    },
    {
      id: 'input-color-file',
      title: 'Color, File, Hidden & Image',
      sections: [
        {
          heading: 'Color Picker',
          paragraphs: [
            'type="color" opens a colour picker. The value is always a hex code with a # and six digits, such as #92400e. The value attribute sets the starting colour.',
            'Writing a colour name such as brown is not valid here, so the picker falls back to black.'
          ],
          code: `<form>
  <label for="tea-color">Pick a tea colour</label><br>
  <input type="color" id="tea-color" name="tea_color" value="#b45309">
</form>`,
          note: 'Use the picker to find a colour visually, then copy the hex code it gives you if you want the same colour in CSS.'
        },
        {
          heading: 'File Upload',
          paragraphs: [
            'type="file" shows a Choose File button. The accept attribute limits which file types the picker shows, such as image/* for any image or .pdf for PDF files. multiple lets the user select more than one file.',
            'A file is only sent when the form uses method="post" and enctype="multipart/form-data". Without enctype, the browser sends only the file name.'
          ],
          code: `<form action="/upload-menu" method="post" enctype="multipart/form-data">
  <label for="menu-photo">Upload a photo of your order</label><br>
  <input type="file" id="menu-photo" name="menu_photo" accept="image/*"><br><br>

  <label for="receipts">Upload receipts (more than one allowed)</label><br>
  <input type="file" id="receipts" name="receipts" accept=".pdf,.jpg,.png" multiple>
</form>`,
          note: 'The compiler preview only shows the picker. A real upload needs a server page that reads the file from the request.'
        },
        {
          heading: 'Hidden Input',
          paragraphs: [
            'type="hidden" stores a value that is sent with the form but never shown on the page. The user cannot see it or change it. Sites often use it to pass a branch name or an order source to the server.',
            'Hidden does not mean secret. Anyone can read a hidden input in the page source, so never store a price or a password in one.'
          ],
          code: `<form action="/place-order" method="post">
  <input type="hidden" name="shop_branch" value="jaipur-old-bus-stand">
  <input type="hidden" name="order_source" value="website">

  <label for="order-item">Item</label><br>
  <input type="text" id="order-item" name="item" value="Adrak Chai"><br><br>

  <button type="submit">Place Order</button>
</form>`,
          quiz: {
            question: 'Which input type stores data that is sent with the form but never shown to the user?',
            options: ['text', 'hidden', 'secret', 'placeholder'],
            answer: 1
          },
          note: 'Treat anything in a hidden input as visible to the user, because it can be read from the page source.'
        },
        {
          heading: 'Image & Button Inputs',
          paragraphs: [
            'type="image" turns a picture into a submit button. When the user clicks it, the form is sent. The src attribute gives the image path, and alt text appears if the picture cannot load.',
            'type="button" does nothing by itself. It is only a plain clickable box, and it becomes useful once a script is attached to it.'
          ],
          code: `<form action="/order-chai" method="post">
  <input type="image" src="/images/chai-cup.jpg" alt="Order chai" width="60" height="60">
</form>

<form>
  <input type="button" value="Show Price">
</form>`,
          note: 'A button element is easier to style than input type="button", so new code usually uses <button type="button"> instead.'
        }
      ]
    },
    {
      id: 'form-validation',
      title: 'Form Validation Rules',
      sections: [
        {
          heading: 'What is Form Validation?',
          paragraphs: [
            'Form validation means checking that the data the user typed is correct before the form is sent. The browser does most of this work for you, so no JavaScript is needed for the basic checks.',
            'You can make a field required, ask for an email with an @ sign, or limit a code to a fixed length. If a rule fails, the browser stops the submit and shows a message next to the field.'
          ],
          note: 'Validation runs when the user clicks submit. The message text and style depend on the browser and its language.'
        },
        {
          heading: 'Required Fields',
          paragraphs: [
            'The required attribute says a field must be filled before the form can be sent.',
            'If the user clicks submit with an empty required field, the browser shows a message on that field and sends nothing. If one radio in a group is required, the browser asks for a choice from that group.'
          ],
          code: `<form action="/place-order" method="post">
  <label for="v-name">Your name (required)</label><br>
  <input type="text" id="v-name" name="name" required><br><br>

  <button type="submit">Place Order</button>
</form>`,
          quiz: {
            question: 'Which attribute makes a field mandatory?',
            options: ['optional', 'required', 'must', 'needed'],
            answer: 1
          },
          note: 'Add required only to the fields the server really needs. Too many required fields make the form annoying to fill.'
        },
        {
          heading: 'Validation by Input Type',
          paragraphs: [
            'Some input types check the value by themselves. A type="email" field only accepts text that looks like an email address, such as name@example.com. A type="url" field needs a full web address that starts with a scheme such as https://.',
            'type="tel" and type="text" do not check the shape of the value. For that, you need the pattern attribute, which is explained in the Patterns section below.'
          ],
          code: `<form action="/order-chai" method="post">
  <label for="v-mail">Email</label><br>
  <input type="email" id="v-mail" name="email" required><br><br>

  <label for="v-site">Website</label><br>
  <input type="url" id="v-site" name="website">

  <button type="submit">Send</button>
</form>`,
          note: 'A field that is empty is not checked for format. An optional email field stays valid when it is left blank.'
        },
        {
          heading: 'Text Length: minlength and maxlength',
          paragraphs: [
            'minlength sets the least number of characters the user must type. maxlength sets the most. Both count characters, not words.',
            'maxlength also stops the user typing once the limit is reached. minlength does not stop typing. It only shows a message when the form is sent with too few characters.'
          ],
          code: `<form action="/create-account" method="post">
  <label for="v-user">Username (4 to 12 characters)</label><br>
  <input type="text" id="v-user" name="username" minlength="4" maxlength="12" required><br><br>

  <label for="v-coupon">Coupon code (up to 8 characters)</label><br>
  <input type="text" id="v-coupon" name="coupon" maxlength="8">
</form>`,
          quiz: {
            question: 'Which attribute sets the least number of characters the user must type?',
            options: ['minlength', 'maxlength', 'size', 'length'],
            answer: 0
          },
          note: 'maxlength is a hard limit, but the value sent to the server can still be longer if someone edits the HTML. The server should check the length too.'
        },
        {
          heading: 'Numbers: min and max',
          paragraphs: [
            'min and max set the smallest and largest value the user can enter. They work on number, range, date, time and week fields.',
            'If the value is outside the allowed range, the browser shows a message when the form is sent. The example below limits the age to 18 to 99 and the pickup date to 2025 or later.'
          ],
          code: `<form action="/book-tasting" method="post">
  <label for="v-age">Age</label><br>
  <input type="number" id="v-age" name="age" min="18" max="99" required><br><br>

  <label for="v-pickup">Pickup date (2025 or later)</label><br>
  <input type="date" id="v-pickup" name="pickup_date" min="2025-01-01">
</form>`,
          quiz: {
            question: 'Which attribute sets the smallest allowed value?',
            options: ['low', 'min', 'least', 'start'],
            answer: 1
          },
          note: 'min and max use the same value format as the field. For a date, write min="2025-01-01", not 01/01/2025.'
        },
        {
          heading: 'Patterns',
          paragraphs: [
            'The pattern attribute takes a regular expression, which is a short code that describes the shape the value must have. The check runs when the form is sent.',
            'The title attribute gives the message shown when the value does not match. Without a title, the browser shows a generic message, so write a clear one.'
          ],
          code: `<form action="/order-blend" method="post">
  <label for="v-blend">Blend code</label><br>
  <input type="text" id="v-blend" name="blend" placeholder="e.g. ADR-101"
    pattern="[A-Z]{3}-[0-9]{3}"
    title="Three capital letters, a dash, then three digits"
    required><br><br>

  <label for="v-phone">Phone (10 digits)</label><br>
  <input type="tel" id="v-phone" name="phone"
    pattern="[0-9]{10}"
    title="Ten digits, no spaces">
</form>`,
          table: {
            headers: ['Part', 'Meaning'],
            rows: [
              ['[A-Z]', 'One capital letter'],
              ['{3}', 'Repeat the previous part three times'],
              ['[0-9]', 'One digit'],
              ['-', 'A literal dash']
            ]
          },
          quiz: {
            question: 'In a pattern, which part means one digit from 0 to 9?',
            options: ['[0-9]', '{3}', '-', '*'],
            answer: 0
          },
          note: 'pattern works on text, search, url, tel, email and password fields. It does not work on number, date or checkbox fields.'
        }
      ]
    },
    {
      id: 'validation-styling',
      title: 'Styling, Server Check & Summary',
      sections: [
        {
          heading: 'Style Valid and Invalid Fields',
          paragraphs: [
            ':valid and :invalid match fields whose current value passes or fails the checks. You can colour them in CSS so the user sees which field needs fixing.',
            'These styles change while the user types, not only after submit. A required field that is still empty counts as invalid, so it turns red as soon as the page loads.'
          ],
          code: `<form action="/place-order" method="post">
  <label for="s-name">Name (required)</label><br>
  <input type="text" id="s-name" name="name" required><br><br>

  <label for="s-mail">Email</label><br>
  <input type="email" id="s-mail" name="email" value="meera@example.com">
</form>`,
          css: `input:invalid {
  border: 2px solid #dc2626;
}

input:valid {
  border: 2px solid #16a34a;
}`,
          note: 'Do not use colour as the only hint. Some users cannot tell red from green, so also use a text message or an icon.'
        },
        {
          heading: 'Turn Off Validation',
          paragraphs: [
            'Add novalidate to the form tag to turn off the browser checks for the whole form. The form is then sent even when required fields are empty or values are wrong.',
            'Use it when you run your own checks, or when a Save Draft button should send unfinished data.'
          ],
          code: `<form action="/save-draft" method="post" novalidate>
  <label for="d-name">Name (required, but not checked here)</label><br>
  <input type="text" id="d-name" name="name" required><br><br>

  <button type="submit">Save Draft</button>
</form>`,
          note: 'novalidate only affects the browser checks. The server must still check the data before it saves it.'
        },
        {
          heading: 'Always Check on the Server Too',
          paragraphs: [
            'Browser checks are a helpful first step, but they are easy to bypass. A person can edit the HTML, remove the required attribute, or send a request with a tool, and the browser never runs its checks.',
            'The server must repeat every important check before it saves the data. The table shows which checks the browser can help with and which ones only the server can do.'
          ],
          table: {
            headers: ['Check', 'Browser can check?', 'Server must check?'],
            rows: [
              ['Required field is filled', 'Yes', 'Yes'],
              ['Email format', 'Yes', 'Yes'],
              ['Number is within a range', 'Yes', 'Yes'],
              ['Price matches the menu', 'No', 'Yes'],
              ['Item is still in stock', 'No', 'Yes']
            ]
          },
          note: 'Never trust a price or total that comes from a form. Look it up on the server from your own menu data.'
        },
        {
          heading: 'Chapter Summary',
          paragraphs: [
            'Choose the most specific input type for each piece of data. The browser then gives the right keyboard, the right picker and the right checks without extra code.'
          ],
          table: {
            headers: ['What you need', 'Use'],
            rows: [
              ['Single line text', 'type="text"'],
              ['Password', 'type="password"'],
              ['Email address', 'type="email"'],
              ['Phone number', 'type="tel" with a pattern'],
              ['Search box', 'type="search"'],
              ['Website address', 'type="url"'],
              ['Quantity', 'type="number" with step'],
              ['Level between two ends', 'type="range"'],
              ['Date, time, week or month', 'type="date", "time", "week" or "month"'],
              ['Colour', 'type="color"'],
              ['Photo or document', 'type="file"'],
              ['Hidden data for the server', 'type="hidden"'],
              ['Mandatory field', 'required'],
              ['Length limits', 'minlength and maxlength']
            ]
          },
          note: 'For the full list of input types and attributes, see the MDN Web Docs element index at developer.mozilla.org.'
        }
      ]
    }
  ]
},

// =========================================================================
// 15. HTML Practice Set
// =========================================================================
{
  id: 'html-practice-set',
  title: '15. HTML Practice Set',
  compilerPreset: 'htmlintro',
  subtopics: [
    {
      id: 'practice-landing',
      title: 'Assignment 1: Landing Page',
      sections: [
        {
          heading: 'Assignment 1: Chai Corner Landing Page',
          paragraphs: [
            'Look at the webpage design below and recreate it using HTML and basic CSS. Build the top navigation bar, the hero section with heading, text, button and photo, the three feature cards in a row, and the footer bar at the bottom.',
            'Click Try it Yourself below to open the compiler and build the complete webpage.'
          ],
          bullets: [
            'Tags to use: header, nav, a, h1, h3, p, img, div, button, footer.',
            'Place the three cards (Fresh Daily, Kulhad Serve, Fast Pickup) side by side using flexbox.'
          ],
          images: [
            {
              src: '/images/practice-1-landing.png',
              alt: 'Chai Corner landing page reference design',
              caption: 'Assignment 1 — Chai Corner Landing Page'
            }
          ],
          code: `<!-- Assignment 1: Build the Chai Corner Landing Page -->
<header>
  <h2>Chai Corner</h2>
</header>

<!-- Add hero section, 3 feature cards and footer below -->`,
          css: `body {
  margin: 0;
  font-family: Arial, sans-serif;
  background-color: #fdf6ec;
}`,
          note: 'You can use sample photos from /images/ or https://picsum.photos for the hero image and the three cards.'
        }
      ]
    },
    {
      id: 'practice-menu',
      title: 'Assignment 2: Menu & Table Page',
      sections: [
        {
          heading: 'Assignment 2: Chai Corner Menu & Price Table',
          paragraphs: [
            'Recreate the menu webpage shown below. Build the top navigation bar, the bordered price table with column headers and rows, the two list boxes side by side underneath, and the footer at the bottom.',
            'Click Try it Yourself below to start writing your HTML and CSS in the compiler.'
          ],
          bullets: [
            'Tags to use: header, nav, h1, p, table, thead, tbody, tr, th, td, div, ol, ul, li, footer.',
            'Use border-collapse: collapse on the table so the cells share clean single borders.'
          ],
          images: [
            {
              src: '/images/practice-2-menu.png',
              alt: 'Chai Corner menu and price table reference design',
              caption: 'Assignment 2 — Chai Corner Menu & Price Table'
            }
          ],
          code: `<!-- Assignment 2: Build the Menu & Price Table Page -->
<h1>Our Menu & Price List</h1>

<table>
  <!-- Add table headers and rows here -->
</table>

<!-- Add the two list boxes and footer below -->`,
          css: `body {
  margin: 0;
  font-family: Arial, sans-serif;
  background-color: #fdf6ec;
}`,
          note: 'Use the ol tag for the numbered bestsellers list and the ul tag for the bulleted highlights list.'
        }
      ]
    },
    {
      id: 'practice-order-form',
      title: 'Assignment 3: Order Form Page',
      sections: [
        {
          heading: 'Assignment 3: Chai Corner Order Form',
          paragraphs: [
            'Look at the order form webpage below and build the complete form card with proper labels, text inputs, dropdown menu, radio buttons, checkboxes, textarea and action buttons.',
            'Open the compiler below and test that your labels, required fields and Reset button work as expected.'
          ],
          bullets: [
            'Tags to use: header, nav, form, label, input, select, option, textarea, button, footer.',
            'Give all three Cup Size radio buttons the same name attribute so only one size can be picked at a time.'
          ],
          images: [
            {
              src: '/images/practice-3-form.png',
              alt: 'Chai Corner order form reference design',
              caption: 'Assignment 3 — Chai Corner Order Form'
            }
          ],
          code: `<!-- Assignment 3: Build the Chai Corner Order Form Page -->
<form onsubmit="return false">
  <h2>Place Your Chai Order</h2>

  <!-- Add labels, inputs, select, radios, checkboxes, textarea and buttons -->
</form>`,
          css: `body {
  margin: 0;
  font-family: Arial, sans-serif;
  background-color: #fdf6ec;
}`,
          note: 'Connect every label to its matching input using matching for and id values so clicking the label selects the field.'
        }
      ]
    }
  ]
},
  
]

function RichText({ text, className = '' }) {
  if (!text) return null
  return <span className={className} dangerouslySetInnerHTML={{ __html: text }} />
}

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

  const preset = section.preset || defaultPreset
  const css = section.css || ''
  const codes = [section.code, section.code2].filter(Boolean)
  const tables = [section.table, section.table2].filter(Boolean)
  const images = Array.isArray(section.images) ? section.images : []

  const openTry = (html, cssText) => onOpenCompiler?.(preset, html, cssText)

  return (
    <section
      id={`${topicId}-sec-${sectionIndex}`}
      className="space-y-4 border-t border-white/10 pt-6 first:border-t-0 first:pt-0"
    >
      <h2 className="text-xl font-bold text-white">{section.heading}</h2>

      {section.paragraphs?.map((t, i) => (
        <p key={i} className="text-sm leading-7 text-zinc-300">
          <RichText text={t} />
        </p>
      ))}

      {Array.isArray(section.bullets) && section.bullets.length > 0 && (
        <ul className="space-y-2 rounded-2xl border border-white/10 bg-[#120f1d] p-4 text-sm text-zinc-200">
          {section.bullets.map((b, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9f4ffc]" />
              <RichText text={b} />
            </li>
          ))}
        </ul>
      )}

      {images.map((img, ii) => (
        <figure
          key={ii}
          className="overflow-hidden rounded-2xl border border-white/10 bg-[#09090d] p-3"
        >
          <img
            src={img.src}
            alt={img.alt || section.heading}
            loading="lazy"
            className="max-h-80 w-full rounded-xl object-contain bg-white/95 p-2"
          />
          {img.caption && (
            <figcaption className="mt-2 text-xs text-zinc-400">{img.caption}</figcaption>
          )}
        </figure>
      ))}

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
                onClick={() => openTry(snippet, css)}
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

      {css && (
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#09090d]">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#141022] px-4 py-2.5">
            <span className="font-mono text-xs font-semibold text-purple-200">CSS</span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => copy(css, 'css')}
                className="rounded-lg border border-white/15 bg-white/5 px-3 py-1 text-xs text-zinc-200 hover:bg-white/10"
              >
                {copiedKey === 'css' ? 'Copied' : 'Copy'}
              </button>
              {codes.length === 0 && (
                <button
                  type="button"
                  onClick={() => openTry('', css)}
                  className="rounded-lg bg-[#7404f5] px-3.5 py-1 text-xs font-semibold text-white hover:bg-[#9f4ffc]"
                >
                  Try it Yourself
                </button>
              )}
            </div>
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-zinc-100">
            <code>{css}</code>
          </pre>
        </div>
      )}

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
          <strong className="font-semibold text-amber-300">Note:</strong>{' '}
          <RichText text={section.note} />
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
  const articleRef = useRef(null)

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

  const scrollToTop = () => {
    if (window.innerWidth >= 1024) {
      articleRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleParentClick = (item) => {
    onSelectTopic?.(item.id)
    if (item.subtopics?.length) {
      setExpandedGroups((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
      setActiveSubtopicId(item.subtopics[0].id)
    } else {
      setActiveSubtopicId(null)
    }
    scrollToTop()
  }

  const goTo = (idx) => {
    if (idx < 0 || idx >= topics.length) return
    const nextTopic = topics[idx]
    onSelectTopic?.(nextTopic.id)
    setActiveSubtopicId(nextTopic.subtopics?.[0]?.id || null)
    scrollToTop()
  }

  return (
    <section className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-6 lg:h-[calc(100vh-5.5rem)] lg:grid-cols-[290px_minmax(0,1fr)] lg:overflow-hidden">
      <aside className="flex flex-col rounded-2xl border border-white/10 bg-[#0d0b14] p-4 lg:sticky lg:top-0 lg:h-full lg:min-h-0 lg:overflow-hidden">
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
        <nav className="mt-3 max-h-[65vh] space-y-1 overflow-y-auto pr-1 lg:max-h-none lg:min-h-0 lg:flex-1 lg:overflow-y-auto">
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
                            scrollToTop()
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

      <article
        ref={articleRef}
        className="space-y-8 rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_top_right,rgba(159,79,252,0.14),transparent_42%),#0d0b14] p-6 text-zinc-200 sm:p-8 lg:h-full lg:min-h-0 lg:overflow-y-auto"
      >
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