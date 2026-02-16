
"use client";

import { useEffect, useState } from 'react';
import { facultyAttendanceSummary, FacultyAttendanceSummaryInput } from '@/ai/flows/faculty-attendance-summary';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Sparkles, Loader2 } from 'lucide-react';
import { INITIAL_STUDENTS } from '@/app/lib/store';

export function AISummary() {
  const [summary, setSummary] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchSummary() {
      try {
        const input: FacultyAttendanceSummaryInput = {
          className: "BS-CS Section A",
          totalStudents: 32,
          todayAttendanceRecords: INITIAL_STUDENTS.slice(0, 5).map(s => ({
            studentName: s.name,
            status: Math.random() > 0.8 ? 'Absent' : Math.random() > 0.9 ? 'Late' : 'Present'
          })),
          lowAttendanceStudents: INITIAL_STUDENTS.filter(s => s.overallAttendance < 75).map(s => ({
            studentName: s.name,
            attendancePercentage: s.overallAttendance
          }))
        };

        const result = await facultyAttendanceSummary(input);
        setSummary(result);
      } catch (error) {
        console.error("AI Error:", error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchSummary();
  }, []);

  return (
    <Card className="border-none shadow-sm bg-gradient-to-br from-primary/5 via-secondary/5 to-white h-full">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-bold flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          Attendance AI Insight
        </CardTitle>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-12 space-y-4">
            <Loader2 className="h-8 w-8 text-primary animate-spin" />
            <p className="text-sm text-muted-foreground font-medium">Analyzing patterns...</p>
          </div>
        ) : (
          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground whitespace-pre-wrap">
            {summary}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
