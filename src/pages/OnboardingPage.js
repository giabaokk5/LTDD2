import Onboarding from '../components/Onboarding';

export default function OnboardingPage({ page, onNext, onSkip }) {
  return <Onboarding page={page} onNext={onNext} onSkip={onSkip} />;
}
