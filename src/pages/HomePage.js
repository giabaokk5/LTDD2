import { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import BottomNav from '../components/BottomNav';
import { CompactEvent, EventCard, SectionHeader } from '../components/EventCard';
import SideMenu from '../components/SideMenu';
import { CATEGORIES, COLORS, EVENTS } from '../constants';
import { styles } from '../styles';

const HOME_CATEGORIES = ['Sports', 'Music', 'Food', 'Art'];

export default function HomePage({ onOpenEvent, onNavigate }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [menuVisible, setMenuVisible] = useState(false);
  const filteredEvents = EVENTS.filter((event) => event.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.homeScroll}>
        <View style={styles.heroHeader}>
          <View style={styles.header}>
            <Pressable style={styles.menuButton} onPress={() => setMenuVisible(true)}><Text style={styles.menuButtonText}>☰</Text></Pressable>
            <View style={styles.locationBlock}><Text style={styles.eyebrowLight}>Current Location</Text><Text style={styles.locationLight}>New York, USA <Text style={styles.chevronLight}>⌄</Text></Text></View>
            <Pressable style={styles.notificationButton}><Text style={styles.notificationText}>♧</Text></Pressable>
          </View>
          <View style={[styles.searchBox, styles.heroSearchBox]}><Text style={[styles.searchIcon, styles.heroSearchIcon]}>⌕</Text><TextInput value={query} onChangeText={setQuery} placeholder="Search..." placeholderTextColor="#AAA9F7" style={[styles.searchInput, styles.heroSearchInput]} /><Pressable style={[styles.filterButton, styles.heroFilterButton]}><Text style={styles.filterIcon}>≡  Filters</Text></Pressable></View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryRow}>{HOME_CATEGORIES.map((category, index) => <Pressable key={category} onPress={() => setActiveCategory(category)} style={[styles.category, styles.heroCategory, styles[`categoryColor${index}`], activeCategory === category && styles.heroCategoryActive]}><Text style={styles.heroCategoryText}>{index === 0 ? '◉' : index === 1 ? '♫' : index === 2 ? '⚒' : '◇'}  {category}</Text></Pressable>)}</ScrollView>
        </View>
        <View style={styles.homeContent}>
          <SectionHeader title="Upcoming Events" action="See All  ›" onPress={() => onNavigate('events')} />
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalList}>{filteredEvents.slice(0, 3).map((event) => <EventCard key={event.id} event={event} onPress={() => onOpenEvent(event)} />)}</ScrollView>
          <View style={styles.banner}><View style={styles.bannerCopy}><Text style={styles.bannerTitle}>Invite your friends</Text><Text style={styles.bannerSubtitle}>Get $20 for ticket</Text><Pressable style={styles.inviteButton}><Text style={styles.inviteText}>INVITE</Text></Pressable></View><Text style={styles.bannerArt}>✦</Text></View>
          <SectionHeader title="Nearby You" action="See All  ›" onPress={() => onNavigate('events')} />
          {filteredEvents.slice(1).map((event) => <CompactEvent key={event.id} event={event} onPress={() => onOpenEvent(event)} />)}
        </View>
      </ScrollView>
      <BottomNav active="home" onChange={onNavigate} />
      {menuVisible ? (
        <SideMenu
          onClose={() => setMenuVisible(false)}
          onProfile={() => {
            setMenuVisible(false);
            onNavigate('profile');
          }}
          onSignOut={() => {
            setMenuVisible(false);
            onNavigate('login');
          }}
        />
      ) : null}
    </>
  );
}
