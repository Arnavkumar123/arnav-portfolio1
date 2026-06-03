import { SiteHeader } from '@/components/site-header';
import { LoginPage } from '@/components/login-page';

export default function LoginRoute() {
  return (
    <>
      <SiteHeader compact />
      <LoginPage />
    </>
  );
}
