import { Image, Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import BottomNav from '../components/BottomNav';
import { COLORS, EVENTS } from '../constants';
import { styles } from '../styles';

const FILTERS = [
  ['Sports', '✿', '#FFE9E9'],
  ['Music', '♫', '#EAF0FF'],
  ['Food', '⚒', '#E7FFF7'],
  ['Art', '◇', '#FFF2E4'],
];

const MARKERS = [
  { top: '28%', left: '19%', color: '#6B6DF6', icon: '▣' },
  { top: '18%', left: '57%', color: '#1FD8A0', icon: '✕' },
  { top: '43%', left: '67%', color: '#1EB7DA', icon: '●' },
  { top: '56%', left: '32%', color: '#FF6468', icon: '●' },
  { top: '79%', left: '89%', color: '#5D6CF2', icon: '●' },
];

export default function MapPage({ onNavigate, onOpenEvent }) {
  const event = EVENTS[2];

  return (
    <View style={styles.mapPage}>
      <View style={styles.mapTopBar}>
        <View style={styles.mapSearch}>
          <Text style={styles.mapSearchIcon}>⌕</Text>
          <TextInput placeholder="Find food or restaurants..." placeholderTextColor="#B7BAC4" style={styles.mapSearchInput} />
          <Text style={styles.mapSearchAction}>◉</Text>
        </View>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.mapFilters}>
          {FILTERS.map(([label, icon, color]) => (
            <Pressable key={label} style={[styles.mapFilter, { backgroundColor: color }]}>
              <Text style={styles.mapFilterText}>{icon}  {label}</Text>
            </Pressable>
          ))}
        </ScrollView>
      </View>

      <View style={styles.mapCanvas}>
        <View style={styles.mapRoads}>
          <Text style={[styles.mapRoadLine, styles.mapRoadLineOne]}>╱╲╱╲╱╲╱╲╱╲╱</Text>
          <Text style={[styles.mapRoadLine, styles.mapRoadLineTwo]}>╲╱╲╱╲╱╲╱╲╱╲</Text>
          <Text style={[styles.mapRoadLine, styles.mapRoadLineThree]}>╱╲╱╲╱╲╱╲╱╲╱</Text>
          <Text style={[styles.mapRoadLine, styles.mapRoadLineFour]}>╲╱╲╱╲╱╲╱╲╱╲</Text>
          <Text style={[styles.mapRoadName, styles.mapRoadNameOne]}>NORTHEAST</Text>
          <Text style={[styles.mapRoadName, styles.mapRoadNameTwo]}>MESA ST</Text>
        </View>
        {MARKERS.map((marker, index) => (
          <View key={index} style={[styles.mapMarker, { top: marker.top, left: marker.left, backgroundColor: marker.color }]}>
            <Text style={styles.mapMarkerText}>{marker.icon}</Text>
          </View>
        ))}
        <Pressable style={styles.mapLocateButton}>
          <Text style={styles.mapLocateText}>⌾</Text>
        </Pressable>
      </View>

      <Pressable style={styles.mapEventPreview} onPress={() => onOpenEvent(event)}>
        <Image source={{ uri: event.image }} style={styles.mapEventImage} />
        <View style={styles.mapEventCopy}>
          <Text style={styles.mapEventDate}>Wed, Aug 24 · 5:30 PM</Text>
          <Text numberOfLines={2} style={styles.mapEventTitle}>{event.title}</Text>
          <Text numberOfLines={1} style={styles.mapEventMeta}>●  {event.location}</Text>
        </View>
        <Text style={styles.mapPreviewMore}>›</Text>
      </Pressable>

      <BottomNav active="map" onChange={onNavigate} />
    </View>
  );
}
