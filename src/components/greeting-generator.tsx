'use client';

import { useState, useEffect, useTransition } from 'react';
import { getGreeting } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';

const GREETING_STYLES = ['modern', 'playful', 'formal'];

export function GreetingGenerator() {
  const [style, setStyle] = useState(GREETING_STYLES[0]);
  const [greeting, setGreeting] = useState('');
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  useEffect(() => {
    startTransition(async () => {
      try {
        const result = await getGreeting(style);
        setGreeting(result);
      } catch (error) {
        if (error instanceof Error) {
          toast({
            variant: "destructive",
            title: "Generation Failed",
            description: error.message,
          });
          setGreeting('Hello World!');
        }
      }
    });
  }, [style, toast]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Customize Your Greeting</CardTitle>
        <CardDescription>
          Select a style to generate a new greeting.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid w-full items-center gap-1.5">
          <Label htmlFor="style-select">Greeting Style</Label>
          <Select value={style} onValueChange={setStyle} disabled={isPending}>
            <SelectTrigger id="style-select" className="w-full">
              <SelectValue placeholder="Select a style" />
            </SelectTrigger>
            <SelectContent>
              {GREETING_STYLES.map((s) => (
                <SelectItem key={s} value={s}>
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="w-full min-h-[8rem] p-4 bg-background rounded-lg border flex items-center justify-center text-center">
          {isPending ? (
            <div className="space-y-2 w-full">
              <Skeleton className="h-5 w-3/4 mx-auto" />
              <Skeleton className="h-5 w-1/2 mx-auto" />
            </div>
          ) : (
            <blockquote key={greeting} className="text-lg font-medium text-foreground animate-in fade-in duration-500">
              "{greeting}"
            </blockquote>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
