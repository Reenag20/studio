"use client";

import { useState } from 'react';
import { INITIAL_STUDENTS, Student, SUBJECTS } from '@/app/lib/store';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Search, Save, CheckCircle, RotateCcw, Filter, Check } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

export default function AttendancePage() {
  const { toast } = useToast();
  const [students, setStudents] = useState(INITIAL_STUDENTS);
  const [attendance, setAttendance] = useState<Record<string, 'Present' | 'Absent' | 'Late'>>(
    Object.fromEntries(INITIAL_STUDENTS.map(s => [s.id, 'Present']))
  );
  const [searchTerm, setSearchTerm] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleMarkAll = (status: 'Present' | 'Absent' | 'Late') => {
    const updated = { ...attendance };
    filteredStudents.forEach(s => updated[s.id] = status);
    setAttendance(updated);
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    // Simulating a database write
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Attendance Saved Successfully",
        description: `Marked attendance for ${filteredStudents.length} students in BS-CS Section A.`,
        action: (
          <div className="h-8 w-8 bg-green-500 rounded-full flex items-center justify-center text-white">
            <Check className="h-4 w-4" />
          </div>
        ),
      });
    }, 800);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Mark Attendance</h1>
          <p className="text-muted-foreground mt-1">Select class and session to start marking records.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="bg-white shadow-sm border-none flex gap-2">
            <Filter className="h-4 w-4" /> Filter
          </Button>
          <Button 
            className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm flex gap-2" 
            onClick={handleSubmit} 
            disabled={isSubmitting}
          >
            {isSubmitting ? "Saving..." : <><Save className="h-4 w-4" /> Save Session</>}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-none shadow-sm md:col-span-3 lg:col-span-1 h-fit">
          <CardHeader>
            <CardTitle className="text-lg">Session Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Select Course</Label>
              <Select defaultValue={SUBJECTS[0].id}>
                <SelectTrigger className="bg-muted/30 border-none">
                  <SelectValue placeholder="Course" />
                </SelectTrigger>
                <SelectContent>
                  {SUBJECTS.map(sub => (
                    <SelectItem key={sub.id} value={sub.id}>{sub.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Class / Section</Label>
              <Select defaultValue="BS-CS-A">
                <SelectTrigger className="bg-muted/30 border-none">
                  <SelectValue placeholder="Class Section" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="BS-CS-A">BS-CS Section A</SelectItem>
                  <SelectItem value="BS-CS-B">BS-CS Section B</SelectItem>
                  <SelectItem value="BS-CS-C">BS-CS Section C</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="p-4 rounded-xl bg-primary/5 text-center">
                <p className="text-xs text-muted-foreground">Present</p>
                <p className="text-2xl font-bold text-primary">{Object.values(attendance).filter(v => v === 'Present').length}</p>
              </div>
              <div className="p-4 rounded-xl bg-destructive/5 text-center">
                <p className="text-xs text-muted-foreground">Absent</p>
                <p className="text-2xl font-bold text-destructive">{Object.values(attendance).filter(v => v === 'Absent').length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="md:col-span-3 lg:col-span-2 space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="relative w-full sm:max-w-xs">
              <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search students..." 
                className="pl-8 bg-white border-none shadow-sm h-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex gap-2 shrink-0">
              <Button variant="ghost" size="sm" className="text-xs" onClick={() => handleMarkAll('Present')}>All Present</Button>
              <Button variant="ghost" size="sm" className="text-xs text-destructive hover:text-destructive" onClick={() => handleMarkAll('Absent')}>All Absent</Button>
              <Button variant="ghost" size="sm" className="text-xs" onClick={() => handleMarkAll('Late')}>All Late</Button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {filteredStudents.map((student) => (
              <Card key={student.id} className="border-none shadow-sm hover:shadow-md transition-all">
                <CardContent className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-accent/20 flex items-center justify-center font-semibold text-accent-foreground">
                      {student.name.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-semibold">{student.name}</h4>
                      <p className="text-xs text-muted-foreground">ID: {student.id} | {student.class}</p>
                    </div>
                  </div>

                  <RadioGroup 
                    value={attendance[student.id]} 
                    onValueChange={(val: any) => setAttendance(prev => ({ ...prev, [student.id]: val }))}
                    className="flex items-center gap-1 bg-muted/30 p-1 rounded-lg"
                  >
                    <div className="flex items-center">
                      <RadioGroupItem value="Present" id={`p-${student.id}`} className="sr-only" />
                      <Label 
                        htmlFor={`p-${student.id}`}
                        className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-all ${attendance[student.id] === 'Present' ? 'bg-white shadow-sm text-green-600' : 'text-muted-foreground'}`}
                      >
                        Present
                      </Label>
                    </div>
                    <div className="flex items-center">
                      <RadioGroupItem value="Absent" id={`a-${student.id}`} className="sr-only" />
                      <Label 
                        htmlFor={`a-${student.id}`}
                        className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-all ${attendance[student.id] === 'Absent' ? 'bg-white shadow-sm text-destructive' : 'text-muted-foreground'}`}
                      >
                        Absent
                      </Label>
                    </div>
                    <div className="flex items-center">
                      <RadioGroupItem value="Late" id={`l-${student.id}`} className="sr-only" />
                      <Label 
                        htmlFor={`l-${student.id}`}
                        className={`px-3 py-1.5 rounded-md text-xs font-medium cursor-pointer transition-all ${attendance[student.id] === 'Late' ? 'bg-white shadow-sm text-amber-600' : 'text-muted-foreground'}`}
                      >
                        Late
                      </Label>
                    </div>
                  </RadioGroup>
                </CardContent>
              </Card>
            ))}
            
            {filteredStudents.length === 0 && (
              <div className="py-20 text-center">
                <p className="text-muted-foreground font-medium">No students found matching your search.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
