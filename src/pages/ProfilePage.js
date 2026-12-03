import { useState } from 'react';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';
import BottomNav from '../components/BottomNav';
import ProfileSummary from '../components/ProfileSummary';
import { styles } from '../styles';

const AVATAR_URI = 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=240';

const INTERESTS = [
  { label: 'Games Online', color: '#5D6DF7' },
  { label: 'Concert', color: '#EE5B5E' },
  { label: 'Music', color: '#F7935B' },
  { label: 'Art', color: '#7D67FF' },
  { label: 'Movie', color: '#29D697' },
  { label: 'Others', color: '#39D1F2' },
];

const SHORT_BIO =
  'Enjoy your favorite dishe and a lovely your friends and family and have a great time. Food from local food trucks will be available for purchase.';
const FULL_BIO =
  `${SHORT_BIO} Discover live concerts, local food festivals, and community gatherings tailored around your interests every weekend.`;

export default function ProfilePage({ onBack, onNavigate, onOpenOrganizer }) {
  const [expanded, setExpanded] = useState(false);
  const [editingBio, setEditingBio] = useState(false);
  const [bio, setBio] = useState(SHORT_BIO);
  const [changingInterests, setChangingInterests] = useState(false);
  const [selectedInterests, setSelectedInterests] = useState(
    INTERESTS.map((item) => item.label)
  );

  const toggleInterest = (label) => {
    if (!changingInterests) return;
    setSelectedInterests((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  return (
    <View style={styles.profileScreen}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.profileScroll}>
        <View style={styles.profileTopBar}>
          <Pressable style={styles.profileHeaderLeft} onPress={onBack}>
            <Text style={styles.profileBackArrow}>←</Text>
            <Text style={styles.profileHeaderTitle}>Profile</Text>
          </Pressable>
        </View>

        <ProfileSummary
          avatarUri={AVATAR_URI}
          name="Ashfak Sayem"
          followingCount={350}
          followersCount={346}
        >
          <Pressable
            style={styles.editProfileButton}
            onPress={() => setEditingBio((prev) => !prev)}
          >
            <Text style={styles.editProfileIcon}>✎</Text>
            <Text style={styles.editProfileText}>
              {editingBio ? 'Save Profile' : 'Edit Profile'}
            </Text>
          </Pressable>
        </ProfileSummary>

        <View style={styles.profileSection}>
          <Text style={styles.profileSectionTitle}>About Me</Text>
          {editingBio ? (
            <TextInput
              value={bio}
              onChangeText={setBio}
              multiline
              style={styles.profileBioInput}
            />
          ) : (
            <Text style={styles.profileBioText}>
              {expanded ? FULL_BIO : bio}{' '}
              <Text
                style={styles.profileReadMore}
                onPress={() => setExpanded((prev) => !prev)}
              >
                {expanded ? 'Read Less ^' : 'Read More ⌄'}
              </Text>
            </Text>
          )}
        </View>

        <View style={styles.profileSection}>
          <View style={styles.interestHeaderRow}>
            <Text style={styles.profileSectionTitle}>Interest</Text>
            <Pressable
              style={styles.changeInterestButton}
              onPress={() => setChangingInterests((prev) => !prev)}
            >
              <Text style={styles.changeInterestText}>
                {changingInterests ? '✓ DONE' : '✎ CHANGE'}
              </Text>
            </Pressable>
          </View>

          <View style={styles.interestWrap}>
            {INTERESTS.map((item) => {
              const active = selectedInterests.includes(item.label);
              return (
                <Pressable
                  key={item.label}
                  onPress={() => toggleInterest(item.label)}
                  style={[
                    styles.interestChip,
                    { backgroundColor: item.color, opacity: active ? 1 : 0.35 },
                  ]}
                >
                  <Text style={styles.interestChipText}>{item.label}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <Pressable style={styles.organizerShortcut} onPress={onOpenOrganizer}>
          <Text style={styles.organizerShortcutText}>View Organizer Profile (David Silbia)  ›</Text>
        </Pressable>
      </ScrollView>

      <BottomNav active="profile" onChange={onNavigate} />
    </View>
  );
}
