import Presentation from './Presentation';

interface PresentationARProps {
  onClose?: () => void;
}

// Keep this file as a compatibility wrapper in English-only projects.
export default function PresentationAR({ onClose }: PresentationARProps = {}) {
  return <Presentation onClose={onClose} />;
}
