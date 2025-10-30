export type NormalizedUser = {
  id: number;
  email: string;
  createdAt: Date;
};

// Versión pro: validaciones estrictas, sin mutaciones, sin deps externas
export function normalizeUser(input: unknown): NormalizedUser {
  if (input === null || typeof input !== "object") {
    throw new Error("Invalid input: expected object");
  }
  const anyInput = input as Record<string, unknown>;

  // id: aceptar number o string numérico
  const rawId = anyInput.id;
  let id: number;
  if (typeof rawId === "number") {
    id = rawId;
  } else if (typeof rawId === "string" && rawId.trim() !== "") {
    id = Number(rawId);
  } else {
    throw new Error("Invalid id");
  }
  if (!Number.isFinite(id)) {
    throw new Error("Invalid id: not finite");
  }

  // email: regex simple y lowercase
  const rawEmail = anyInput.email;
  if (typeof rawEmail !== "string") {
    throw new Error("Invalid email");
  }
  const emailLower = rawEmail.toLowerCase();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(emailLower)) {
    throw new Error("Invalid email format");
  }

  // createdAt: ISO string o epoch ms
  const rawCreatedAt = anyInput.createdAt;
  let createdAt: Date;
  if (typeof rawCreatedAt === "number") {
    createdAt = new Date(rawCreatedAt);
  } else if (typeof rawCreatedAt === "string") {
    createdAt = new Date(rawCreatedAt);
  } else if (rawCreatedAt instanceof Date) {
    createdAt = new Date(rawCreatedAt.getTime());
  } else {
    throw new Error("Invalid createdAt");
  }
  if (Number.isNaN(createdAt.getTime())) {
    throw new Error("Invalid createdAt value");
  }

  return { id, email: emailLower, createdAt };
}


