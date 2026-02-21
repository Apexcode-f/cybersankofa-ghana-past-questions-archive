import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { LoginForm } from './LoginForm';
import { GraduationCap, ShieldCheck } from 'lucide-react';
interface LoginDialogProps {
  children: React.ReactNode;
}
export function LoginDialog({ children }: LoginDialogProps) {
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[400px]">
        <DialogHeader className="space-y-3 items-center text-center">
          <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
            <ShieldCheck className="h-6 w-6 text-primary" />
          </div>
          <DialogTitle className="text-2xl font-bold">Student Login</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Enter your credentials to access saved papers, download PDF archives, and track your study progress.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <LoginForm onSuccess={() => setOpen(false)} />
        </div>
      </DialogContent>
    </Dialog>
  );
}