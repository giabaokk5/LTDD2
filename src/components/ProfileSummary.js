import { Image, Text, View } from 'react-native';
import { styles } from '../styles';

export default function ProfileSummary({
  avatarUri,
  name,
  followingCount,
  followersCount,
  children,
}) {
  return (
    <View style={styles.profileIdentity}>
      <Image source={{ uri: avatarUri }} style={styles.profileAvatar} />
      <Text style={styles.profileName}>{name}</Text>

      <View style={styles.profileStatsRow}>
        <View style={styles.profileStatBox}>
          <Text style={styles.profileStatValue}>{followingCount}</Text>
          <Text style={styles.profileStatLabel}>Following</Text>
        </View>
        <View style={styles.profileStatDivider} />
        <View style={styles.profileStatBox}>
          <Text style={styles.profileStatValue}>{followersCount}</Text>
          <Text style={styles.profileStatLabel}>Followers</Text>
        </View>
      </View>

      {children}
    </View>
  );
}
