"use client";

import { Bell, Search, User } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';

export function DashboardHeader() {
  return (
    <header className="h-16 border-b bg-white flex items-center justify-between px-6 fixed top-0 right-0 left-0 z-20">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded bg-primary flex items-center justify-center font-bold text-white">A</div>
          <span className="font-headline font-bold text-xl tracking-tight text-foreground">AttendHub Minder</span>
        </div>
        <div className="hidden md:flex relative w-64">
          <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search student or class..." 
            className="pl-8 bg-muted/50 border-none focus-visible:ring-1 focus-visible:ring-primary h-9"
          />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="text-muted-foreground relative">
          <Bell className="h-5 w-5" />
          <span className="absolute top-2 right-2 h-2 w-2 bg-destructive rounded-full border-2 border-white"></span>
        </Button>
        <div className="flex items-center gap-3 pl-2 border-l">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium leading-none">Prof. John Doe</p>
            <p className="text-xs text-muted-foreground mt-1">Faculty Member</p>
          </div>
          <Avatar className="h-8 w-8 border">
            <AvatarImage src="https://picsum.photos/seed/faculty/32/32" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}