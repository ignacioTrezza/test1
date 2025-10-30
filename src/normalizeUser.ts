export type NormalizedUser = {
  id: number;
  email: string;
  createdAt: Date;
};

// TODO: implementar en la demo. Por ahora, arrojamos para que los tests fallen inicialmente.
export function normalizeUser(_input: unknown): NormalizedUser {
  throw new Error("Not implemented");
}


