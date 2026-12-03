import { Image, Pressable, Text, View } from 'react-native';
import { styles } from '../styles';

const SLIDES = [
  ['Explore Upcoming and Nearby Events', 'In publishing and graphic design, Lorem is a placeholder text commonly', 'EVENTS'],
  ['Web Have Modern Events Calendar Feature', 'In publishing and graphic design, Lorem is a placeholder text commonly', 'CALENDAR'],
  ['To Look Up More Events or Activities Nearby By Map', 'In publishing and graphic design, Lorem is a placeholder text commonly', 'MAP'],
];

export default function Onboarding({ page, onNext, onSkip }) {
  const [title, copy, art] = SLIDES[page];
  return (
    <View style={styles.onboarding}>
      <View style={styles.onboardingVisual}>
        <View style={styles.phoneMockup}><View style={styles.phoneNotch} /><View style={styles.mockHeader}><Text style={styles.mockMenu}>☰</Text><Text style={styles.mockLocation}>New York, USA</Text><Text style={styles.mockBell}>o</Text></View><View style={styles.mockSearch}><Text style={styles.mockSearchText}>⌕  Search...</Text></View><View style={styles.mockChips}><Text style={styles.mockChipPink}>◉ Sports</Text><Text style={styles.mockChipOrange}>♫ Music</Text><Text style={styles.mockChipGreen}>⚒ Food</Text></View>{page === 1 ? <CalendarMockup /> : page === 2 ? <MapMockup /> : <HomeMockup />}</View>
      </View>
      <View style={styles.onboardingBottom}><Text style={styles.onboardingTitle}>{title}</Text><Text style={styles.onboardingCopy}>{copy}</Text><View style={styles.pagination}>{[0, 1, 2].map((dot) => <View key={dot} style={[styles.dot, page === dot && styles.activeDot]} />)}</View><View style={styles.onboardingActions}><Pressable onPress={onSkip}><Text style={styles.skip}>Skip</Text></Pressable><Pressable style={styles.nextButton} onPress={onNext}><Text style={styles.nextText}>{page === 2 ? 'Next' : 'Next'}  {'>'}</Text></Pressable></View></View>
    </View>
  );
}

function HomeMockup() {
  return <View style={styles.mockContent}><Text style={styles.mockSection}>Upcoming Events</Text><View style={styles.mockCards}><Image source={{ uri: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=400' }} style={styles.mockImage} /><Image source={{ uri: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=400' }} style={styles.mockImage} /></View><Text style={styles.mockSection}>Nearby You</Text><View style={styles.mockLine} /><View style={styles.mockLineShort} /></View>;
}

function CalendarMockup() {
  return <View style={styles.mockContent}><Text style={styles.mockCalendarTitle}>‹  Calendar  ›</Text><View style={styles.calendarBox}><Text style={styles.calendarMonth}>March 2021</Text><Text style={styles.calendarDays}>Sun  Mon  Tue  Wed  Thu  Fri  Sat</Text><Text style={styles.calendarNumbers}> 1    2    3    4    5    6    7{`\n`} 8    9   10   11   12   13   14{`\n`}15   16   17   18   19   20   21{`\n`}22   23   24   25   26   27   28</Text></View><View style={styles.mockEventBar}><Text style={styles.mockEventBarText}>International Music Day</Text></View><View style={styles.mockEventBarPink}><Text style={styles.mockEventBarText}>Women's Conference</Text></View></View>;
}

function MapMockup() {
  return <View style={styles.mockContent}><View style={styles.mapArea}><Text style={styles.mapRoad}>╱╲  ╱╲{`\n`}  ╲╱╲╱  ╲╱{`\n`}╱  ╲╱╲  ╱</Text><Text style={styles.mapPinOne}>●</Text><Text style={styles.mapPinTwo}>●</Text><Text style={styles.mapPinThree}>●</Text></View><View style={styles.mapEventCard}><Text style={styles.mapEventTitle}>International Gala Music</Text><Text style={styles.mapEventMeta}>Today · 7:00 PM</Text></View></View>;
}
