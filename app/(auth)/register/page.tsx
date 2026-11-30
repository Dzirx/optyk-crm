import type { Metadata } from 'next';
import { RegisterForm } from './register-form';

export const metadata: Metadata = {
  title: 'Wypróbuj 5 dni za darmo — OptykCRM',
  description: 'Załóż konto w OptykCRM i korzystaj ze wszystkich funkcji przez 5 dni za darmo. Bez karty płatniczej.',
};

export default function RegisterPage() {
  return <RegisterForm />;
}
