import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Link, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { FadeInSection } from '@/components/FadeInSection';
import {
  AlertIcon,
  AtSignIcon,
  ChevronLeftIcon,
  EyeIcon,
  EyeOffIcon,
  LockIcon,
  LogoMarkIcon,
  MailIcon,
  UserIcon,
} from '@/components/icons';
import { PrimaryButton } from '@/components/PrimaryButton';
import { ScreenBackdrop } from '@/components/ScreenBackdrop';
import { TextField } from '@/components/TextField';
import { AuthNotConfiguredError, signUp } from '@/services/auth';
import { alpha, colors, fontFamily, radius, spacing } from '@/theme/tokens';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;

type FieldErrors = { fullName?: boolean; nickname?: boolean; email?: boolean; password?: boolean };

export function CreateAccountScreen() {
  const router = useRouter();

  const [fullName, setFullName] = useState('');
  const [nickname, setNickname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const handleCreateAccount = async () => {
    setError(null);
    setFieldErrors({});
    const trimmedName = fullName.trim();
    const trimmedNickname = nickname.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedNickname || !trimmedEmail || !password) {
      setError('Fill in every field to continue.');
      setFieldErrors({
        fullName: !trimmedName,
        nickname: !trimmedNickname,
        email: !trimmedEmail,
        password: !password,
      });
      return;
    }
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setError('Enter a valid email address.');
      setFieldErrors({ email: true });
      return;
    }
    if (password.length < MIN_PASSWORD_LENGTH) {
      setError(`Password must be at least ${MIN_PASSWORD_LENGTH} characters.`);
      setFieldErrors({ password: true });
      return;
    }

    setLoading(true);
    try {
      await signUp({
        fullName: trimmedName,
        nickname: trimmedNickname,
        email: trimmedEmail,
        password,
      });
    } catch (e) {
      // A config/connectivity error (like this stub) isn't caused by any of
      // the values entered, so it doesn't highlight fields — just the message.
      setError(e instanceof AuthNotConfiguredError ? e.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.root}>
      <ScreenBackdrop />
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
          >
            <FadeInSection delay={0} style={styles.topline}>
              <Pressable onPress={() => router.back()} hitSlop={8} style={styles.backButton}>
                <ChevronLeftIcon size={16} color={colors.text} />
              </Pressable>
              <LinearGradient
                colors={[colors.surfaceElevated, colors.surface]}
                start={{ x: 0.2, y: 0 }}
                end={{ x: 0.8, y: 1 }}
                style={styles.mark}
              >
                <LogoMarkIcon size={20} color={colors.accent} />
              </LinearGradient>
            </FadeInSection>

            <FadeInSection delay={70}>
              <Text style={styles.heading}>Create your account</Text>
              <Text style={styles.subheading}>Join CricScorer to score, track and share matches.</Text>
            </FadeInSection>

            <FadeInSection delay={140} style={styles.form}>
              <TextField
                label="Full name"
                leadingIcon={<UserIcon size={17} color={colors.textTertiary} />}
                placeholder="Arjun Rao"
                value={fullName}
                onChangeText={setFullName}
                hasError={Boolean(fieldErrors.fullName)}
                autoCapitalize="words"
                textContentType="name"
                returnKeyType="next"
              />

              <TextField
                label="Nickname"
                leadingIcon={<AtSignIcon size={17} color={colors.textTertiary} />}
                placeholder="AJ"
                value={nickname}
                onChangeText={setNickname}
                hasError={Boolean(fieldErrors.nickname)}
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="next"
                helperText="Shown on scorecards and leaderboards"
              />

              <TextField
                label="Email"
                leadingIcon={<MailIcon size={17} color={colors.textTertiary} />}
                placeholder="you@club.com"
                value={email}
                onChangeText={setEmail}
                hasError={Boolean(fieldErrors.email)}
                autoCapitalize="none"
                autoCorrect={false}
                keyboardType="email-address"
                textContentType="emailAddress"
                returnKeyType="next"
              />

              <View>
                <TextField
                  label="Password"
                  leadingIcon={<LockIcon size={16} color={colors.textTertiary} />}
                  placeholder="At least 8 characters"
                  value={password}
                  onChangeText={setPassword}
                  hasError={Boolean(fieldErrors.password)}
                  secureTextEntry={!passwordVisible}
                  textContentType="newPassword"
                  returnKeyType="go"
                  onSubmitEditing={handleCreateAccount}
                  trailingAdornment={
                    <Pressable
                      onPress={() => setPasswordVisible((v) => !v)}
                      hitSlop={8}
                      accessibilityLabel={passwordVisible ? 'Hide password' : 'Show password'}
                    >
                      {passwordVisible ? (
                        <EyeOffIcon size={18} color={colors.textTertiary} />
                      ) : (
                        <EyeIcon size={18} color={colors.textTertiary} />
                      )}
                    </Pressable>
                  }
                />
                {error ? (
                  <View style={styles.errorRow}>
                    <AlertIcon size={13} color={colors.danger} />
                    <Text style={styles.errorText}>{error}</Text>
                  </View>
                ) : null}
              </View>
            </FadeInSection>

            <FadeInSection delay={280}>
              <PrimaryButton label="Create Account" onPress={handleCreateAccount} loading={loading} />
              <Text style={styles.terms}>
                By continuing you agree to CricScorer&apos;s Terms &amp; Privacy Policy
              </Text>
            </FadeInSection>

            <View style={styles.spacer} />

            <FadeInSection delay={340}>
              <Text style={styles.footerText}>
                Already have an account?{' '}
                <Link href="/sign-in" style={styles.footerLink}>
                  Sign in
                </Link>
              </Text>
            </FadeInSection>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.bg },
  flex: { flex: 1 },
  safeArea: { flex: 1 },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: spacing.xxl,
    paddingTop: 20,
    paddingBottom: 30,
  },
  topline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 8,
  },
  backButton: {
    width: 34,
    height: 34,
    borderRadius: radius.sm,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mark: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: alpha.accentBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heading: {
    fontFamily: fontFamily.displaySemiBold,
    fontSize: 21,
    color: colors.text,
    marginTop: 16,
  },
  subheading: {
    fontFamily: fontFamily.body,
    fontSize: 13,
    color: colors.textSecondary,
    marginTop: 4,
  },
  form: {
    marginTop: 26,
    gap: 14,
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 7,
  },
  errorText: {
    fontFamily: fontFamily.bodySemiBold,
    fontSize: 12,
    color: colors.danger,
  },
  terms: {
    fontFamily: fontFamily.body,
    fontSize: 11,
    color: colors.textTertiary,
    textAlign: 'center',
    lineHeight: 16,
    marginTop: 14,
  },
  spacer: {
    flex: 1,
    minHeight: spacing.xl,
  },
  footerText: {
    fontFamily: fontFamily.body,
    fontSize: 13,
    textAlign: 'center',
    color: colors.textSecondary,
  },
  footerLink: {
    fontFamily: fontFamily.bodyBold,
    color: colors.accent,
  },
});
