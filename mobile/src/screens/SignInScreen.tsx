import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

import { FadeInSection } from '@/components/FadeInSection';
import {
  AlertIcon,
  AppleIcon,
  EyeIcon,
  EyeOffIcon,
  GoogleIcon,
  LockIcon,
  LogoMarkIcon,
  MailIcon,
} from '@/components/icons';
import { OAuthButton } from '@/components/OAuthButton';
import { PrimaryButton } from '@/components/PrimaryButton';
import { ScreenBackdrop } from '@/components/ScreenBackdrop';
import { TextField } from '@/components/TextField';
import {
  AuthNotConfiguredError,
  signInWithApple,
  signInWithGoogle,
  signInWithPassword,
} from '@/services/auth';
import { alpha, colors, fontFamily, radius, spacing } from '@/theme/tokens';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FieldErrors = { email?: boolean; password?: boolean };

export function SignInScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});

  const handleSignIn = async () => {
    setError(null);
    setFieldErrors({});
    const trimmedEmail = email.trim();

    if (!trimmedEmail || !password) {
      setError('Enter your email and password.');
      setFieldErrors({ email: !trimmedEmail, password: !password });
      return;
    }
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setError('Enter a valid email address.');
      setFieldErrors({ email: true });
      return;
    }

    setLoading(true);
    try {
      await signInWithPassword({ email: trimmedEmail, password });
    } catch (e) {
      // A config/connectivity error (like this stub) isn't either field's
      // fault, so it doesn't highlight them — only a real "wrong password"
      // response from a backend should mark both fields.
      setError(e instanceof AuthNotConfiguredError ? e.message : 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleOAuth = async (provider: 'google' | 'apple') => {
    try {
      await (provider === 'google' ? signInWithGoogle() : signInWithApple());
    } catch (e) {
      Alert.alert('Coming soon', e instanceof Error ? e.message : 'Please try again.');
    }
  };

  const handleForgotPassword = () => {
    Alert.alert('Coming soon', "Password reset isn't available yet.");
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
            <FadeInSection delay={0} style={styles.markWrap}>
              <LinearGradient
                colors={[colors.surfaceElevated, colors.surface]}
                start={{ x: 0.2, y: 0 }}
                end={{ x: 0.8, y: 1 }}
                style={styles.mark}
              >
                <LogoMarkIcon size={28} color={colors.accent} />
              </LinearGradient>
            </FadeInSection>

            <FadeInSection delay={70}>
              <Text style={styles.wordmark}>CRICSCORER</Text>
            </FadeInSection>

            <FadeInSection delay={130}>
              <Text style={styles.tagline}>Score smarter. Every ball counts.</Text>
            </FadeInSection>

            <FadeInSection delay={220} style={styles.form}>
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
                  placeholder="Enter your password"
                  value={password}
                  onChangeText={setPassword}
                  hasError={Boolean(fieldErrors.password)}
                  secureTextEntry={!passwordVisible}
                  textContentType="password"
                  returnKeyType="go"
                  onSubmitEditing={handleSignIn}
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

              <View style={styles.forgotRow}>
                <Pressable onPress={handleForgotPassword} hitSlop={8}>
                  <Text style={styles.forgotText}>Forgot password?</Text>
                </Pressable>
              </View>

              <PrimaryButton label="Sign In" onPress={handleSignIn} loading={loading} />
            </FadeInSection>

            <FadeInSection delay={340} style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>OR CONTINUE WITH</Text>
              <View style={styles.dividerLine} />
            </FadeInSection>

            <FadeInSection delay={400} style={styles.oauth}>
              <OAuthButton
                icon={<GoogleIcon size={18} />}
                label="Continue with Google"
                onPress={() => handleOAuth('google')}
              />
              <OAuthButton
                icon={<AppleIcon size={16} color={colors.text} />}
                label="Continue with Apple"
                onPress={() => handleOAuth('apple')}
              />
            </FadeInSection>

            <View style={styles.spacer} />

            <FadeInSection delay={460}>
              <Text style={styles.footerText}>
                New to CricScorer?{' '}
                <Link href="/create-account" style={styles.footerLink}>
                  Create account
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
    paddingTop: 36,
    paddingBottom: 30,
  },
  markWrap: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  mark: {
    width: 60,
    height: 60,
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: alpha.accentBorder,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.accent,
    shadowOpacity: 0.5,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 12 },
    elevation: 8,
  },
  wordmark: {
    fontFamily: fontFamily.displayBold,
    fontSize: 25,
    letterSpacing: 1,
    textAlign: 'center',
    color: colors.text,
  },
  tagline: {
    fontFamily: fontFamily.body,
    fontSize: 13,
    textAlign: 'center',
    color: colors.textSecondary,
    marginTop: 6,
  },
  form: {
    marginTop: 34,
    gap: spacing.lg,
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
  forgotRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  forgotText: {
    fontFamily: fontFamily.bodySemiBold,
    fontSize: 12,
    color: colors.textSecondary,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 22,
    marginBottom: 22,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.border,
  },
  dividerText: {
    fontFamily: fontFamily.bodySemiBold,
    fontSize: 11,
    letterSpacing: 0.5,
    color: colors.textTertiary,
  },
  oauth: {
    gap: 10,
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
