import { HFD_PREQUAL_URL } from '@/lib/packages';

/** Opens the monthly payment pre-qualification page in a new tab. Checking does not pull credit. */
export default function PrequalLink({ className = 'btn' }: { className?: string }) {
  return (
    <a className={className} href={HFD_PREQUAL_URL} target="_blank" rel="noopener noreferrer">
      See if you pre-qualify
    </a>
  );
}
