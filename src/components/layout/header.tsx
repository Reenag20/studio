"use client";

import { Bell, Search, User, LogOut, Settings, UserCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import Link from 'next/link';

export function DashboardHeader() {
  const notifications = [
    { id: 1, title: "Low Attendance Alert", description: "Charlie Davis has dropped below 75%.", time: "2h ago" },
    { id: 2, title: "Report Ready", description: "Monthly attendance report is ready for download.", time: "5h ago" },
    { id: 3, title: "Class Update", description: "BS-CS Section B schedule has been updated.", time: "1d ago" },
  ];

  return (
    <header className="h-16 border-b bg-white flex items-center justify-between px-6 fixed top-0 right-0 left-0 z-20">
      <div className="flex items-center gap-8">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded bg-primary flex items-center justify-center font-bold text-white">A</div>
          <span className="font-headline font-bold text-xl tracking-tight text-foreground">AttendHub Minder</span>
        </Link>
        <div className="hidden md:flex relative w-64">
          <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search student or class..." 
            className="pl-8 bg-muted/50 border-none focus-visible:ring-1 focus-visible:ring-primary h-9"
          />
        </div>
      </div>
      <div className="flex items-center gap-4">
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" className="text-muted-foreground relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2.5 right-2.5 h-2 w-2 bg-destructive rounded-full border-2 border-white"></span>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80 p-0" align="end">
            <div className="p-4 border-b">
              <h4 className="font-semibold text-sm">Notifications</h4>
            </div>
            <div className="max-h-80 overflow-y-auto">
              {notifications.map((n) => (
                <div key={n.id} className="p-4 border-b last:border-0 hover:bg-muted/50 transition-colors cursor-pointer">
                  <p className="text-sm font-medium">{n.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{n.description}</p>
                  <p className="text-[10px] text-muted-foreground mt-1 uppercase font-bold tracking-wider">{n.time}</p>
                </div>
              ))}
            </div>
            <div className="p-2 border-t">
              <Button variant="ghost" className="w-full text-xs text-primary h-8" asChild>
                <Link href="/dashboard/notifications">View All Notifications</Link>
              </Button>
            </div>
          </PopoverContent>
        </Popover>

        <div className="flex items-center gap-3 pl-2 border-l">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-3 px-2 h-10 hover:bg-muted/50 transition-colors">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-medium leading-none">Prof. John Doe</p>
                  <p className="text-xs text-muted-foreground mt-1">Faculty Member</p>
                </div>
                <Avatar className="h-8 w-8 border">
                  <AvatarImage src="https://picsum.photos/seed/faculty/32/32" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="cursor-pointer gap-2">
                <UserCircle className="h-4 w-4" /> Profile
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer gap-2">
                <Settings className="h-4 w-4" /> Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="cursor-pointer gap-2 text-destructive focus:text-destructive" asChild>
                <Link href="/login">
                  <LogOut className="h-4 w-4" /> Log out
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
