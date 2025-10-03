"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { generateTaskListAction } from "@/app/actions";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

interface TaskCreatorProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function TaskCreator({ open, onOpenChange }: TaskCreatorProps) {
  const [prompt, setPrompt] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [taskList, setTaskList] = useState("");
  const { toast } = useToast();

  const handleGenerate = async () => {
    setIsLoading(true);
    setTaskList("");
    const result = await generateTaskListAction({ prompt });
    setIsLoading(false);

    if (result.error) {
      toast({
        title: "Error",
        description: result.error,
        variant: "destructive",
      });
    } else {
      setTaskList(result.taskList);
    }
  };

  const handleClose = (isOpen: boolean) => {
    if (!isOpen) {
      // Reset state on close
      setPrompt("");
      setTaskList("");
      setIsLoading(false);
    }
    onOpenChange(isOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[625px]">
        <DialogHeader>
          <DialogTitle>Create a Task List</DialogTitle>
          <DialogDescription>
            Describe the goal of your project or task, and AI will generate a
            detailed to-do list for you.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <Textarea
            id="prompt"
            placeholder="e.g., 'Plan a small vegetable garden for my backyard'"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="min-h-[100px]"
          />
        </div>
        <Button onClick={handleGenerate} disabled={isLoading || !prompt}>
          {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Generate List
        </Button>

        {taskList && (
          <div className="mt-4 max-h-[300px] overflow-y-auto rounded-md border bg-secondary/50 p-4">
            <h3 className="font-semibold mb-2">Generated Task List:</h3>
            <pre className="whitespace-pre-wrap text-sm text-secondary-foreground font-body">
              {taskList}
            </pre>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
