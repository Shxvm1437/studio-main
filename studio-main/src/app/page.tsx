
"use client";

import { useState } from "react";
import {
  BrainCircuit,
  Image as ImageIcon,
  ListTodo,
  Mail,
  Paperclip,
  Send,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

import PromptCard from "@/components/prompt-card";
import { TaskCreator } from "@/components/task-creator";

const promptCards = [
  {
    icon: <ListTodo className="h-8 w-8 text-accent" />,
    text: "Write a to-do list for a personal project or task",
    action: "task-creator",
  },
  {
    icon: <Mail className="h-8 w-8 text-accent" />,
    text: "Generate an email to reply to a job offer",
  },
  {
    icon: <BrainCircuit className="h-8 w-8 text-accent" />,
    text: "How does AI work in a technical capacity",
  },
  {
    icon: <ImageIcon className="h-8 w-8 text-accent" />,
    text: "Summarise this article or text for me in one paragraph",
  },
];

export default function Home() {
  const [isTaskCreatorOpen, setIsTaskCreatorOpen] = useState(false);

  const handleCardClick = (action?: string) => {
    if (action === "task-creator") {
      setIsTaskCreatorOpen(true);
    }
    // Handle other actions if any
  };

  return (
    <div className="flex h-full flex-col p-4 md:p-10">
      <div className="flex-1 animate-in fade-in-0 duration-1000">
        <header className="mb-10">
          <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Hi there, <span className="text-primary">John</span>
          </h1>
          <h2 className="mt-2 font-headline text-3xl font-semibold tracking-tight text-accent md:text-4xl">
            What would you like to know?
          </h2>
        </header>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {promptCards.map((card, index) => (
            <div
              key={index}
              className="animate-in fade-in slide-in-from-bottom-4 duration-500"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <PromptCard
                icon={card.icon}
                text={card.text}
                onClick={() => handleCardClick(card.action)}
              />
            </div>
          ))}
        </div>
      </div>

      <footer className="mt-12">
        <div className="relative mx-auto w-full max-w-4xl">
          <Textarea
            placeholder="Ask whatever you want..."
            className="min-h-[52px] rounded-2xl border-border bg-card p-4 pr-28 shadow-sm transition-all duration-300 focus:min-h-[100px] focus:ring-2 focus:ring-primary"
            rows={1}
          />
          <div className="absolute bottom-3 right-3 flex items-center gap-2">
            <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground">
              <Paperclip className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-9 w-9 text-muted-foreground">
              <ImageIcon className="h-5 w-5" />
            </Button>
            <Select defaultValue="all-web">
              <SelectTrigger className="w-[120px] rounded-full bg-secondary text-secondary-foreground">
                <SelectValue placeholder="Source" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all-web">All Web</SelectItem>
                <SelectItem value="my-docs">My Docs</SelectItem>
              </SelectContent>
            </Select>
            <Button
              size="icon"
              className="h-10 w-10 rounded-full bg-primary text-primary-foreground shadow-lg transition-transform hover:scale-110"
            >
              <Send className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </footer>

      <TaskCreator open={isTaskCreatorOpen} onOpenChange={setIsTaskCreatorOpen} />
    </div>
  );
}
