import { GreetingGenerator } from "@/components/greeting-generator";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-md">
        <h1 className="text-4xl font-headline font-bold text-center mb-4 text-primary">
          GreetNow
        </h1>
        <p className="text-center text-muted-foreground mb-8">
          Select a style and let our AI generate a unique greeting for you.
        </p>
        <GreetingGenerator />
      </div>
    </main>
  );
}
