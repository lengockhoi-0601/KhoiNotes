import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from 'react-native';

import Header from '../components/Header';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';

export default function NoteAddScreen({
  onSave,
  onBack,
}) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  const handleSave = () => {
    if (!title.trim()) {
      setError('Vui lòng nhập tiêu đề ghi chú.');
      return;
    }

    setError('');

    onSave({
      title: title.trim(),
      content: content.trim(),
    });
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={
        Platform.OS === 'ios' ? 'padding' : undefined
      }
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.scrollContent}
      >
        <Header
          title="Ghi chú mới."
          subtitle="Mọi ý tưởng đều bắt đầu từ một dòng ghi chú."
          onBack={onBack}
        />

        <View style={styles.content}>
          <View style={styles.introCard}>
            <View style={styles.iconBox}>
              <Text style={styles.icon}>✎</Text>
            </View>

            <View style={styles.introContent}>
              <Text style={styles.introTitle}>
                Không gian sáng tạo
              </Text>

              <Text style={styles.introText}>
                Viết xuống những điều bạn muốn lưu giữ.
              </Text>
            </View>
          </View>

          <View style={styles.formCard}>
            <Text style={styles.formLabel}>
              THÔNG TIN GHI CHÚ
            </Text>

            <CustomInput
              label="Tiêu đề"
              value={title}
              onChangeText={(text) => {
                setTitle(text);

                if (error) {
                  setError('');
                }
              }}
              placeholder="Nhập tiêu đề ghi chú..."
              required
              maxLength={100}
              error={error}
            />

            <CustomInput
              label="Nội dung"
              value={content}
              onChangeText={setContent}
              placeholder="Viết những điều bạn muốn ghi nhớ..."
              multiline
              maxLength={2000}
            />

            <View style={styles.hintBox}>
              <Text style={styles.hintText}>
                * Tiêu đề là thông tin bắt buộc.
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
          title="Lưu ghi chú"
          onPress={handleSave}
        />

        <CustomButton
          title="Hủy bỏ"
          variant="secondary"
          onPress={onBack}
          style={styles.cancelButton}
        />
      </View>
    </KeyboardAvoidingView>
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
  introCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EDEBE7',
    borderRadius: 18,
    padding: 16,
    marginBottom: 20,
  },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#292524',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: 25,
    color: '#FFFFFF',
  },
  introContent: {
    flex: 1,
    marginLeft: 14,
  },
  introTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#292524',
  },
  introText: {
    fontSize: 12,
    lineHeight: 19,
    color: '#78716C',
    marginTop: 4,
  },
  formCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E7E5E4',
    padding: 20,
  },
  formLabel: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    color: '#78716C',
    marginBottom: 24,
  },
  hintBox: {
    backgroundColor: '#F8F7F4',
    borderRadius: 10,
    padding: 12,
  },
  hintText: {
    fontSize: 12,
    color: '#78716C',
    lineHeight: 19,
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
  cancelButton: {
    marginTop: 10,
  },
});