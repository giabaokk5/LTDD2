import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import { styles } from '../styles';

const ORGANIZER_AVATAR = 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=160';

export default function EventDetail({ event, onBack, onOpenOrganizer }) {
  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.detailContent}>
      <Pressable style={styles.backButton} onPress={onBack}>
        <Text style={styles.backText}>{'<'}  Event Details</Text>
      </Pressable>
      <Image source={{ uri: event.image }} style={styles.detailImage} />
      <View style={styles.detailBody}>
        <Text style={styles.detailDate}>{event.date}</Text>
        <Text style={styles.detailTitle}>{event.title}</Text>
        <Text style={styles.detailMeta}>Calendar  {event.location}</Text>
        <Text style={styles.detailMeta}>Location  New York, USA</Text>
        <Pressable style={styles.detailOrganizerRow} onPress={onOpenOrganizer}>
          <Image source={{ uri: ORGANIZER_AVATAR }} style={styles.detailOrganizerAvatar} />
          <View style={styles.detailOrganizerCopy}>
            <Text style={styles.detailOrganizerName}>David Silbia</Text>
            <Text style={styles.detailOrganizerRole}>Organizer</Text>
          </View>
          <View style={styles.detailOrganizerBadge}>
            <Text style={styles.detailOrganizerBadgeText}>View Profile</Text>
          </View>
        </Pressable>
        <View style={styles.divider} />
        <Text style={styles.aboutTitle}>About Event</Text>
        <Text style={styles.aboutCopy}>Enjoy your favorite music, good company and a memorable day. Bring your friends and discover an experience made for you.</Text>
        <Pressable style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>BUY TICKET  {'>'}</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
