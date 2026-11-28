import { StyleSheet, Text, View } from 'react-native';
import { LogoMark } from '@/components/Logo';
import { appName } from '@/data/mock';
import { imessage, imessageChrome, logo, space } from '@/theme/tokens';

// Centered iOS timestamp, e.g. "Wednesday 10:04 AM"
export function Timestamp({ day, time }: { day: string; time: string }) {
  return (
    <Text style={styles.text}>
      <Text style={styles.day}>{day}</Text> {time}
    </Text>
  );
}

// Centered system line, e.g. "Jordan joined Stocked". The logo sits left of the app name.
export function SystemLine({ text }: { text: string }) {
  if (!text.includes(appName)) return <Text style={styles.text}>{text}</Text>;
  return (
    <View style={styles.row}>
      <LogoMark size={logo.minSize} />
      <Text style={[styles.text, styles.inRow]}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  text: {
    fontFamily: imessage.fontFamily,
    fontSize: imessageChrome.metaSize,
    color: imessage.textSecondary,
    textAlign: 'center',
    marginVertical: space.xs,
  },
  day: { fontWeight: '600' },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: space.xs, marginVertical: space.xs },
  inRow: { marginVertical: 0 },
});
