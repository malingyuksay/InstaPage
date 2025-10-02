import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { SiFacebook } from 'react-icons/si';

export default function LoginForm() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Login triggered', { username, password });
  };

  return (
    <div className="w-full max-w-[350px] mx-auto">
      <div className="border border-border bg-background p-8 rounded-md mb-3">
        <form onSubmit={handleLogin} className="space-y-3">
          <Input
            type="text"
            placeholder="Phone number, username, or email"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full bg-muted text-sm h-9"
            data-testid="input-username"
          />
          <Input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-muted text-sm h-9"
            data-testid="input-password"
          />
          <Button
            type="submit"
            className="w-full"
            disabled={!username || !password}
            data-testid="button-login"
          >
            Log in
          </Button>
        </form>

        <div className="relative my-5">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-4 text-muted-foreground font-semibold">
              or
            </span>
          </div>
        </div>

        <Button
          variant="ghost"
          className="w-full text-primary font-semibold"
          onClick={() => console.log('Facebook login triggered')}
          data-testid="button-facebook-login"
        >
          <SiFacebook className="mr-2 h-5 w-5" />
          Log in with Facebook
        </Button>

        <div className="text-center mt-4">
          <a
            href="#"
            className="text-xs text-primary hover:underline"
            data-testid="link-forgot-password"
          >
            Forgot password?
          </a>
        </div>
      </div>

      <div className="border border-border bg-background p-6 rounded-md text-center text-sm">
        <p data-testid="text-signup-prompt">
          Don't have an account?{' '}
          <a
            href="#"
            className="text-primary font-semibold hover:underline"
            data-testid="link-signup"
          >
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}
