import { useState } from 'react';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import ProfileSummary from '../components/ProfileSummary';
import { EVENTS } from '../constants';
import { styles } from '../styles';

const AVATAR_URI = 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=240';

const TABS = [
  { key: 'about', label: 'ABOUT' },
  { key: 'event', label: 'EVENT' },
  { key: 'reviews', label: 'REVIEWS' },
];

const ORGANIZER_EVENTS = [
  {
    ...EVENTS[1],
    schedule: '1ST MAY- SAT -2:00 PM',
  },
  {
    ...EVENTS[2],
    title: "Jo malone london's mother's day",
    schedule: '1ST MAY- SAT -2:00 PM',
  },
  {
    ...EVENTS[3],
    title: "Women's leadership conference",
    schedule: '1ST MAY- SAT -2:00 PM',
  },
];

const REVIEWS = [
  {
    id: 1,
    name: 'Rocks Velkeinjen',
    date: '10 Feb',
    stars: '★★★★',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120',
    comment:
      'Cinemas is the ultimate experience to see new movies in Gold Class or Vmax. Find a cinema near you.',
  },
  {
    id: 2,
    name: 'Angelina Zolly',
    date: '10 Feb',
    stars: '★★★★',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120',
    comment:
      'Cinemas is the ultimate experience to see new movies in Gold Class or Vmax. Find a cinema near you.',
  },
  {
    id: 3,
    name: 'Zenifero Bolex',
    date: '10 Feb',
    stars: '★★★★',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120',
    comment:
      'Cinemas is the ultimate experience to see new movies in Gold Class or Vmax. Find a cinema near you.',
  },
];

const SHORT_BIO =
  'Enjoy your favorite dishe and a lovely your friends and family and have a great time. Food from local food trucks will be available for purchase.';
const FULL_BIO =
  `${SHORT_BIO} Our team curates live concerts, workshops, and community meetups across the city every month.`;

export default function OrganizerProfilePage({ onBack, onOpenEvent }) {
  const [activeTab, setActiveTab] = useState('about');
  const [following, setFollowing] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const followerCount = following ? 347 : 346;

  return (
    <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.organizerScroll}>
      <View style={styles.profileTopBar}>
        <Pressable style={styles.profileHeaderLeft} onPress={onBack}>
          <Text style={styles.profileBackArrow}>←</Text>
        </Pressable>
        <Pressable style={styles.organizerMenuButton}>
          <Text style={styles.organizerMenuDots}>⋮</Text>
        </Pressable>
      </View>

      <ProfileSummary
        avatarUri={AVATAR_URI}
        name="David Silbia"
        followingCount={350}
        followersCount={followerCount}
      >
        <View style={styles.organizerActionsRow}>
          <Pressable
            style={[styles.followButton, following && styles.followingButton]}
            onPress={() => setFollowing((prev) => !prev)}
          >
            <Text style={[styles.followButtonText, following && styles.followingButtonText]}>
              {following ? '✓  Following' : '+  Follow'}
            </Text>
          </Pressable>
          <Pressable style={styles.messageButton}>
            <Text style={styles.messageButtonText}>💬  Messages</Text>
          </Pressable>
        </View>
      </ProfileSummary>

      <View style={styles.organizerTabBar}>
        {TABS.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <Pressable
              key={tab.key}
              style={styles.organizerTabItem}
              onPress={() => setActiveTab(tab.key)}
            >
              <Text style={[styles.organizerTabText, isActive && styles.organizerTabTextActive]}>
                {tab.label}
              </Text>
              {isActive ? <View style={styles.organizerTabUnderline} /> : null}
            </Pressable>
          );
        })}
      </View>

      {activeTab === 'about' ? (
        <View style={styles.organizerTabBody}>
          <Text style={styles.profileBioText}>
            {expanded ? FULL_BIO : SHORT_BIO}{' '}
            <Text style={styles.profileReadMore} onPress={() => setExpanded((prev) => !prev)}>
              {expanded ? 'Read Less' : 'Read More'}
            </Text>
          </Text>
        </View>
      ) : null}

      {activeTab === 'event' ? (
        <View style={styles.organizerTabBody}>
          {ORGANIZER_EVENTS.map((item) => (
            <Pressable
              key={item.id}
              style={styles.organizerEventCard}
              onPress={() => onOpenEvent?.(item)}
            >
              <Image source={{ uri: item.image }} style={styles.organizerEventImage} />
              <View style={styles.organizerEventCopy}>
                <Text style={styles.organizerEventDate}>{item.schedule}</Text>
                <Text numberOfLines={2} style={styles.organizerEventTitle}>
                  {item.title}
                </Text>
              </View>
            </Pressable>
          ))}
        </View>
      ) : null}

      {activeTab === 'reviews' ? (
        <View style={styles.organizerTabBody}>
          {REVIEWS.map((review) => (
            <View key={review.id} style={styles.reviewItem}>
              <Image source={{ uri: review.avatar }} style={styles.reviewAvatar} />
              <View style={styles.reviewContent}>
                <View style={styles.reviewHeaderRow}>
                  <Text style={styles.reviewAuthor}>{review.name}</Text>
                  <Text style={styles.reviewDate}>{review.date}</Text>
                </View>
                <Text style={styles.reviewStars}>{review.stars}</Text>
                <Text style={styles.reviewComment}>{review.comment}</Text>
              </View>
            </View>
          ))}
        </View>
      ) : null}
    </ScrollView>
  );
}
