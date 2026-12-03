import { useRef, useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';
import { styles } from '../styles';

export default function VerificationPage({ onContinue, onBack }) {
  const [code, setCode] = useState(['', '', '', '']);
  const inputs = useRef([]);
  const updateCode = (value, index) => {
    const next = [...code];
    next[index] = value.slice(-1);
    setCode(next);
    if (value && index < 3) inputs.current[index + 1]?.focus();
  };

  return <View style={styles.authPage}><Pressable onPress={onBack}><Text style={styles.authBack}>{'<'}  Back</Text></Pressable><Text style={styles.verifyTitle}>Verification</Text><Text style={styles.verifySubtitle}>We've sent you the verification{`\n`}code on +1 262 0323 7631</Text><View style={styles.codeRow}>{code.map((value, index) => <TextInput key={index} ref={(input) => { inputs.current[index] = input; }} value={value} onChangeText={(text) => updateCode(text, index)} keyboardType="number-pad" maxLength={1} style={[styles.codeInput, value && styles.codeInputActive]} />)}</View><Pressable style={styles.authPrimary} onPress={onContinue}><Text style={styles.authPrimaryText}>CONTINUE  {'>'}</Text></Pressable><Text style={styles.resendText}>Re-send code in <Text style={styles.authLink}>0:20</Text></Text></View>;
}
