import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { COLORS } from '../constants';
import { styles } from '../styles';

export default function LoginPage({ onSignUp, onSignIn, onForgotPassword }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <View style={styles.authPage}>
      <View style={styles.authBrand}><Text style={styles.brandMark}>e</Text><Text style={styles.brandText}>ventHub</Text></View>
      <Text style={styles.authTitle}>Sign in</Text>
      <Text style={styles.authLabel}>Email address</Text>
      <View style={styles.authInputWrap}><Text style={styles.inputIcon}>@</Text><TextInput value={email} onChangeText={setEmail} placeholder="abc@email.com" placeholderTextColor={COLORS.muted} keyboardType="email-address" autoCapitalize="none" style={styles.authInput} /></View>
      <View style={styles.authLabelRow}><Text style={styles.authLabel}>Password</Text><Pressable onPress={onForgotPassword}><Text style={styles.forgotText}>Forgot Password?</Text></Pressable></View>
      <View style={styles.authInputWrap}><Text style={styles.inputIcon}>*</Text><TextInput value={password} onChangeText={setPassword} placeholder="Your password" placeholderTextColor={COLORS.muted} secureTextEntry style={styles.authInput} /><Text style={styles.inputTrailing}>o</Text></View>
      <View style={styles.rememberRow}><View style={styles.rememberCheck}><Text style={styles.rememberCheckMark}>✓</Text></View><Text style={styles.rememberText}>Remember me</Text></View>
      <Pressable style={styles.authPrimary} onPress={onSignIn}><Text style={styles.authPrimaryText}>SIGN IN  {'>'}</Text></Pressable>
      <View style={styles.authDivider}><View style={styles.authLine} /><Text style={styles.authOr}>OR</Text><View style={styles.authLine} /></View>
      <Pressable style={styles.socialButton}><Text style={styles.socialText}>G  Continue with Google</Text></Pressable>
      <Pressable style={styles.socialButton}><Text style={styles.socialText}>f  Continue with Facebook</Text></Pressable>
      <Text style={styles.authFooter}>Don't have an account? <Text onPress={onSignUp} style={styles.authLink}>Sign up</Text></Text>
    </View>
  );
}
