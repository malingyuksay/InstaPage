import InstagramLogo from '@/components/InstagramLogo';
import PhoneCarousel from '@/components/PhoneCarousel';
import LoginForm from '@/components/LoginForm';
import GetTheApp from '@/components/GetTheApp';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <main className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-[935px]">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="hidden lg:flex justify-center items-center">
              <PhoneCarousel />
            </div>

            <div className="w-full">
              <InstagramLogo />
              <LoginForm />
              <GetTheApp />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
