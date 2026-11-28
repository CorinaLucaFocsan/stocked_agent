import { StyleSheet, Text } from 'react-native';
import { imessage } from '@/theme';

// Centered iOS timestamp, e.g. "Wednesday 10:04 AM"
export function Timestamp({ day, time }: { day: string; time: string }) {
  return (
    <Text style={styles.text}>
      <Text style={styles.day}>{day}</Text> {time}
    </Text>
  );
}

// Centered system line, e.g. "Jordan joined Stocked"
export function SystemLine({ text }: { text: string }) {
  return <Text style={styles.text}>{text}</Text>;
}

const styles = StyleSheet.create({
  text: { color: imessage.secondary, fontSize: 12, textAlign: 'center', marginVertical: 4 },
  day: { fontWeight: '600' },
});
