import { TodoDialog } from '@/components/TodoDialog';
import { TodoList } from '@/components/TodoList';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">My Tasks</h1>
          <p className="text-muted-foreground">Organize your life, one task at a time</p>
        </div>

        <div className="mb-6">
          <TodoDialog />
        </div>

        <TodoList />
      </div>
    </main>
  );
}