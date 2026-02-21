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
type LoginFormValues = z.infer<typeof loginSchema>;
interface LoginFormProps {
  onSuccess?: () => void;
}
export function LoginForm({ onSuccess }: LoginFormProps) {
  const login = useAuthStore((s) => s.login);
  const [isLoading, setIsLoading] = useState(false);
  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });
  const onSubmit = async (values: LoginFormValues) => {
    setIsLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 1500));
    login(values.email);
    setIsLoading(false);
    toast.success('Login Successful', {
      description: `Welcome back, ${values.email.split('@')[0]}!`,
    });
    onSuccess?.();
  };
  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="email">Student Email</Label>
        <Input
          id="email"
          type="email"
          placeholder="name@student.edu.gh"
          {...form.register('email')}
          className={form.formState.errors.email ? 'border-destructive' : ''}
        />
        {form.formState.errors.email && (
          <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>
        )}
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          type="password"
          placeholder="••••••••"
          {...form.register('password')}
          className={form.formState.errors.password ? 'border-destructive' : ''}
        />
        {form.formState.errors.password && (
          <p className="text-xs text-destructive">{form.formState.errors.password.message}</p>
        )}
      </div>
      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? (
          <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Authenticating...</>
        ) : (
          'Sign In to Dashboard'
        )}
      </Button>
      <div className="p-3 bg-muted/50 rounded-lg flex items-start gap-2 border border-border">
        <Info className="h-4 w-4 text-primary mt-0.5 shrink-0" />
        <div className="text-[10px] text-muted-foreground leading-tight">
          <p className="font-bold text-foreground mb-1">Demo Credentials</p>
          <p>Admin: <span className="font-mono bg-background px-1 border select-all">admin@example.com</span> / password</p>
          <p>Student: <span className="font-mono bg-background px-1 border select-all">test@student.edu</span> / password</p>
        </div>
      </div>
    </form>
  );
}