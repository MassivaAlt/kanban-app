import type { Task } from '../types/task';
export const initialTasks: Task[] = [   
    {
        id: '1',
        title: 'Complete project documentation',
        description: 'Write detailed documentation for the project, including setup instructions and API references.',
        status: 'in-progress',
        priority: 'high',
        category: 'Work',
        dueDate: '2024-07-15',
        createdAt: '2024-06-01T10:00:00Z',
        updatedAt: '2024-06-10T12:00:00Z',
        startTime: '2024-06-10T09:00:00Z',
        endTime: '2024-06-10T11:00:00Z'
    },
    {
        id: '2',
        title: 'Grocery shopping',
        description: 'prepation for the project meeting, buy necessary ingredients for the week.',
        status: 'todo',
        priority: 'medium',
        category: 'Personal',
        dueDate: '2026-11-11',
        createdAt: '2024-06-01T12:00:00Z',
        updatedAt: '2024-06-01T12:00:00Z',
        startTime: '2024-06-01T15:00:00Z',
        endTime: '2024-06-01T16:00:00Z'
    },

    { 

        id: '3',
        title: 'Read a book',
        description: 'Read "The Pragmatic Programmer" to improve coding skills and best practices.',
        status: 'done',
        priority: 'low',
        category: 'Personal Development',
        dueDate: '2024-06-15',
        createdAt: '2024-06-01T14:00:00Z',
        updatedAt: '2024-06-15T16:00:00Z',
        startTime: '2024-06-15T14:00:00Z',
        endTime: '2024-06-15T16:00:00Z'

    },
]
    