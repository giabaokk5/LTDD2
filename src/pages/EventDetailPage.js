import EventDetail from '../components/EventDetail';

export default function EventDetailPage({ event, onBack, onOpenOrganizer }) {
  return <EventDetail event={event} onBack={onBack} onOpenOrganizer={onOpenOrganizer} />;
}
