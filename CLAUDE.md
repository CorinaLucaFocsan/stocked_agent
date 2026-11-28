# Stocked

Class demo app (CMU Project 4). Roommates share household supplies; an agent nudges whose turn it is to buy, in the group chat. Demo only: no backend, no real auth, no real iMessage or payments.

## Stack
- Expo (latest SDK) + React Native + TypeScript
- Expo Router (file-based navigation)
- Sheets use React Native's built-in Modal (`src/components/Sheet.tsx`). @gorhom/bottom-sheet was dropped: it stalled on this React Native version.
- All data is mock, in `src/data/mock.ts`; state in React context
- Demo on a phone via Expo Go (`npx expo start`)

## Design source
- `design/` holds the approved wireframes, the clickable prototype and the palette page. The prototype is the source of truth for screens and flow.
- Match the screens' layout and copy exactly. Don't add screens, features or text that aren't in the prototype.

## Two platforms, kept separate
- `app/(stocked)/`: the Stocked app (setup S1, S1b, S2/S2b, S3/S3b, S4, S7 (S5/S6 cut), dashboard D1, supply detail D2)
- `app/(imessage)/`: a mock iMessage group chat ("4B Roommates") with Stocked cards and sheets (C1–C5, J1, W1–W3)
- iMessage screens use standard iOS dark mode and the system font (design system §2). Only Stocked chat cards and sheets use the Stocked system.
- A simple dev menu at launch picks a flow to demo.

## Design system
`design/stocked-design-system.md` is the source of truth for how Stocked looks; when it and the code disagree, the doc wins. Tokens live in `src/theme/tokens.ts` (the doc's appendix, unchanged, plus a marked "Additions" block at the bottom for things the doc doesn't define). Never hardcode colors, fonts, font sizes, radii or spacing: use tokens.
- Palette "Night shift": charcoal + pistachio. Butter (`low`) means running low or out, nothing else. No red. No blue outside the iMessage chrome. One pistachio fill per screen.
- Type "Pantry Label": Gabarito for headings (18px and up) and the lowercase "stocked" wordmark, Hanken Grotesk for everything else. Sentence case.
- Roommates: Maya apricot, Jordan lavender, Priya mint. Roommate colors only on avatars, the whose-turn ring and small attribution dots.
- J1 (stocked.app/join) stays a light Safari-style page, using the `web` tokens in the additions block.

## Mock household
4B Roommates: Maya (the user), Jordan, Priya. Items: toilet paper, dish soap, paper towels, trash bags, laundry pods. Take-turns order: Jordan, Maya, Priya.

## How to work
- Plan before coding; build one flow at a time and stop for review after each.
- Shared components in `src/components/` follow design system §7 (Avatar, Button, Sheet, StockMeter, StockChip, ItemCard, TextField, imessage/ChatCard, Logo).
- Keep it simple: no tests or extra libraries unless asked.