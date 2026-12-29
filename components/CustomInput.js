import React from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
} from 'react-native';

export default function CustomInput({
  label,
  value,
  onChangeText,
  placeholder,
  multiline = false,
  required = false,
  error,
  maxLength,
  style,
}) {
  return (
    <View style={[styles.container, style]}>
      {label ? (
        <Text style={styles.label}>
          {label}
          {required && (
            <Text style={styles.required}> *</Text>
          )}
        </Text>
      ) : null}

      <TextInput
        style={[
          styles.input,
          multiline && styles.multiline,
          error && styles.inputError,
        ]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#A8A29E"
        multiline={multiline}
        maxLength={maxLength}
        selectionColor="#78716C"
        textAlignVertical={
          multiline ? 'top' : 'center'
        }
        accessibilityLabel={label || placeholder}
      />

      <View style={styles.footer}>
        {error ? (
          <Text style={styles.errorText}>
            {error}
          </Text>
        ) : null}

        {maxLength ? (
          <Text style={styles.counter}>
            {(value || '').length}/{maxLength}
          </Text>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 18,
  },
  label: {
    fontSize: 14,
    fontWeight: '700',
    color: '#44403C',
    marginBottom: 10,
  },
  required: {
    color: '#B45309',
  },
  input: {
    minHeight: 54,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E7E5E4',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    color: '#292524',
    lineHeight: 22,
  },
  multiline: {
    minHeight: 180,
  },
  inputError: {
    borderColor: '#DC2626',
    backgroundColor: '#FFFBFB',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  errorText: {
    color: '#DC2626',
    fontSize: 12,
    marginTop: 7,
    flex: 1,
  },
  counter: {
    fontSize: 11,
    color: '#A8A29E',
    marginTop: 7,
    marginLeft: 'auto',
  },
});