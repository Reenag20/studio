"use client";

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Bell, CheckCheck, Trash2, Clock, AlertTriangle, FileText, Calendar } from 'lucide-react';
import { useState } from 'react';

interface Notification {
  id: number;
  title: string;
  description: string;
  time: string;
  type: 'alert' | 'info' | 'success';
  read: boolean;
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([
    { id: 1, title: "Low Attendance Alert", description: "Charlie Davis (S1003) has dropped below 75% attendance threshold in BS-CS Sec A.", time: "2 hours ago", type: 'alert', read: false },
    { id: 2, title: "Monthly Report Ready", description: "The attendance report for March 2024 has been generated and is ready for download.", time: "5 hours ago", type: 'info', read: false },
    { id: 3, title: "Class Schedule Updated", description: "The Wednesday session for BS-CS Section B has been moved to Room 402.", time: "1 day ago", type: 'info', read: true },
    { id: 4, title: "System Maintenance", description: "AttendHub Minder will be offline for scheduled maintenance on Sunday at 2:00 AM.", time: "2 days ago", type: 'alert', read: true },
    { id: 5, title: "New Enrollment", description: "Bob Roberts has been successfully registered to the database.", time: "3 days ago", type: 'success', read: true },
  ]);

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const deleteNotification = (id: number) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const getIcon = (type: Notification['type']) => {
    switch (type) {
      case 'alert': return <AlertTriangle className="h-5 w-5 text-destructive" />;
      case 'info': return <FileText className="h-5 w-5 text-primary" />;
      case 'success': return <CheckCheck className="h-5 w-5 text-green-500" />;
      default: return <Bell className="h-5 w-5" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Notifications</h1>
          <p className="text-muted-foreground mt-1">Manage your alerts and system updates.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="bg-white border-none shadow-sm" onClick={markAllRead}>
            Mark all as read
          </Button>
          <Button variant="ghost" className="text-destructive hover:text-destructive hover:bg-destructive/10" onClick={clearNotifications}>
            Clear all
          </Button>
        </div>
      </div>

      <div className="grid gap-4">
        {notifications.length > 0 ? (
          notifications.map((n) => (
            <Card key={n.id} className={`border-none shadow-sm transition-all hover:shadow-md ${!n.read ? 'bg-primary/5' : 'bg-white'}`}>
              <CardContent className="p-4 flex gap-4">
                <div className={`mt-1 p-2 rounded-xl h-fit ${!n.read ? 'bg-white' : 'bg-muted/50'}`}>
                  {getIcon(n.type)}
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <h4 className={`font-semibold ${!n.read ? 'text-foreground' : 'text-muted-foreground'}`}>{n.title}</h4>
                      {!n.read && <Badge className="h-2 w-2 rounded-full p-0 bg-primary" />}
                    </div>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {n.time}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {n.description}
                  </p>
                  <div className="pt-2 flex justify-end">
                    <Button variant="ghost" size="sm" className="h-8 text-xs text-muted-foreground hover:text-destructive" onClick={() => deleteNotification(n.id)}>
                      <Trash2 className="h-3.5 w-3.5 mr-2" />
                      Delete
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <div className="py-20 text-center bg-white rounded-xl shadow-sm">
            <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-20" />
            <h3 className="text-lg font-medium">All caught up!</h3>
            <p className="text-sm text-muted-foreground">You don't have any notifications at the moment.</p>
          </div>
        )}
      </div>
    </div>
  );
}
