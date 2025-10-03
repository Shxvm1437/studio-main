
"use server";

import { createTasklist, type TaskListInput } from "@/ai/flows/task-list-creation";

export async function generateTaskListAction(
  input: TaskListInput
): Promise<{ taskList: string } | { error: string }> {
  try {
    if (!input.prompt || input.prompt.trim().length < 5) {
      return { error: "Please provide a more detailed prompt." };
    }
    const result = await createTasklist(input);
    return result;
  } catch (e) {
    console.error(e);
    return { error: "Failed to generate task list. Please try again." };
  }
}
