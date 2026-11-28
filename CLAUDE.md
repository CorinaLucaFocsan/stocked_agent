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
- iMessage screens use standard iOS dark mode: #000000 background, #0A84FF sent bubbles, #26252A received bubbles. Only Stocked cards inside the chat use the app palette.
- A simple dev menu at launch picks a flow to demo.

## App palette: "Night shift" (dark)
Put these in `src/theme.ts` and never hardcode colors.
- background #16191B, surface #22272A
- ink #F1F4F1, muted #9AA39F
- primary #A6E3A1, onPrimary #14301A
- warning #FFAD8A (low-stock caution icon only)
- neutral #6B7579 (fairness bars, same for everyone)
- roommates: Maya #9CC9F5, Jordan #D7B8F3, Priya #F5E27A. Avatars and name tags always use that person's color, shown as an initial in a circle.

## Mock household
4B Roommates: Maya (the user), Jordan, Priya. Items: toilet paper, dish soap, paper towels, trash bags, laundry pods. Take-turns order: Jordan, Maya, Priya.

## How to work
- Plan before coding; build one flow at a time and stop for review after each.
- Shared components in `src/components/` (Card, Sheet, Avatar, Button, ProgressBar).
- Keep it simple: no tests or extra libraries unless asked.