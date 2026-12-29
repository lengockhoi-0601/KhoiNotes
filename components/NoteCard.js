import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function NoteCard({ note, onPress }) {
  const formattedDate = new Date(
    note.createdAt
  ).toLocaleDateString('vi-VN');

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onPress(note)}
      activeOpacity={0.75}
      accessibilityRole="button"
    >
      <View style={styles.topRow}>
        <View style={styles.iconBox}>
          <Text style={styles.icon}>✎</Text>
        </View>

        <Text style={styles.date}>
          {formattedDate}
        </Text>
      </View>

      <Text style={styles.title} numberOfLines={1}>
        {note.title}
      </Text>

      <Text style={styles.content} numberOfLines={2}>
        {note.content || 'Chưa có nội dung'}
      </Text>

      <View style={styles.divider} />

      <View style={styles.footer}>
        <Text style={styles.detailText}>
          Xem ghi chú
        </Text>

        <Text style={styles.arrow}>→</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E7E5E4',
    padding: 18,
    marginBottom: 14,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#F0EEEA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    fontSize: 21,
    color: '#57534E',
  },
  date: {
    fontSize: 12,
    color: '#78716C',
    fontWeight: '500',
  },
  title: {
    fontSize: 19,
    fontWeight: '700',
    color: '#292524',
    letterSpacing: -0.4,
    marginBottom: 8,
  },
  content: {
    fontSize: 14,
    lineHeight: 22,
    color: '#78716C',
  },
  divider: {
    height: 1,
    backgroundColor: '#F0EEEA',
    marginVertical: 14,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  detailText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#57534E',
  },
  arrow: {
    fontSize: 20,
    color: '#292524',
  },
});