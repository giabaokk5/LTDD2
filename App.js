import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { SafeAreaView } from 'react-native';
import EventDetailPage from './src/pages/EventDetailPage';
import HomePage from './src/pages/HomePage';
import LoginPage from './src/pages/LoginPage';
import MapPage from './src/pages/MapPage';
import OrganizerProfilePage from './src/pages/OrganizerProfilePage';
import ProfilePage from './src/pages/ProfilePage';
import ResetPasswordPage from './src/pages/ResetPasswordPage';
import SignUpPage from './src/pages/SignUpPage';
import SplashPage from './src/pages/SplashPage';
import VerificationPage from './src/pages/VerificationPage';
import OnboardingPage from './src/pages/OnboardingPage';
import { EVENTS } from './src/constants';
import { styles } from './src/styles';

export default function App() {
  const [screen, setScreen] = useState('splash');
  const [onboardingPage, setOnboardingPage] = useState(0);
  const [selectedEvent, setSelectedEvent] = useState(EVENTS[0]);
  const [organizerBackScreen, setOrganizerBackScreen] = useState('detail');
  const openEvent = (event) => {
    setSelectedEvent(event);
    setScreen('detail');
  };
  const openOrganizer = (fromScreen) => {
    setOrganizerBackScreen(fromScreen);
    setScreen('organizer');
  };

  if (screen === 'splash') {
    return <SafeAreaView style={styles.safeArea}><StatusBar style="dark" /><SplashPage onFinish={() => setScreen('onboarding')} /></SafeAreaView>;
  }

  if (screen === 'onboarding') {
    return <SafeAreaView style={styles.safeArea}><StatusBar style="dark" /><OnboardingPage page={onboardingPage} onNext={() => onboardingPage === 2 ? setScreen('login') : setOnboardingPage((page) => page + 1)} onSkip={() => setScreen('login')} /></SafeAreaView>;
  }

  if (screen === 'detail') {
    return <SafeAreaView style={styles.safeArea}><StatusBar style="dark" /><EventDetailPage event={selectedEvent} onBack={() => setScreen('home')} onOpenOrganizer={() => openOrganizer('detail')} /></SafeAreaView>;
  }

  if (screen === 'profile') {
    return <SafeAreaView style={styles.safeArea}><StatusBar style="dark" /><ProfilePage onBack={() => setScreen('home')} onNavigate={setScreen} onOpenOrganizer={() => openOrganizer('profile')} /></SafeAreaView>;
  }

  if (screen === 'organizer') {
    return <SafeAreaView style={styles.safeArea}><StatusBar style="dark" /><OrganizerProfilePage onBack={() => setScreen(organizerBackScreen)} onOpenEvent={openEvent} /></SafeAreaView>;
  }

  if (screen === 'login') {
    return <SafeAreaView style={styles.safeArea}><StatusBar style="dark" /><LoginPage onSignUp={() => setScreen('signup')} onSignIn={() => setScreen('home')} onForgotPassword={() => setScreen('reset')} /></SafeAreaView>;
  }

  if (screen === 'signup') {
    return <SafeAreaView style={styles.safeArea}><StatusBar style="dark" /><SignUpPage onSignIn={() => setScreen('login')} onSignUp={() => setScreen('verification')} /></SafeAreaView>;
  }

  if (screen === 'verification') {
    return <SafeAreaView style={styles.safeArea}><StatusBar style="dark" /><VerificationPage onContinue={() => setScreen('home')} onBack={() => setScreen('signup')} /></SafeAreaView>;
  }

  if (screen === 'reset') {
    return <SafeAreaView style={styles.safeArea}><StatusBar style="dark" /><ResetPasswordPage onSend={() => setScreen('login')} onBack={() => setScreen('login')} /></SafeAreaView>;
  }

  if (screen === 'map') {
    return <SafeAreaView style={styles.safeArea}><StatusBar style="dark" /><MapPage onNavigate={setScreen} onOpenEvent={openEvent} /></SafeAreaView>;
  }

  return <SafeAreaView style={styles.safeArea}><StatusBar style="dark" /><HomePage onOpenEvent={openEvent} onNavigate={setScreen} /></SafeAreaView>;
}
