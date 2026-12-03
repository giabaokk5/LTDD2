import { Image, Pressable, Text, View } from 'react-native';
import { styles } from '../styles';

const MENU_ITEMS = [
  ['user', 'My Profile'],
  ['message', 'Message', '3'],
  ['calendar', 'Calender'],
  ['bookmark', 'Bookmark'],
  ['mail', 'Contact Us'],
  ['settings', 'Settings'],
  ['help', 'Helps & FAQs'],
  ['logout', 'Sign Out'],
];

const ICONS = {
  user: '♙',
  message: '♧',
  calendar: '□',
  bookmark: '♡',
  mail: '✉',
  settings: '⚙',
  help: '?',
  logout: '↪',
};

export default function SideMenu({ onClose, onProfile, onSignOut }) {
  const handleMenuPress = (key) => {
    if (key === 'logout') return onSignOut();
    if (key === 'user' && onProfile) return onProfile();
    return onClose();
  };

  return (
    <View style={styles.menuLayer}>
      <Pressable style={styles.menuBackdrop} onPress={onClose} />
      <View style={styles.sideMenu}>
        <Pressable style={styles.menuProfile} onPress={() => handleMenuPress('user')}>
          <Image source={{ uri: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=160' }} style={styles.menuAvatar} />
          <Text style={styles.menuName}>Ashfak Sayem</Text>
        </Pressable>
        <View style={styles.menuItems}>
          {MENU_ITEMS.map(([key, label, badge]) => (
            <Pressable key={key} style={styles.menuItem} onPress={() => handleMenuPress(key)}>
              <View style={styles.menuIconBox}><Text style={styles.menuIcon}>{ICONS[key]}</Text>{badge ? <Text style={styles.menuBadge}>{badge}</Text> : null}</View>
              <Text style={styles.menuLabel}>{label}</Text>
            </Pressable>
          ))}
        </View>
        <Pressable style={styles.upgradeButton} onPress={onClose}>
          <Text style={styles.upgradeIcon}>♛</Text>
          <Text style={styles.upgradeText}>Upgrade Pro</Text>
        </Pressable>
      </View>
    </View>
  );
}
