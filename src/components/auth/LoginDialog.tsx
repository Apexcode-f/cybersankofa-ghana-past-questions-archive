import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LoginForm } from './LoginForm';
import { ShieldCheck, UserPlus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
interface LoginDialogProps {
  children: React.ReactNode;
}
export function LoginDialog({ children }: LoginDialogProps) {
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'login' | 'signup'>('login');
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[420px] overflow-hidden">
        <DialogHeader className="space-y-3 items-center text-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center"
            >
              {activeTab === 'login' ? (
                <ShieldCheck className="h-6 w-6 text-primary" />
              ) : (
                <UserPlus className="h-6 w-6 text-primary" />
              )}
            </motion.div>
          </AnimatePresence>
          <div className="space-y-1">
            <DialogTitle className="text-2xl font-bold">
              {activeTab === 'login' ? 'Student Login' : 'Create Academic Account'}
            </DialogTitle>
            <DialogDescription className="text-muted-foreground text-sm">
              {activeTab === 'login'
                ? 'Enter your Franko Passco credentials to access saved papers and track progress.'
                : 'Join the Franko Passco community to unlock PDF downloads and marking schemes.'}
            </DialogDescription>
          </div>
        </DialogHeader>
        <Tabs
          defaultValue="login"
          value={activeTab}
          onValueChange={(v) => setActiveTab(v as 'login' | 'signup')}
          className="w-full"
        >
          <TabsList className="grid w-full grid-cols-2 mb-4">
            <TabsTrigger value="login">Sign In</TabsTrigger>
            <TabsTrigger value="signup">Register</TabsTrigger>
          </TabsList>
          <div className="py-2">
            <TabsContent value="login" className="mt-0 focus-visible:outline-none">
              <LoginForm mode="login" onSuccess={() => setOpen(false)} />
            </TabsContent>
            <TabsContent value="signup" className="mt-0 focus-visible:outline-none">
              <LoginForm mode="signup" onSuccess={() => setOpen(false)} />
            </TabsContent>
          </div>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}