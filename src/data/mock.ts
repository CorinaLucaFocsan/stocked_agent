// All demo data. No backend.

import { roommates as roommateTokens, type RoommateId } from '@/theme/tokens';

export type { RoommateId };

export type Roommate = {
  id: RoommateId;
  name: string;
  initial: string;
  color: string; // avatar fill
  ink: string; // initial on the avatar
};

const person = (id: RoommateId): Roommate => ({
  id,
  name: roommateTokens[id].name,
  initial: roommateTokens[id].name[0],
  color: roommateTokens[id].color,
  ink: roommateTokens[id].ink,
});

export const roommates: Record<RoommateId, Roommate> = {
  maya: person('maya'),
  jordan: person('jordan'),
  priya: person('priya'),
};

// Display order for the household: Maya first, since she is the user
export const roommateOrder: RoommateId[] = ['maya', 'jordan', 'priya'];

export const currentUser: RoommateId = 'maya';

// The app's name. Wherever it's shown, the logo sits to its left.
export const appName = 'Stocked';

export const household = {
  name: '4B Roommates',
};

// Items. Hand soap is only offered as an option in setup (S3).
export type ItemId = 'toilet-paper' | 'paper-towels' | 'dish-soap' | 'trash-bags' | 'laundry-pods' | 'hand-soap';

export type Item = {
  id: ItemId;
  name: string;
};

export const items: Record<ItemId, Item> = {
  'toilet-paper': { id: 'toilet-paper', name: 'Toilet paper' },
  'paper-towels': { id: 'paper-towels', name: 'Paper towels' },
  'dish-soap': { id: 'dish-soap', name: 'Dish soap' },
  'trash-bags': { id: 'trash-bags', name: 'Trash bags' },
  'laundry-pods': { id: 'laundry-pods', name: 'Laundry pods' },
  'hand-soap': { id: 'hand-soap', name: 'Hand soap' },
};

// S3: choices, in prototype order, and which start selected
export const essentialOptions: ItemId[] = [
  'toilet-paper',
  'paper-towels',
  'dish-soap',
  'trash-bags',
  'laundry-pods',
  'hand-soap',
];
export const defaultEssentials: ItemId[] = ['toilet-paper', 'paper-towels', 'dish-soap', 'trash-bags'];

// Products that searches can find (S2b, S3 preference sheet)
export type Product = {
  id: string;
  itemId: ItemId;
  brand: string;
  name: string;
  size: string;
};

export const catalog: Product[] = [
  { id: 'dawn-19', itemId: 'dish-soap', brand: 'Dawn', name: 'Dawn dish soap', size: '19.4 oz' },
  { id: 'dawn-28', itemId: 'dish-soap', brand: 'Dawn', name: 'Dawn dish soap', size: '28 oz' },
  { id: 'seventh-19', itemId: 'dish-soap', brand: 'Seventh Generation', name: 'Seventh Generation', size: '19 oz' },
  { id: 'charmin-soft', itemId: 'toilet-paper', brand: 'Charmin', name: 'Charmin Ultra Soft', size: '12 mega rolls' },
  { id: 'charmin-strong', itemId: 'toilet-paper', brand: 'Charmin', name: 'Charmin Ultra Strong', size: '12 mega rolls' },
  { id: 'charmin-ess', itemId: 'toilet-paper', brand: 'Charmin', name: 'Charmin Essentials', size: '12 rolls' },
  { id: 'glad-40', itemId: 'trash-bags', brand: 'Glad', name: 'Glad trash bags', size: '40 count' },
];

// A saved purchase preference (S3bp). qty = packs per purchase.
export type Preference = { productId: string; qty: number };

// Matches when every typed word starts a word in the product's name, size or item
export function searchCatalog(query: string, itemId?: ItemId): Product[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return catalog.filter((p) => {
    if (itemId && p.itemId !== itemId) return false;
    const haystack = `${p.name} ${p.size} ${items[p.itemId].name}`.toLowerCase().split(/\s+/);
    return words.every((w) => haystack.some((h) => h.startsWith(w)));
  });
}

// S2: what's already in the cupboard
// How full a liquid item is, 0 (empty) to 1 (full)
export type Level = number;

export function levelLabel(level: Level): string {
  if (level >= 0.95) return 'Full';
  if (level >= 0.8) return 'Almost full';
  if (level >= 0.6) return 'About 3/4';
  if (level >= 0.4) return 'About half';
  if (level >= 0.15) return 'About 1/4';
  if (level > 0.02) return 'Almost empty';
  return 'Empty';
}

export type CupboardEntry = {
  id: string;
  itemId: ItemId;
  name: string;
  size: string;
  from: RoommateId;
  // fraction = how much of a full pack is left, for the stock color (low/out)
  amount: { kind: 'level'; level: Level } | { kind: 'count'; count: number; unit: string; fraction: number };
};

