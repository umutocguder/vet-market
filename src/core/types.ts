// Created by 11Hopem
export interface User { id: string; email: string }

export interface Env {
  Bindings: { DB: D1Database; FILES: R2Bucket; SECRET: string; PREVIEW?: string };
  Variables: { user: User | null };
}
