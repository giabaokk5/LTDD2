import { Image, Pressable, Text, View } from 'react-native';
import { styles } from '../styles';

export function SectionHeader({ title, action, onPress }) {
  return <View style={styles.sectionHeader}><Text style={styles.sectionTitle}>{title}</Text><Pressable onPress={onPress}><Text style={styles.sectionAction}>{action}</Text></Pressable></View>;
}

export function EventCard({ event, onPress }) {
  return <Pressable style={styles.eventCard} onPress={onPress}><View style={styles.eventImageWrap}><Image source={{ uri: event.image }} style={styles.eventImage} /><View style={styles.dateBadge}><Text style={styles.dateNumber}>10</Text><Text style={styles.dateMonth}>JUNE</Text></View><View style={styles.bookmarkButton}><Text style={styles.bookmarkText}>▮</Text></View></View><View style={styles.eventCardBody}><Text numberOfLines={1} style={styles.eventTitle}>{event.title}</Text><View style={styles.cardFooter}><Text style={styles.avatarStack}>●●●</Text><Text style={styles.attendees}>+20 Going</Text></View><Text numberOfLines={1} style={styles.eventLocation}>●  {event.location}</Text></View></Pressable>;
}

export function CompactEvent({ event, onPress }) {
  return <Pressable style={styles.compactEvent} onPress={onPress}><Image source={{ uri: event.image }} style={styles.compactImage} /><View style={styles.compactCopy}><Text style={styles.eventDate}>{event.date}</Text><Text numberOfLines={1} style={styles.compactTitle}>{event.title}</Text><Text style={styles.eventLocation}>{event.location}</Text></View><Text style={styles.more}>...</Text></Pressable>;
}
