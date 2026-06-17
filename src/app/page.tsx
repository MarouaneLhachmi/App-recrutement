import { redirect } from 'next/navigation';

// Root redirects to the candidate form by default
export default function HomePage() {
  redirect('/candidate');
}
