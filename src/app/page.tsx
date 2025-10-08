import { redirect } from 'next/navigation';

export default function RootPage() {
  // In a real application, you would check for an active user session.
  // If a session exists, you'd redirect to '/dashboard'.
  // For this mock-up, we'll direct all users to the login page first.
  redirect('/login');
}
