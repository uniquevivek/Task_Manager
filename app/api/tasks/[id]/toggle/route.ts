import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getUserFromRequest } from '@/lib/auth';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = getUserFromRequest(request);
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const { id } = await params; // IMPORTANT: Await params first

    // Get current task
    const currentTask = await prisma.task.findFirst({
      where: { id, userId: user.id }
    });

    if (!currentTask) {
      return NextResponse.json({ error: 'Task not found' }, { status: 404 });
    }

    // Toggle completion
    const task = await prisma.task.update({
      where: { id },
      data: { completed: !currentTask.completed }
    });

    return NextResponse.json({ task });
  } catch (error) {
    console.error('Task toggle error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}