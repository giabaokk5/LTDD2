import { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import { COLORS } from '../constants';
import { styles } from '../styles';

export default function SignUpPage({ onSignIn, onSignUp }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <ScrollView contentContainerStyle={styles.authPage}>
      <View style={styles.authBrand}><Text style={styles.brandMark}>e</Text><Text style={styles.brandText}>ventHub</Text></View>
      <Text style={styles.authTitle}>Sign up</Text>
      <Text style={styles.authLabel}>Full name</Text>
      <View style={styles.authInputWrap}><Text style={styles.inputIcon}>o</Text><TextInput value={name} onChangeText={setName} placeholder="Full name" placeholderTextColor={COLORS.muted} style={styles.authInput} /></View>
      <Text style={styles.authLabel}>Email address</Text>
      <View style={styles.authInputWrap}><Text style={styles.inputIcon}>@</Text><TextInput value={email} onChangeText={setEmail} placeholder="abc@email.com" placeholderTextColor={COLORS.muted} keyboardType="email-address" autoCapitalize="none" style={styles.authInput} /></View>
      <Text style={styles.authLabel}>Password</Text>
      <View style={styles.authInputWrap}><Text style={styles.inputIcon}>*</Text><TextInput value={password} onChangeText={setPassword} placeholder="Your password" placeholderTextColor={COLORS.muted} secureTextEntry style={styles.authInput} /><Text style={styles.inputTrailing}>o</Text></View>
      <Text style={styles.passwordHint}>Password must be at least 8 characters</Text>
      <Pressable style={styles.authPrimary} onPress={onSignUp}><Text style={styles.authPrimaryText}>SIGN UP  {'>'}</Text></Pressable>
      <View style={styles.authDivider}><View style={styles.authLine} /><Text style={styles.authOr}>OR</Text><View style={styles.authLine} /></View>
      <Pressable style={styles.socialButton}><Text style={styles.socialText}>G  Continue with Google</Text></Pressable>
      <Text style={styles.authFooter}>Already have an account? <Text onPress={onSignIn} style={styles.authLink}>Sign in</Text></Text>
    </ScrollView>
  );
}
