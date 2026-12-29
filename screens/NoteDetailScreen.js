import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';

import Header from '../components/Header';
import CustomButton from '../components/CustomButton';

export default function NoteDetailScreen({
  note,
  onBack,
}) {
  if (!note) {
    return (
      <View style={styles.container}>
        <Header
          title="Không tìm thấy ghi chú"
          onBack={onBack}
        />
      </View>
    );
  }

  const formattedDate = new Date(
    note.createdAt
  ).toLocaleDateString('vi-VN');

  const wordCount = (note.content || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  return (
    <View style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Header
          title="Chi tiết ghi chú."
          subtitle="Không gian lưu giữ những điều quan trọng."
          onBack={onBack}
        />

        <View style={styles.content}>
          <View style={styles.noteCard}>
            <View style={styles.iconBox}>
              <Text style={styles.icon}>✎</Text>
            </View>

            <Text style={styles.label}>
              GHI CHÚ CÁ NHÂN
            </Text>

            <Text style={styles.title}>
              {note.title}
            </Text>

            <View style={styles.metaRow}>
              <Text style={styles.metaText}>
                Ngày tạo: {formattedDate}
              </Text>
            </View>

            <View style={styles.divider} />

            <Text style={styles.contentLabel}>
              NỘI DUNG
            </Text>

            <Text style={styles.noteContent}>
              {note.content || 'Chưa có nội dung.'}
            </Text>
          </View>

          <View style={styles.statsCard}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>
                {wordCount}
              </Text>

              <Text style={styles.statLabel}>
                Số từ
              </Text>
            </View>

            <View style={styles.verticalDivider} />

            <View style={styles.statItem}>
              <Text style={styles.statNumber}>
                {(note.content || '').length}
              </Text>

              <Text style={styles.statLabel}>
                Ký tự
              </Text>
            </View>
          </View>

          <Text style={styles.footer}>
            KHOI NOTES · PERSONAL WORKSPACE
          </Text>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <CustomButton
          title="← Về danh sách ghi chú"
          onPress={onBack}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F7F4',
  },
  scrollContent: {
    paddingBottom: 24,
  },
  content: {
    paddingHorizontal: 24,
  },
  noteCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E7E5E4',
    padding: 22,
  },
  iconBox: {
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: '#F0EEEA',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 22,
  },
  icon: {
    fontSize: 30,
    color: '#57534E',
  },
  label: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 2,
    color: '#A8A29E',
    marginBottom: 10,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#292524',
    letterSpacing: -0.8,
    lineHeight: 36,
  },
  metaRow: {
    marginTop: 14,
  },
  metaText: {
    fontSize: 12,
    color: '#78716C',
  },
  divider: {
    height: 1,
    backgroundColor: '#E7E5E4',
    marginVertical: 24,
  },
  contentLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: '#78716C',
    marginBottom: 14,
  },
  noteContent: {
    fontSize: 16,
    lineHeight: 28,
    color: '#44403C',
  },
  statsCard: {
    flexDirection: 'row',
    backgroundColor: '#EDEBE7',
    borderRadius: 16,
    paddingVertical: 20,
    marginTop: 18,
    alignItems: 'center',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 25,
    fontWeight: '800',
    color: '#292524',
  },
  statLabel: {
    fontSize: 12,
    color: '#78716C',
    marginTop: 5,
  },
  verticalDivider: {
    width: 1,
    height: 38,
    backgroundColor: '#D6D3D1',
  },
  footer: {
    fontSize: 9,
    letterSpacing: 2,
    color: '#A8A29E',
    textAlign: 'center',
    marginTop: 28,
  },
  bottomBar: {
    paddingHorizontal: 24,
    paddingTop: 14,
    paddingBottom: 16,
    backgroundColor: '#F8F7F4',
    borderTopWidth: 1,
    borderTopColor: '#E7E5E4',
  },
});