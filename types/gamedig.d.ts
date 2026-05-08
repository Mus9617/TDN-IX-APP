declare module "gamedig" {
  export const GameDig: {
    query(options: {
      type: string;
      host: string;
      port: number;
      socketTimeout?: number;
      attemptTimeout?: number;
      maxAttempts?: number;
    }): Promise<{
      name?: string;
      map?: string;
      ping?: number;
      players?: unknown[];
      maxplayers?: number;
    }>;
  };
}
