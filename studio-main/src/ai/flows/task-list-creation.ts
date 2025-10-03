'use server';

/**
 * @fileOverview Creates a detailed task list from a vague prompt using AI.
 *
 * - createTasklist - A function that generates a task list from a prompt.
 * - TaskListInput - The input type for the createTasklist function.
 * - TaskListOutput - The return type for the createTasklist function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TaskListInputSchema = z.object({
  prompt: z.string().describe('A vague prompt for generating a task list.'),
});

export type TaskListInput = z.infer<typeof TaskListInputSchema>;

const TaskListOutputSchema = z.object({
  taskList: z.string().describe('A detailed task list generated from the prompt.'),
});

export type TaskListOutput = z.infer<typeof TaskListOutputSchema>;

export async function createTasklist(input: TaskListInput): Promise<TaskListOutput> {
  return taskListFlow(input);
}

const taskListPrompt = ai.definePrompt({
  name: 'taskListPrompt',
  input: {schema: TaskListInputSchema},
  output: {schema: TaskListOutputSchema},
  prompt: `You are a task management expert. Generate a detailed task list based on the following prompt:\n\nPrompt: {{{prompt}}}\n\nTask List:`,
});

const taskListFlow = ai.defineFlow(
  {
    name: 'taskListFlow',
    inputSchema: TaskListInputSchema,
    outputSchema: TaskListOutputSchema,
  },
  async input => {
    const {output} = await taskListPrompt(input);
    return output!;
  }
);
