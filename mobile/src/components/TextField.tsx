import type { ReactNode } from 'react';
import { useState } from 'react';
import type { TextInputProps } from 'react-native';
import { StyleSheet, Text, TextInput, View } from 'react-native';

import { colors, fontFamily, radius, spacing } from '@/theme/tokens';

type TextFieldProps = TextInputProps & {
  label: string;
  leadingIcon: ReactNode;
  trailingAdornment?: ReactNode;
  hasError?: boolean;
  helperText?: string;
};

export function TextField({
  label,
  leadingIcon,
  trailingAdornment,
  hasError,
  helperText,
  onFocus,
  onBlur,
  style,
  ...inputProps
}: TextFieldProps) {
  const [focused, setFocused] = useState(false);

  return (
    <View>
      <Text style={styles.label}>{label}</Text>
      <View
        style={[
          styles.field,
          focused && !hasError && styles.fieldFocused,
          hasError && styles.fieldError,
        ]}
      >
        {leadingIcon}
        <TextInput
          style={[styles.input, style]}
          placeholderTextColor={colors.textTertiary}
          selectionColor={colors.accent}
          onFocus={(e) => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocused(false);
            onBlur?.(e);
          }}
          {...inputProps}
        />
        {trailingAdornment}
      </View>
      {helperText ? <Text style={styles.helperText}>{helperText}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  label: {
    fontFamily: fontFamily.bodySemiBold,
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 7,
  },
  field: {
    height: 50,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: spacing.lg,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  fieldFocused: {
    // No `elevation` here: combined with shadowColor it's known to ghost onto
    // the wrong sibling on Android when the keyboard opening resizes the
    // scroll view mid-focus. The border-color swap alone reads fine on
    // Android; the glow is an iOS-only nicety (Android ignores shadowColor).
    borderColor: colors.accent,
    shadowColor: colors.accent,
    shadowOpacity: 0.5,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 0 },
  },
  fieldError: {
    borderColor: colors.danger,
    shadowColor: colors.danger,
    shadowOpacity: 0.35,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 0 },
  },
  input: {
    flex: 1,
    fontFamily: fontFamily.body,
    fontSize: 14,
    color: colors.text,
    padding: 0,
  },
  helperText: {
    fontFamily: fontFamily.body,
    fontSize: 11,
    color: colors.textTertiary,
    marginTop: 6,
  },
});
