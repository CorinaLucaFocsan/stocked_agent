import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, View, type ScrollViewInstance } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Bubble } from '@/components/imessage/Bubble';
import { ChatHeader } from '@/components/imessage/ChatHeader';
import { Composer } from '@/components/imessage/Composer';
import { JoinLinkCard } from '@/components/imessage/JoinLinkCard';
import { PerspectiveBanner } from '@/components/imessage/PerspectiveBanner';
import { ChatCard } from '@/components/imessage/ChatCard';
import { SystemLine, Timestamp } from '@/components/imessage/Timestamp';
import { HowManyLeftSheet } from '@/components/sheets/HowManyLeftSheet';
import { LogPurchaseSheet } from '@/components/sheets/LogPurchaseSheet';
import { PassItOnSheet } from '@/components/sheets/PassItOnSheet';
import { PaySheet } from '@/components/sheets/PaySheet';
import { WhyMeSheet } from '@/components/sheets/WhyMeSheet';
import { chatFlows, type CardAction, type ChatFlowId, type ChatMessage, type RoommateId } from '@/data/mock';
import { useHousehold } from '@/state/HouseholdContext';
import { imessage, imessageChrome } from '@/theme/tokens';

const REVEAL_MS = 700; // delay between messages that arrive after an action

type SheetId = 'why' | 'log' | 'pass' | 'enough' | 'pay';

// Which buttons on which card open which sheet, per flow.
// Anything not listed does nothing, matching what the prototype wires up.
const cardActions: Partial<Record<ChatFlowId, Record<string, Partial<Record<CardAction, SheetId>>>>> = {
  nudge: { tp: { bought: 'log', why: 'why' } },
  pass: { soap: { pass: 'pass' } },
  enough: { bags: { enough: 'enough' } },
  pay: { pods: { pay: 'pay' } },
};

// Mock iMessage group chat ("4B Roommates"). One screen for every chat flow.
export default function Chat() {
  const { flow } = useLocalSearchParams<{ flow: ChatFlowId }>();
  const def = chatFlows[flow];
  const { chatSteps, setChatStep } = useHousehold();
  const step = chatSteps[flow] ?? 0;

  // Each visit starts the flow over. Runs before paint so a finished run never flashes.
  useLayoutEffect(() => {
    if (def) setChatStep(flow, 0);
  }, [flow]);

  // Messages up to the current step. The whole thread is drawn from the current
  // viewer's phone, so after a switch (C4) earlier messages flip sides too.
  const all: ChatMessage[] = [];
  let viewer: RoommateId = 'jordan';
  def?.steps.slice(0, step + 1).forEach((s) => {
    viewer = s.viewer ?? viewer;
    s.updates?.forEach((u) => {
      const at = all.findIndex((m) => m.kind === 'card' && m.id === u.id);
      if (at >= 0) all[at] = u.message;
    });
    all.push(...s.messages);
  });
  const firstViewer = def?.steps[0].viewer ?? 'jordan';

  // New messages appear one at a time
  const [shown, setShown] = useState(() => def?.steps[0].messages.length ?? 0);
  useEffect(() => {
    if (shown > all.length) setShown(all.length);
    if (shown >= all.length) return;
    const t = setTimeout(() => setShown((n) => n + 1), REVEAL_MS);
    return () => clearTimeout(t);
  }, [shown, all.length]);

  const scroll = useRef<ScrollViewInstance>(null);

  // Sheets opened from Stocked cards, and values the sheets fill in (e.g. {price})
  const [sheet, setSheet] = useState<SheetId | null>(null);
  const [vars, setVars] = useState<Record<string, string>>({});
  const onCardAction = (cardId: string, action: CardAction) => {
    const target = cardActions[flow]?.[cardId]?.[action];
    if (target) setSheet(target);
  };
  // A sheet's confirm button moves the chat to its next step
  const advance = (newVars?: Record<string, string>) => {
    if (newVars) setVars((v) => ({ ...v, ...newVars }));
    setSheet(null);
    if (def && step + 1 < def.steps.length) setChatStep(flow, step + 1);
  };

  if (!def) return <Redirect href="/" />;

  const visible = all.slice(0, shown);

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'bottom']}>
      <ChatHeader />
      <ScrollView
        ref={scroll}
        style={styles.thread}
        contentContainerStyle={styles.threadContent}
        onContentSizeChange={() => scroll.current?.scrollToEnd({ animated: true })}
      >
        {viewer !== firstViewer && <PerspectiveBanner viewer={viewer} />}
        {visible.map((msg, i) => {
          const prev = visible[i - 1];
          const prevFrom =
            prev && (prev.kind === 'text' || prev.kind === 'joinLink') ? prev.from : prev?.kind === 'card' ? 'stocked' : null;
          switch (msg.kind) {
            case 'time':
              return <Timestamp key={i} day={msg.day} time={msg.time} />;
            case 'system':
              return <SystemLine key={i} text={msg.text} />;
            case 'text':
              return (
                <Bubble key={i} from={msg.from} text={msg.text} mine={msg.from === viewer} showName={prevFrom !== msg.from} />
              );
            case 'joinLink':
              return <JoinLinkCard key={i} mine={msg.from === viewer} onPress={() => router.push('/join')} />;
            case 'card':
              return <ChatCard key={i} card={msg.card} vars={vars} onAction={(a) => onCardAction(msg.id, a)} />;
          }
        })}
      </ScrollView>
      <View style={styles.composer}>
        <Composer />
      </View>

      <WhyMeSheet visible={sheet === 'why'} onClose={() => setSheet(null)} viewer={viewer} />
      <LogPurchaseSheet visible={sheet === 'log'} onClose={() => setSheet(null)} onConfirm={(price) => advance({ price })} />
      <PassItOnSheet visible={sheet === 'pass'} onClose={() => setSheet(null)} onConfirm={() => advance()} />
      <HowManyLeftSheet
        visible={sheet === 'enough'}
        onClose={() => setSheet(null)}
        onConfirm={(count, until) => advance({ count, until })}
      />
      <PaySheet visible={sheet === 'pay'} onClose={() => setSheet(null)} onPaid={() => advance()} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: imessage.bg },
  thread: { flex: 1 },
  threadContent: {
    paddingHorizontal: imessageChrome.threadPadding,
    paddingVertical: imessageChrome.threadPadding,
    gap: imessageChrome.messageGap,
  },
  composer: { backgroundColor: imessage.bg },
});
