import { redirect } from 'next/navigation';

export const metadata = {
  title: 'Tarifs (temporarily removed) - OchoKOM',
  robots: {
    index: false,
    follow: false,
  },
};

export default function Pricing() {
  // Page temporarily removed for quality reasons – redirect to home
  redirect('/');
}
