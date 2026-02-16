
"use client";

import { Users, UserMinus, UserCheck, AlertTriangle, CalendarDays, ArrowRight } from 'lucide-react';
import { StatCard } from '@/components/dashboard/stat-card';
import { AISummary } from '@/components/dashboard/ai-summary';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function DashboardPage() {
  const recentActivities = [
    { id: 1, text: "Attendance marked for BS-CS Sec A", time: "10 minutes ago", icon: UserCheck, color: "text-green-500" },
    { id: 2, text: "New student Bob Roberts added", time: "2 hours ago", icon: Users, color: "text-blue-500" },
    { id: 3, text: "Low attendance alert for Charlie Davis", time: "4 hours ago", icon: AlertTriangle, color: "text-amber-500" },
    { id: 4, text: "Exported Monthly Report (March)", time: "Yesterday", icon: CalendarDays, color: "text-purple-500" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard Overview</h1>
          <p className="text-muted-foreground mt-1">Quick summary of today's status across all departments.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="bg-white shadow-sm border-none">Download Stats</Button>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm" asChild>
            <Link href="/dashboard/attendance">Mark Attendance</Link>
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          label="Total Students" 
          value="1,248" 
          icon={Users} 
          trend={{ value: 4, isUp: true }} 
        />
        <StatCard 
          label="Average Attendance" 
          value="88.2%" 
          icon={UserCheck} 
          trend={{ value: 2.1, isUp: false }} 
        />
        <StatCard 
          label="Absentees Today" 
          value="42" 
          icon={UserMinus} 
        />
        <StatCard 
          label="Below Threshold" 
          value="18" 
          description="Students under 75%"
          icon={AlertTriangle} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <AISummary />
        </div>
        <div>
          <Card className="border-none shadow-sm h-full flex flex-col">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-lg font-bold">Recent Activity</CardTitle>
              <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80 h-auto p-0">View all</Button>
            </CardHeader>
            <CardContent className="flex-1 space-y-6 pt-2">
              {recentActivities.map((act) => (
                <div key={act.id} className="flex gap-4 items-start group">
                  <div className={`mt-1 p-2 rounded-lg bg-muted/50 transition-colors group-hover:bg-primary/10`}>
                    <act.icon className={`h-4 w-4 ${act.color}`} />
                  </div>
                  <div>
                    <p className="text-sm font-medium leading-tight">{act.text}</p>
                    <p className="text-xs text-muted-foreground mt-1">{act.time}</p>
                  </div>
                </div>
              ))}
            </CardContent>
            <div className="p-4 border-t mt-auto">
              <Button variant="ghost" className="w-full text-xs text-muted-foreground justify-between hover:bg-muted/50" asChild>
                <Link href="/dashboard/reports">
                  Detailed Audit Log
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