export const initialCupboard: CupboardEntry[] = [
  {
    id: 'dawn-19',
    itemId: 'dish-soap',
    name: 'Dawn dish soap',
    size: '19.4 oz',
    from: 'jordan',
    amount: { kind: 'level', level: 0.5 },
  },
  {
    id: 'charmin-mega',
    itemId: 'toilet-paper',
    name: 'Charmin Mega',
    size: '12-pack',
    from: 'maya',
    amount: { kind: 'count', count: 3, unit: 'rolls left', fraction: 3 / 12 },
  },
  {
    id: 'glad-40',
    itemId: 'trash-bags',
    name: 'Glad trash bags',
    size: '40 count',
    from: 'priya',
    amount: { kind: 'count', count: 20, unit: 'bags left', fraction: 20 / 40 },
  },
];

// Dashboard (D1) and supply detail (D2). One source so both screens agree.
// Demo "today" is mid-December 2025 (Dec 18, 2025 is a Thursday).
export type Purchase = {
  itemId: ItemId;
  product: string;
  by: RoommateId;
  date: string; // ISO, for sorting
  label: string; // as shown, e.g. "Nov 16"
  channel: 'online' | 'in store';
  price: number;
};

export const purchases: Purchase[] = [
  { itemId: 'paper-towels', product: 'Bounty paper towels', by: 'priya', date: '2025-12-14', label: 'Dec 14', channel: 'online', price: 12 },
  { itemId: 'toilet-paper', product: 'Charmin Mega, 12-pack', by: 'maya', date: '2025-11-16', label: 'Nov 16', channel: 'in store', price: 16.49 },
  { itemId: 'toilet-paper', product: 'Charmin Mega, 12-pack', by: 'priya', date: '2025-11-08', label: 'Nov 8', channel: 'in store', price: 15.99 },
  { itemId: 'toilet-paper', product: 'Charmin Mega, 12-pack', by: 'maya', date: '2025-10-30', label: 'Oct 30', channel: 'in store', price: 16.49 },
  { itemId: 'toilet-paper', product: 'Charmin Mega, 12-pack', by: 'jordan', date: '2025-10-21', label: 'Oct 21', channel: 'in store', price: 16.49 },
];

