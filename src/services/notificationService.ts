// Outbound notifications. These are product-visible side effects.

export async function sendEmail(to: string, subject: string, body: string): Promise<void> {
  await fetch("https://api.email-provider.com/v1/send", {
    method: "POST",
    body: JSON.stringify({ to, subject, body }),
  });
}

export function emitTodoEvent(event: string, todoId: string): void {
  // Publishes a domain event other services subscribe to.
  eventBus.emit(event, { todoId });
}

const eventBus = { emit: (_event: string, _payload: unknown) => {} };
