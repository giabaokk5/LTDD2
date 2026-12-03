import { useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { COLORS } from '../constants';
import { styles } from '../styles';

export default function ResetPasswordPage({ onSend, onBack }) {
  const [email, setEmail] = useState('');
  return <View style={styles.authPage}><Pressable onPress={onBack}><Text style={styles.authBack}>{'<'}  Back</Text></Pressable><Text style={styles.resetTitle}>Reset Password</Text><Text style={styles.resetSubtitle}>Please enter your email address to{`\n`}request a password reset</Text><Text style={styles.authLabel}>Email address</Text><View style={styles.authInputWrap}><Text style={styles.inputIcon}>@</Text><TextInput value={email} onChangeText={setEmail} placeholder="abc@email.com" placeholderTextColor={COLORS.muted} keyboardType="email-address" autoCapitalize="none" style={styles.authInput} /></View><Pressable style={styles.authPrimary} onPress={onSend}><Text style={styles.authPrimaryText}>SEND  {'>'}</Text></Pressable></View>;
}
