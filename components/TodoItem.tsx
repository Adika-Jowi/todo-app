'use client';

import { Todo } from '@/types/todo';
import { useTodos } from '@/context/TodoContext';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { MoreVertical, Pencil, Trash2, Calendar } from 'lucide-react';
import { format } from 'date-fns';
import { TodoDialog } from './TodoDialog';
import { useState } from 'react';

interface TodoItemProps {
  todo: Todo;
}

export function TodoItem({ todo }: TodoItemProps) {
  const { toggleTodo, deleteTodo } = useTodos();
  const [showEditDialog, setShowEditDialog] = useState(false);

  const priorityColors = {
    low: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
    medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    high: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
  };

  const categoryColors = {
    personal: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300',
    work: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
    shopping: 'bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-300',
    health: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300',
    other: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300',
  };

  return (
    <>
      <Card className={`p-4 ${todo.completed ? 'opacity-60' : ''}`}>
        <div className="flex items-start gap-3">
          <Checkbox
            checked={todo.completed}
            onCheckedChange={() => toggleTodo(todo.id)}
            className="mt-1"
          />
          
          <div className="flex-1 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <h3 className={`font-semibold ${todo.completed ? 'line-through' : ''}`}>
                {todo.title}
              </h3>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => setShowEditDialog(true)}>
                    <Pencil className="mr-2 h-4 w-4" />
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => deleteTodo(todo.id)}
                    className="text-red-600"
                  >
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {todo.description && (
              <p className="text-sm text-muted-foreground">{todo.description}</p>
            )}

            <div className="flex flex-wrap gap-2">
              <Badge className={priorityColors[todo.priority]}>
                {todo.priority}
              </Badge>
              <Badge className={categoryColors[todo.category]}>
                {todo.category}
              </Badge>
              {todo.tags.map((tag) => (
                <Badge key={tag} variant="outline">
                  {tag}
                </Badge>
              ))}
            </div>

            {todo.dueDate && (
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Calendar className="h-3 w-3" />
                <span>Due: {format(new Date(todo.dueDate), 'PPP')}</span>
              </div>
            )}
          </div>
        </div>
      </Card>

      {showEditDialog && (
        <TodoDialog
          todo={todo}
          trigger={<div style={{ display: 'none' }} />}
        />
      )}
    </>
  );
}