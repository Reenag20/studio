
"use client";

import { useState } from 'react';
import { INITIAL_STUDENTS, Student } from '@/app/lib/store';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Plus, Search, MoreHorizontal, Edit, Trash2, Mail, ExternalLink } from 'lucide-react';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from '@/components/ui/dropdown-menu';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>(INITIAL_STUDENTS);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.department.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Student Directory</h1>
          <p className="text-muted-foreground mt-1">Manage enrollments and maintain profile information.</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm flex gap-2">
              <Plus className="h-4 w-4" /> Add New Student
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Student</DialogTitle>
              <DialogDescription>Enter student details to register them in the system.</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">Name</Label>
                <Input id="name" className="col-span-3" placeholder="Full Name" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="id" className="text-right">ID</Label>
                <Input id="id" className="col-span-3" placeholder="S1000" />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="dept" className="text-right">Dept</Label>
                <Input id="dept" className="col-span-3" placeholder="Computer Science" />
              </div>
            </div>
            <DialogFooter>
              <Button type="submit">Register Student</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center justify-between gap-4">
        <div className="relative w-full max-w-sm">
          <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search by name, ID or department..." 
            className="pl-8 bg-white border-none shadow-sm h-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="bg-white border-none shadow-sm text-xs h-9">Import CSV</Button>
          <Button variant="outline" className="bg-white border-none shadow-sm text-xs h-9">Export List</Button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border-none overflow-hidden">
        <Table>
          <TableHeader className="bg-muted/30">
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-[100px]">ID</TableHead>
              <TableHead>Student Name</TableHead>
              <TableHead>Department</TableHead>
              <TableHead>Attendance</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredStudents.map((student) => (
              <TableRow key={student.id} className="group transition-colors hover:bg-primary/5">
                <TableCell className="font-medium text-xs text-muted-foreground uppercase">{student.id}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-accent/20 flex items-center justify-center text-xs font-bold text-accent-foreground">
                      {student.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-semibold text-sm">{student.name}</div>
                      <div className="text-xs text-muted-foreground">{student.email}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="text-xs font-medium">{student.department}</div>
                  <div className="text-[10px] text-muted-foreground uppercase">{student.class} - {student.section}</div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <div className="w-16 bg-muted h-1.5 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${student.overallAttendance < 75 ? 'bg-destructive' : 'bg-primary'}`} 
                        style={{ width: `${student.overallAttendance}%` }} 
                      />
                    </div>
                    <span className={`text-xs font-bold ${student.overallAttendance < 75 ? 'text-destructive' : 'text-foreground'}`}>
                      {student.overallAttendance}%
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={student.status === 'Active' ? 'default' : 'secondary'} className={`text-[10px] font-bold uppercase tracking-wider h-5 ${student.status === 'Active' ? 'bg-green-100 text-green-700 hover:bg-green-100' : ''}`}>
                    {student.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-40">
                      <DropdownMenuItem className="text-xs gap-2">
                        <ExternalLink className="h-3.5 w-3.5" /> View Profile
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-xs gap-2">
                        <Mail className="h-3.5 w-3.5" /> Send Alert
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-xs gap-2">
                        <Edit className="h-3.5 w-3.5" /> Edit Details
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-xs gap-2 text-destructive">
                        <Trash2 className="h-3.5 w-3.5" /> Delete Student
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {filteredStudents.length === 0 && (
          <div className="py-20 text-center flex flex-col items-center">
            <Search className="h-12 w-12 text-muted-foreground mb-4 opacity-20" />
            <p className="text-muted-foreground font-medium">No students found matching the current filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
