
"use client";

import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { FileText, Download, TrendingUp, Users, Calendar, BarChart3, PieChart as PieChartIcon, CheckCircle2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { useToast } from '@/hooks/use-toast';

export default function ReportsPage() {
  const { toast } = useToast();

  const chartData = [
    { name: 'Mon', attendance: 92 },
    { name: 'Tue', attendance: 88 },
    { name: 'Wed', attendance: 75 },
    { name: 'Thu', attendance: 84 },
    { name: 'Fri', attendance: 90 },
  ];

  const pieData = [
    { name: 'Present', value: 85, color: 'hsl(var(--primary))' },
    { name: 'Absent', value: 10, color: 'hsl(var(--destructive))' },
    { name: 'Late', value: 5, color: 'hsl(var(--secondary))' },
  ];

  const handleExport = (type: string) => {
    toast({
      title: "Export Successful",
      description: `Your ${type} report has been generated and is ready for download.`,
      action: (
        <div className="h-8 w-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground">
          <CheckCircle2 className="h-4 w-4" />
        </div>
      ),
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Analytics & Reports</h1>
          <p className="text-muted-foreground mt-1">Deep dive into attendance patterns and generate official reports.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="bg-white border-none shadow-sm flex gap-2" onClick={() => handleExport('PDF')}>
            <Download className="h-4 w-4" /> PDF
          </Button>
          <Button variant="outline" className="bg-white border-none shadow-sm flex gap-2" onClick={() => handleExport('CSV')}>
            <FileText className="h-4 w-4" /> CSV
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-green-500" />
              Monthly Growth
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+5.2%</div>
            <p className="text-xs text-muted-foreground mt-1">compared to last semester</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Users className="h-4 w-4 text-primary" />
              Peak Attendance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Mondays</div>
            <p className="text-xs text-muted-foreground mt-1">Highest presence at 9:00 AM</p>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Calendar className="h-4 w-4 text-secondary" />
              Total Sessions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">142</div>
            <p className="text-xs text-muted-foreground mt-1">Conducted this month</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="bg-white/50 border shadow-sm h-12">
          <TabsTrigger value="overview" className="px-6 data-[state=active]:bg-white data-[state=active]:shadow-sm">
            <BarChart3 className="h-4 w-4 mr-2" /> Weekly Overview
          </TabsTrigger>
          <TabsTrigger value="distribution" className="px-6 data-[state=active]:bg-white data-[state=active]:shadow-sm">
            <PieChartIcon className="h-4 w-4 mr-2" /> Distribution
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <Card className="border-none shadow-sm bg-white p-6">
            <CardHeader className="px-0 pt-0">
              <CardTitle>Attendance Trend</CardTitle>
              <CardDescription>Daily percentage across all enrolled students.</CardDescription>
            </CardHeader>
            <div className="h-[350px] w-full pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} unit="%" />
                  <Tooltip 
                    cursor={{ fill: 'hsl(var(--primary))', opacity: 0.1 }} 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  />
                  <Bar dataKey="attendance" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="distribution">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-none shadow-sm bg-white">
              <CardHeader>
                <CardTitle>Status Share</CardTitle>
                <CardDescription>Overall breakdown of attendance status.</CardDescription>
              </CardHeader>
              <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {pieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
            <Card className="border-none shadow-sm bg-white h-fit">
              <CardHeader>
                <CardTitle>Alert Summary</CardTitle>
                <CardDescription>Critical areas requiring attention.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-destructive/5 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-destructive" />
                    <span className="text-sm font-medium">Critical Attendance</span>
                  </div>
                  <span className="text-sm font-bold text-destructive">12 Students</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-amber-500/5 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-amber-500" />
                    <span className="text-sm font-medium">Frequent Lates</span>
                  </div>
                  <span className="text-sm font-bold text-amber-600">8 Students</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-primary/5 rounded-xl">
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-primary" />
                    <span className="text-sm font-medium">Perfect Records</span>
                  </div>
                  <span className="text-sm font-bold text-primary">24 Students</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
