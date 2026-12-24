import { useState } from 'react';
import { StyleSheet, Text, View, Pressable, StatusBar } from 'react-native';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Text style={styles.title}>Expo Go Test</Text>
      <Text style={styles.counter}>{count}</Text>

      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={() => setCount((c) => c + 1)}
      >
        <Text style={styles.buttonText}>Tap Me</Text>
      </Pressable>

      {count > 0 && (
        <Pressable onPress={() => setCount(0)} style={styles.resetBtn}>
          <Text style={styles.resetText}>Reset</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#168279',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    color: '#94a3b8',
    fontSize: 18,
    letterSpacing: 1,
    marginBottom: 12,
  },
  counter: {
    color: '#f8fafc',
    fontSize: 72,
    fontWeight: '700',
    marginBottom: 32,
  },
  button: {
    backgroundColor: '#3b82f6',
    paddingVertical: 14,
    paddingHorizontal: 36,
    borderRadius: 12,
  },
  buttonPressed: {
    opacity: 0.75,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: '600',
  },
  resetBtn: {
    marginTop: 20,
    padding: 8,
  },
  resetText: {
    color: '#ef4444',
    fontSize: 16,
  },
});