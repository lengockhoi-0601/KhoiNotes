import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from 'react-native';

import Header from '../components/Header';
import NoteCard from '../components/NoteCard';
import CustomButton from '../components/CustomButton';
import CustomInput from '../components/CustomInput';

export default function NoteListScreen({
  notes,
  onSelectNote,
  onAddNote,
}) {
  const [search, setSearch] = useState('');

  const keyword = search.trim().toLowerCase();

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(keyword) ||
      (note.content || '')
        .toLowerCase()
        .includes(keyword)
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredNotes}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View>
            <Header
              title="Ghi chú của tôi."
              subtitle="Lưu giữ ý tưởng, sắp xếp suy nghĩ và ghi nhớ những điều quan trọng."
            />

            <View style={styles.content}>
              <View style={styles.summaryCard}>
                <View>
                  <Text style={styles.summaryLabel}>
                    KHÔNG GIAN CÁ NHÂN
                  </Text>

                  <Text style={styles.summaryNumber}>
                    {String(notes.length).padStart(2, '0')}
                  </Text>

                  <Text style={styles.summaryText}>
                    Ghi chú của bạn
                  </Text>
                </View>

                <View style={styles.summaryIconBox}>
                  <Text style={styles.summaryIcon}>
                    ✎
                  </Text>
                </View>
              </View>

              <CustomInput
                value={search}
                onChangeText={setSearch}
                placeholder="Tìm kiếm ghi chú..."
              />

              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>
                  {keyword
                    ? 'Kết quả tìm kiếm'
                    : 'Tất cả ghi chú'}
                </Text>

                <Text style={styles.sectionCount}>
                  {filteredNotes.length} ghi chú
                </Text>
              </View>
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.noteWrapper}>
            <NoteCard
              note={item}
              onPress={onSelectNote}
            />
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>✎</Text>

            <Text style={styles.emptyTitle}>
              {keyword
                ? 'Không tìm thấy ghi chú'
                : 'Chưa có ghi chú nào'}
            </Text>

            <Text style={styles.emptyText}>
              {keyword
                ? 'Hãy thử tìm kiếm bằng từ khóa khác.'
                : 'Hãy tạo ghi chú đầu tiên của bạn.'}
            </Text>
          </View>
        }
        ListFooterComponent={
          <Text style={styles.footerText}>
            KHOI NOTES · PERSONAL WORKSPACE
          </Text>
        }
      />

      <View style={styles.bottomBar}>
        <CustomButton
          title="＋ Tạo ghi chú mới"
          onPress={onAddNote}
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
  listContent: {
    paddingBottom: 24,
  },
  content: {
    paddingHorizontal: 24,
  },
  summaryCard: {
    backgroundColor: '#292524',
    borderRadius: 20,
    padding: 22,
    marginBottom: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: '#D6D3D1',
  },
  summaryNumber: {
    fontSize: 42,
    fontWeight: '800',
    color: '#FFFFFF',
    marginTop: 8,
  },
  summaryText: {
    fontSize: 13,
    color: '#D6D3D1',
    marginTop: 4,
  },
  summaryIconBox: {
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: '#44403C',
    alignItems: 'center',
    justifyContent: 'center',
  },
  summaryIcon: {
    fontSize: 30,
    color: '#FFFFFF',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#292524',
  },
  sectionCount: {
    fontSize: 12,
    color: '#78716C',
  },
  noteWrapper: {
    paddingHorizontal: 24,
  },
  emptyContainer: {
    padding: 30,
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: 42,
    color: '#A8A29E',
    marginBottom: 14,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#44403C',
  },
  emptyText: {
    fontSize: 13,
    color: '#78716C',
    textAlign: 'center',
    lineHeight: 21,
    marginTop: 8,
  },
  footerText: {
    fontSize: 9,
    letterSpacing: 2,
    color: '#A8A29E',
    textAlign: 'center',
    marginTop: 20,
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