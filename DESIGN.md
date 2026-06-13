# DESIGN.md: 臺灣國際醫療全球資訊網風格萃取

## Source
- URL: https://www.medicaltravel.org.tw/Act-News.aspx?a=5&l=1
- Capture date: 2026-06-13
- Evidence: Playwright screenshot at `./.firecrawl/medicaltravel-screenshot.png`, DOM/CSS summary at `./.firecrawl/medicaltravel-summary.json`, page text inspected via browser.

## Reference Screenshot
![Full-page screenshot of 臺灣國際醫療全球資訊網](./.firecrawl/medicaltravel-screenshot.png)

Use this screenshot as the visual source of truth for layout, hierarchy, density, and feel. This project should be inspired by the professional public medical information style, not copy third-party logos, text, or article content.

## Design Summary
The source page reads as an official healthcare information portal: functional, calm, accessible, and content-first. The page relies on a blue horizontal navigation bar, light gray page background, white content cards, strong Chinese headings, small utility controls, red accent dates/actions, and a dense but orderly rhythm.

## Design Tokens

### Colors
- Primary blue: `#2f60a2` observed from header background.
- Deep blue: `#2c746e` inferred for hover/footer.
- Accent red: `#ef4762` inferred from dates and active pagination.
- Page background: `#f3f3f3` observed on content area.
- Card surface: `#ffffff`.
- Text: `#3f3f3f` observed on headings.
- Muted text: `#6f7678` inferred for body/helper copy.
- Border: `#dedede` inferred from card and controls.

### Typography
- Font family: Arial, Helvetica, `"Microsoft JhengHei"`, sans-serif observed.
- Headings: bold, compact Chinese, `32px` for article titles and `38px` for page title on desktop.
- Body: `16px`, high readability, dense line height around `1.75` for long Chinese text.
- Accent metadata: red, bold, compact.

### Spacing And Layout
- Page background is gray with centered content.
- Main content uses white rectangular cards with subtle border/shadow, low radius.
- Header/nav is horizontal, full-width blue, grid-like separators.
- Section rhythm is dense and official, not airy or decorative.
- Radius is restrained: `4px` to `10px`, not large pill cards except small tool buttons.

## Components
- Utility bar: small links, search/tool icons, language selector.
- Main nav: blue bar, white nav labels, vertical separators, active/hover blue darkening.
- Content cards: white background, subtle shadow, red metadata, strong dark headline.
- Tool chips: compact rounded-square controls for A-/A+/print/share style actions.
- Footer: blue band with institutional details and policy links.

## Page Patterns
- Top: logo/utility row, then blue navigation bar.
- Content: gray background with stacked white cards.
- Actions: compact red primary controls, gray secondary controls.
- Responsive: desktop horizontal nav; mobile collapses to menu.

## Content Style
- Voice is factual and institutional.
- Headlines are direct and information-rich.
- Avoid promotional exaggeration; prioritize evidence, service scope, dates, certifications, and process.

## Agent Build Instructions
- Keep G-maple branding and medical engineering content, but restyle it as an official healthcare information portal.
- Replace glossy/landing-page excess with blue navigation, gray page background, white content cards, tighter radii, and red metadata accents.
- Preserve existing one-page keyboard/wheel behavior unless the user asks to remove it.
- Do not copy source logos, imagery, article text, or third-party institutional claims.

## Rerun Inputs
workflow: firecrawl-website-design-clone
source_url: https://www.medicaltravel.org.tw/Act-News.aspx?a=5&l=1
target_stack: static HTML/CSS/JS
output: DESIGN.md
