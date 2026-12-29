import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function Header({
  title,
  subtitle,
  onBack,
}) {
  return (
    <View style={styles.container}>
      {onBack && (
        <TouchableOpacity
          style={styles.backButton}
          onPress={onBack}
          activeOpacity={0.7}
        >
          <Text style={styles.backText}>
            ← Quay lại
          </Text>
        </TouchableOpacity>
      )}

      <Text style={styles.brand}>KHOI NOTES</Text>

      <Text style={styles.title}>{title}</Text>

      {subtitle ? (
        <Text style={styles.subtitle}>
          {subtitle}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingTop: 20,
    paddingBottom: 24,
  },
  brand: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 3,
    color: '#78716C',
    marginBottom: 12,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#292524',
    letterSpacing: -1.2,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 22,
    color: '#78716C',
    marginTop: 8,
  },
  backButton: {
    alignSelf: 'flex-start',
    backgroundColor: '#EDEBE7',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    marginBottom: 22,
  },
  backText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#44403C',
  },
});