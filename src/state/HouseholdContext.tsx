import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import {
  catalog,
  currentUser,
  defaultEssentials,
  defaultRotation,
  household,
  initialCupboard,
  type BuyMode,
  type ChatFlowId,
  type CupboardEntry,
  type ItemId,
  type Level,
  type Preference,
  type RoommateId,
} from '@/data/mock';

type HouseholdState = {
  householdName: string;
  setHouseholdName: (name: string) => void;
  joined: RoommateId[];
  setJoined: (ids: RoommateId[]) => void;
  cupboard: CupboardEntry[];
  addToCupboard: (productId: string, level: Level, from: RoommateId) => void;
  essentials: ItemId[];
  toggleEssential: (id: ItemId) => void;
  preferences: Partial<Record<ItemId, Preference>>; // missing means any brand and size
  setPreference: (itemId: ItemId, pref: Preference | null) => void;
  buyMode: BuyMode;
  setBuyMode: (mode: BuyMode) => void;
  rotation: RoommateId[];
  setRotation: (order: RoommateId[]) => void;
  oneBuyer: RoommateId;
  setOneBuyer: (id: RoommateId) => void;
  chatSteps: Partial<Record<ChatFlowId, number>>; // how far each chat flow has progressed
  setChatStep: (flow: ChatFlowId, step: number) => void;
};

const HouseholdContext = createContext<HouseholdState | null>(null);

export function HouseholdProvider({ children }: { children: ReactNode }) {
  const [householdName, setHouseholdName] = useState(household.name);
  const [joined, setJoined] = useState<RoommateId[]>([currentUser]);
  const [cupboard, setCupboard] = useState<CupboardEntry[]>(initialCupboard);
  const [essentials, setEssentials] = useState<ItemId[]>(defaultEssentials);
  const [preferences, setPreferences] = useState<Partial<Record<ItemId, Preference>>>({});
  const [buyMode, setBuyMode] = useState<BuyMode>('turns');
  const [rotation, setRotation] = useState<RoommateId[]>(defaultRotation);
  const [oneBuyer, setOneBuyer] = useState<RoommateId>('maya');
  const [chatSteps, setChatSteps] = useState<Partial<Record<ChatFlowId, number>>>({});

  const value = useMemo<HouseholdState>(() => {
    // Adding a product that's already in the cupboard updates it in place
    const addToCupboard = (productId: string, level: Level, from: RoommateId) => {
      const p = catalog.find((c) => c.id === productId);
      if (!p) return;
      const entry: CupboardEntry = {
        id: p.id,
        itemId: p.itemId,
        name: p.name,
        size: p.size,
        from,
        amount: { kind: 'level', level },
      };
      setCupboard((prev) =>
        prev.some((e) => e.id === p.id) ? prev.map((e) => (e.id === p.id ? entry : e)) : [entry, ...prev],
      );
    };

    const toggleEssential = (id: ItemId) =>
      setEssentials((prev) => (prev.includes(id) ? prev.filter((e) => e !== id) : [...prev, id]));

    const setPreference = (itemId: ItemId, pref: Preference | null) =>
      setPreferences((prev) => {
        const next = { ...prev };
        if (pref) next[itemId] = pref;
        else delete next[itemId];
        return next;
      });

    const setChatStep = (flow: ChatFlowId, step: number) =>
      setChatSteps((prev) => ({ ...prev, [flow]: step }));

    return {
      householdName,
      setHouseholdName,
      joined,
      setJoined,
      cupboard,
      addToCupboard,
      essentials,
      toggleEssential,
      preferences,
      setPreference,
      buyMode,
      setBuyMode,
      rotation,
      setRotation,
      oneBuyer,
      setOneBuyer,
      chatSteps,
      setChatStep,
    };
  }, [householdName, joined, cupboard, essentials, preferences, buyMode, rotation, oneBuyer, chatSteps]);

  return <HouseholdContext.Provider value={value}>{children}</HouseholdContext.Provider>;
}

export function useHousehold() {
  const ctx = useContext(HouseholdContext);
  if (!ctx) throw new Error('useHousehold must be used inside HouseholdProvider');
  return ctx;
}
