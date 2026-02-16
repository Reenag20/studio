'use server';
/**
 * @fileOverview Provides a Genkit flow for generating a natural language summary
 * of today's attendance status for a faculty member's class.
 *
 * - facultyAttendanceSummary - A function that handles the generation of the attendance summary.
 * - FacultyAttendanceSummaryInput - The input type for the facultyAttendanceSummary function.
 * - FacultyAttendanceSummaryOutput - The return type for the facultyAttendanceSummary function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Input Schema
const FacultyAttendanceSummaryInputSchema = z.object({
  className: z.string().describe('The name of the class.'),
  totalStudents: z.number().describe('The total number of students enrolled in the class.'),
  todayAttendanceRecords: z.array(
    z.object({
      studentName: z.string().describe("The name of the student."),
      status: z.enum(['Present', 'Absent', 'Late']).describe("Today's attendance status for the student."),
    })
  ).describe("A list of today's attendance records for each student."),
  lowAttendanceStudents: z.array(
    z.object({
      studentName: z.string().describe("The name of the student."),
      attendancePercentage: z.number().min(0).max(100).describe("The overall attendance percentage for the student."),
    })
  ).optional().describe("An optional list of students with unusually low overall attendance percentages (e.g., below 75%)."),
});
export type FacultyAttendanceSummaryInput = z.infer<typeof FacultyAttendanceSummaryInputSchema>;

// Output Schema
const FacultyAttendanceSummaryOutputSchema = z.string().describe('A natural language summary of today\'s attendance status for the class.');
export type FacultyAttendanceSummaryOutput = z.infer<typeof FacultyAttendanceSummaryOutputSchema>;

// Prompt definition
const attendanceSummaryPrompt = ai.definePrompt({
  name: 'facultyAttendanceSummaryPrompt',
  input: { schema: FacultyAttendanceSummaryInputSchema },
  output: { schema: FacultyAttendanceSummaryOutputSchema },
  prompt: `You are an AI assistant for a faculty member, providing a daily attendance summary for their class.
Analyze the following attendance data for the class "{{{className}}}" and generate a concise natural language summary.

Today's Attendance Status:
{{#each todayAttendanceRecords}}
- {{{studentName}}}: {{{status}}}
{{/each}}

Total Students in Class: {{{totalStudents}}}

{{#if lowAttendanceStudents.length}}
Students with low overall attendance percentages (below threshold):
{{#each lowAttendanceStudents}}
- {{{studentName}}} ({{{attendancePercentage}}}%)
{{/each}}
{{else}}
No students currently have unusually low overall attendance.
{{/if}}

Please provide a summary that includes:
1. The total number of students marked as present, absent, and late today.
2. Any noticeable attendance patterns or highlights from today's records (e.g., high absenteeism, perfect attendance, significant lates).
3. A mention of any students listed who have unusually low overall attendance percentages.

Keep the summary professional, clear, and no longer than three short paragraphs.
`,
});

// Flow definition
const facultyAttendanceSummaryFlow = ai.defineFlow(
  {
    name: 'facultyAttendanceSummaryFlow',
    inputSchema: FacultyAttendanceSummaryInputSchema,
    outputSchema: FacultyAttendanceSummaryOutputSchema,
  },
  async (input) => {
    const { output } = await attendanceSummaryPrompt(input);
    return output!;
  }
);

// Wrapper function for the flow
export async function facultyAttendanceSummary(input: FacultyAttendanceSummaryInput): Promise<FacultyAttendanceSummaryOutput> {
  return facultyAttendanceSummaryFlow(input);
}
