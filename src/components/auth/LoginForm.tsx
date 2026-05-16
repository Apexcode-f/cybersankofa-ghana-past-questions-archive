import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuthStore } from '@/store/use-auth-store';
import { Loader2, Info } from 'lucide-react';
import { toast } from 'sonner';
const loginSchema = z.object({
  email: z.string().email('Please enter a valid academic email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});
const signupSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid academic email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string().min(6, 'Please confirm your password'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});
type LoginFormValues = z.infer<typeof loginSchema>;
type SignupFormValues = z.infer<typeof signupSchema>;
interface LoginFormProps {
  onSuccess?: () => void;
  mode?: 'login' | 'signup';
}
export function LoginForm({ onSuccess, mode = 'login' }: LoginFormProps) {
  const login = useAuthStore((s) => s.login);
  const [isLoading, setIsLoading] = useState(false);
  const isSignup = mode === 'signup';
  const schema = isSignup ? signupSchema : loginSchema;
  const form = useForm<any>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });
  const onSubmit = async (values: any) => {
    setIsLoading(true);
    // Mock network delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    if (isSignup) {
      login(values.email, values.name);
      toast.success('Account Created', {
        description: `Welcome to CyberSankofa, ${values.name}!`,
      });
    } else {
      login(values.email);
      toast.success('Login Successful', {
        description: `Welcome back, ${values.email.split('@')[0]}!`,
      });
    }
    setIsLoading(false);
    onSuccess?.();
  };
  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      {isSignup && (
        <div className="space-y-2">
          <Label htmlFor="name">Full Name</Label>
          <Input
            id="name"
            placeholder="John Doe"
            autoComplete="name"
            {...form.register('name')}
            className={form.formState.errors.name ? 'border-destructive' : ''}
          />
          {form.formState.errors.name && (
            <p className="text-xs text-destructive">{form.formState.errors.name.message as string}</p>
          )}
        </div>
      )}
      <div className="space-y-2">
        <Label htmlFor="email">Student Email</Label>
        <Input
          id="email"
          type="email"
          placeholder="name@student.edu.gh"
          autoComplete="email"
          {...form.register('email')}
          className={form.formState.errors.email ? 'border-destructive' : ''}
        />
        {form.formState.errors.email && (
          <p className="text-xs text-destructive">{form.formState.errors.email.message as string}</p>
        )}
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          type="password"
          placeholder="••••••••"
          autoComplete={isSignup ? "new-password" : "current-password"}
          {...form.register('password')}
          className={form.formState.errors.password ? 'border-destructive' : ''}
        />
        {form.formState.errors.password && (
          <p className="text-xs text-destructive">{form.formState.errors.password.message as string}</p>
        )}
      </div>
      {isSignup && (
        <div className="space-y-2">
          <Label htmlFor="confirmPassword">Confirm Password</Label>
          <Input
            id="confirmPassword"
            type="password"
            placeholder="••••••••"
            autoComplete="new-password"
            {...form.register('confirmPassword')}
            className={form.formState.errors.confirmPassword ? 'border-destructive' : ''}
          />
          {form.formState.errors.confirmPassword && (
            <p className="text-xs text-destructive">{form.formState.errors.confirmPassword.message as string}</p>
          )}
        </div>
      )}
      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? (
          <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Authenticating...</>
        ) : (
          isSignup ? 'Create Academic Account' : 'Sign In to Dashboard'
        )}
      </Button>
      {!isSignup && (
        <div className="p-3 bg-muted/50 rounded-lg flex items-start gap-2 border border-border">
          <div className="h-4 w-4 mt-0.5 shrink-0 flex items-center justify-center">
             <Info className="h-3 w-3 text-primary" />
          </div>
          <div className="text-[10px] text-muted-foreground leading-tight">
            <p className="font-bold text-foreground mb-1 uppercase tracking-wider">Demo Credentials</p>
            <p>Admin: <span className="font-mono bg-background px-1 border select-all">admin@example.com</span> / password</p>
            <p>Student: <span className="font-mono bg-background px-1 border select-all">test@student.edu</span> / password</p>
          </div>
        </div>
      )}
    </form>
  );
}