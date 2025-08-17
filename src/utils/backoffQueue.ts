type Task = () => void;

export class EmitQueue {
  private q: Task[] = [];

  enqueue(task: Task) {
    this.q.push(task);
  }

  flush() {
    const items = [...this.q];
    this.q = [];
    for (const t of items) t();
  }
}
