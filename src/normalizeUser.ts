export type NormalizedUser = {
  id: number;
  email: string;
  createdAt: Date;
};

// Versión ingenua: parsea sin validaciones estrictas
export function normalizeUser(input: unknown): NormalizedUser {
  if (input === null || typeof input !== "object") {
    throw new Error("Invalid input");
  }
  const anyInput = input as Record<string, unknown>;
  const id = Number(anyInput.id as unknown as number);
  const email = String(anyInput.email ?? "").toLowerCase();
  const createdAt = new Date(anyInput.createdAt as unknown as string | number | Date);
  return { id, email, createdAt };
}


