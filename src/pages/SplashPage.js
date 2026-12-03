import { useEffect } from 'react';
import { Text, View } from 'react-native';
import { styles } from '../styles';

export default function SplashPage({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(onFinish, 1300);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return <View style={styles.splashPage}><View style={styles.splashGlow} /><View style={styles.splashBrand}><Text style={styles.brandMark}>e</Text><Text style={styles.brandText}>ventHub</Text></View></View>;
}
