import React, { useState, useEffect } from 'react';
import {
  View,
  StatusBar,
  StyleSheet,
  Platform,
  SafeAreaView,
  BackHandler,
} from 'react-native';

import NoteListScreen from './screens/NoteListScreen';
import NoteDetailScreen from './screens/NoteDetailScreen';
import NoteAddScreen from './screens/NoteAddScreen';

import { initialNotes } from './data/notes';

export default function App() {
  const [notes, setNotes] = useState(initialNotes);

  const [currentScreen, setCurrentScreen] =
    useState('list');

  const [selectedNote, setSelectedNote] =
    useState(null);

  // Quay về danh sách ghi chú
  const handleBack = () => {
    setSelectedNote(null);
    setCurrentScreen('list');
  };

  // Mở màn hình chi tiết
  const handleSelectNote = (note) => {
    setSelectedNote(note);
    setCurrentScreen('detail');
  };

  // Mở màn hình thêm ghi chú
  const handleAddNote = () => {
    setCurrentScreen('add');
  };

  // Lưu ghi chú mới
  const handleSaveNote = (noteData) => {
    const newNote = {
      id: Date.now().toString(),
      title: noteData.title.trim(),
      content: noteData.content.trim(),
      createdAt: new Date().toISOString(),
    };

    setNotes((previousNotes) => [
      newNote,
      ...previousNotes,
    ]);

    setSelectedNote(null);
    setCurrentScreen('list');
  };

  // Xử lý nút Back vật lý trên Android
  useEffect(() => {
    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        if (currentScreen !== 'list') {
          setSelectedNote(null);
          setCurrentScreen('list');
          return true;
        }

        return false;
      }
    );

    return () => subscription.remove();
  }, [currentScreen]);

  // Điều hướng giữa ba màn hình
  const renderScreen = () => {
    switch (currentScreen) {
      case 'detail':
        return (
          <NoteDetailScreen
            note={selectedNote}
            onBack={handleBack}
          />
        );

      case 'add':
        return (
          <NoteAddScreen
            onSave={handleSaveNote}
            onBack={handleBack}
          />
        );

      case 'list':
      default:
        return (
          <NoteListScreen
            notes={notes}
            onSelectNote={handleSelectNote}
            onAddNote={handleAddNote}
          />
        );
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#F8F7F4"
      />

      <View style={styles.container}>
        {renderScreen()}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8F7F4',
    paddingTop:
      Platform.OS === 'android'
        ? StatusBar.currentHeight || 0
        : 0,
  },
  container: {
    flex: 1,
    backgroundColor: '#F8F7F4',
  },
});