export function purchasesFor(itemId?: ItemId): Purchase[] {
  return purchases
    .filter((p) => !itemId || p.itemId === itemId)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function formatPrice(n: number): string {
  return Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`;
}

export type Supply = {
  itemId: ItemId;
  level: number; // 0 to 1, same on D1 and D2
  runsOutDate: string; // D1: "~ Dec 18"
  nextBuyer: RoommateId;
  // D2 only
  detail?: {
    product: string;
    leftLabel: string;
    runsOutDay: string; // "Runs out around Thursday"
    usesEvery: { pack: string; days: string };
    usualPrice: string;
  };
};

// "Coming up next" on D1, soonest first
export const upcoming: Supply[] = [
  {
    itemId: 'toilet-paper',
    level: 0.18,
    runsOutDate: 'Dec 18',
    nextBuyer: 'jordan',
    detail: {
      product: 'Charmin Mega, 12-pack',
      leftLabel: 'About 2 rolls left',
      runsOutDay: 'Thursday',
      usesEvery: { pack: '12-pack', days: '9 days' },
      usualPrice: 'about $16',
    },
  },
  { itemId: 'dish-soap', level: 0.35, runsOutDate: 'Dec 22', nextBuyer: 'jordan' },
];

// Spending on shared supplies this semester
export const fairness: { id: RoommateId; spent: number }[] = [
  { id: 'maya', spent: 72 },
  { id: 'jordan', spent: 70 },
  { id: 'priya', spent: 71 },
];
// Amount that fills a fairness bar; keeps the prototype's proportions (~68% for $72)
export const fairnessScale = 106;

// Take-turns order
export const defaultRotation: RoommateId[] = ['jordan', 'maya', 'priya'];

export type BuyMode = 'turns' | 'one';

// iMessage group chat ("4B Roommates"). Each flow is a list of steps; step 0 is
// on screen at the start, and each later step is appended after an action.
export type ChatFlowId = 'join' | 'nudge' | 'pass' | 'enough' | 'pay';
export type Sender = RoommateId | 'stocked';

export type ChatMessage =
  | { kind: 'text'; from: Sender; text: string }
  | { kind: 'system'; text: string } // "Jordan joined Stocked"
  | { kind: 'time'; day: string; time: string } // "Wednesday 10:04 AM"
  | { kind: 'joinLink'; from: Sender } // link preview to stocked.app/join
  | { kind: 'card'; id: string; card: StockedCardSpec }; // Stocked card, app palette

// Buttons on a nudge card. Each chat flow decides which ones do something.
export type CardAction = 'bought' | 'why' | 'pass' | 'enough' | 'pay';

export type StockedCardSpec =
  | {
      type: 'nudge'; // "Toilet paper is running low"
      itemId: ItemId;
      level: number; // 0 to 1, drawn as a StockMeter
      title: string;
      sub: string;
      callout: string;
      tagged: RoommateId; // whose turn: avatar shown inline with the callout
      calloutFirst?: boolean; // callout above sub (C4, Maya's card)
      product: string;
      shop: boolean; // show "Shop usual item"
    }
  | {
      type: 'done'; // "Bought by Jordan · $16.49"
      itemId: ItemId;
      level?: number; // meter after the change (full after a purchase)
      title: string;
      line: string; // may contain {price}
      icon?: 'check' | 'arrow'; // check = bought, arrow = passed on
      note?: string; // muted line under it; may contain {count} {until}
    }
  | {
      type: 'expense'; // C5: split cost, "Pay Maya $8"
      title: string;
      paidBy: string;
      share: string;
      settled: string;
      payLabel: string;
      paid: boolean;
      settledBy: RoommateId[]; // avatars at full opacity; the rest at 35%
      splitWith: RoommateId[];
    };

export type ChatStep = {
  viewer?: RoommateId; // whose phone; inherits from the previous step
  updates?: { id: string; message: ChatMessage }[]; // replace an earlier card in place
  messages: ChatMessage[];
};

export type ChatFlow = { steps: ChatStep[] };

export const chatFlows: Partial<Record<ChatFlowId, ChatFlow>> = {
  // C1 -> J1 -> C1. Jordan's phone.
  join: {
    steps: [
      {
        viewer: 'jordan',
        messages: [
          { kind: 'text', from: 'maya', text: 'Set this up so nobody has to be the reminder anymore' },
          { kind: 'joinLink', from: 'maya' },
        ],
      },
      {
        messages: [
          { kind: 'system', text: 'Jordan joined Stocked' },
          { kind: 'system', text: 'Priya joined Stocked' },
          {
            kind: 'text',
            from: 'stocked',
            text: "Hi 4B. Maya set me up to keep shared supplies stocked and fair. I'll post here only when something's running low.",
          },
          { kind: 'text', from: 'jordan', text: 'wait this is actually great' },
        ],
      },
    ],
  },

  // C2 -> W1 (Why me?) / W2 (Log your purchase) -> C3. Jordan's phone.
  nudge: {
    steps: [
      {
        viewer: 'jordan',
        messages: [
          { kind: 'time', day: 'Tuesday', time: '6:12 PM' },
          { kind: 'text', from: 'jordan', text: 'anyone want thai tonight' },
          { kind: 'text', from: 'priya', text: "can't, library till 11. see you all sunday" },
          { kind: 'time', day: 'Wednesday', time: '10:04 AM' },
          {
            kind: 'card',
            id: 'tp',
            card: {
              type: 'nudge',
              itemId: 'toilet-paper',
              level: 0.18,
              title: 'Toilet paper is running low',
              sub: 'Likely to run out by Thursday.',
              callout: "Jordan, you're up next!",
              tagged: 'jordan',
              product: 'Charmin Mega 12-pack · ~$16',
              shop: true,
            },
          },
        ],
      },
      {
        updates: [
          {
            id: 'tp',
            message: {
              kind: 'card',
              id: 'tp',
              card: { type: 'done', itemId: 'toilet-paper', level: 1, title: 'Toilet paper', line: 'Bought by Jordan · {price}' },
            },
          },
        ],
        messages: [
          { kind: 'time', day: 'Wednesday', time: '6:40 PM' },
          { kind: 'text', from: 'stocked', text: "Jordan restocked toilet paper. Next round is Priya's, around Dec 9." },
          { kind: 'text', from: 'maya', text: 'thank you!!' },
        ],
      },
    ],
  },

  // C4: Priya passes dish soap on, then the chat switches to Maya's phone.
  pass: {
    steps: [
      {
        viewer: 'priya',
        messages: [
          { kind: 'text', from: 'jordan', text: 'who took my charger' },
          { kind: 'time', day: 'Friday', time: '9:15 AM' },
          {
            kind: 'card',
            id: 'soap',
            card: {
              type: 'nudge',
              itemId: 'dish-soap',
              level: 0.15,
              title: 'Dish soap is running low',
              sub: 'Likely to run out by Saturday.',
              callout: "Priya, you're up next!",
              tagged: 'priya',
              product: 'Dawn Ultra, 2-pack · ~$9',
              shop: false,
            },
          },
        ],
      },
      {
        viewer: 'maya',
        updates: [
          {
            id: 'soap',
            message: {
              kind: 'card',
              id: 'soap',
              card: { type: 'done', itemId: 'dish-soap', title: 'Dish soap', line: 'Priya passed it on', icon: 'arrow' },
            },
          },
        ],
        messages: [
          { kind: 'text', from: 'priya', text: 'exams this week, sorry!!' },
          { kind: 'time', day: 'Friday', time: '9:20 AM' },
          {
            kind: 'card',
            id: 'soap-maya',
            card: {
              type: 'nudge',
              itemId: 'dish-soap',
              level: 0.15,
              title: 'Dish soap',
              sub: "Priya's up first next round.",
              callout: 'Maya, can you grab this one?',
              tagged: 'maya',
              calloutFirst: true,
              product: 'Dawn Ultra, 2-pack · ~$9',
              shop: false,
            },
          },
        ],
      },
    ],
  },

  // W3: Jordan found more trash bags. Jordan's phone.
  enough: {
    steps: [
      {
        viewer: 'jordan',
        messages: [
          { kind: 'text', from: 'maya', text: 'landlord coming at 3' },
          { kind: 'time', day: 'Saturday', time: '11:02 AM' },
          {
            kind: 'card',
            id: 'bags',
            card: {
              type: 'nudge',
              itemId: 'trash-bags',
              level: 0.1,
              title: 'Trash bags are running low',
              sub: 'Likely to run out by Monday.',
              callout: "Jordan, you're up next!",
              tagged: 'jordan',
              product: 'Glad ForceFlex, 40 ct · ~$14',
              shop: false,
            },
          },
        ],
      },
      {
        updates: [
          {
            id: 'bags',
            message: {
              kind: 'card',
              id: 'bags',
              card: {
                type: 'done',
                itemId: 'trash-bags',
                level: 15 / 40,
                title: 'Trash bags',
                line: 'Jordan says we have enough',
                icon: 'check',
                note: '{count} left, should last until {until}.',
              },
            },
          },
        ],
        messages: [
          { kind: 'text', from: 'jordan', text: 'found a box under the sink lol' },
          { kind: 'text', from: 'maya', text: 'nice' },
        ],
      },
    ],
  },

  // C5: Jordan pays Maya back for laundry pods. Jordan's phone.
  pay: {
    steps: [
      {
        viewer: 'jordan',
        messages: [
          { kind: 'text', from: 'jordan', text: 'is the dryer free' },
          { kind: 'time', day: 'Sunday', time: '2:30 PM' },
          {
            kind: 'card',
            id: 'pods',
            card: {
              type: 'expense',
              title: 'Laundry pods',
              paidBy: 'Maya paid $24',
              share: '$8.00',
              settled: '2 of 3 settled',
              payLabel: 'Pay Maya $8',
              paid: false,
              settledBy: ['maya', 'priya'],
              splitWith: ['maya', 'priya', 'jordan'],
            },
          },
        ],
      },
      {
        // Not in the prototype (the task ends on payment): show that it registered
        updates: [
          {
            id: 'pods',
            message: {
              kind: 'card',
              id: 'pods',
              card: {
                type: 'expense',
                title: 'Laundry pods',
                paidBy: 'Maya paid $24',
                share: '$8.00',
                settled: '3 of 3 settled',
                payLabel: 'Pay Maya $8',
                paid: true,
                settledBy: ['maya', 'priya', 'jordan'],
                splitWith: ['maya', 'priya', 'jordan'],
              },
            },
          },
        ],
        messages: [],
      },
    ],
  },
};

// C5 payment sheet
export const payment = { amount: '$8.00', to: 'maya' as RoommateId, item: 'Laundry pods' };

// W3: how long trash bags last. Demo "today" is Saturday Dec 20, 2025;
// the rate is set so 15 bags lasts until Dec 28, as in the prototype.
const trashBagsToday = Date.UTC(2025, 11, 20);
const trashBagsPerDay = 15 / 8;

export function trashBagsLastUntil(count: number): string {
  const days = Math.max(0, Math.round(count / trashBagsPerDay));
  const d = new Date(trashBagsToday + days * 86_400_000);
  const month = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getUTCMonth()];
  return `${month} ${d.getUTCDate()}`;
}

// W1: "Why you, this time" (spending on shared supplies this month)
export const whyMe: { id: RoommateId; spent: number }[] = [
  { id: 'maya', spent: 31 },
  { id: 'priya', spent: 15 },
  { id: 'jordan', spent: 0 },
];
export const whyMeScale = 50; // keeps the prototype's proportions (~62% for $31)

// W2: the usual toilet paper purchase, filled in from last time
export const usualPurchase = { itemId: 'toilet-paper' as ItemId, product: 'Charmin Mega, 12-pack', price: '16.49' };
