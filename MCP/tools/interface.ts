import type { ZodRawShape } from "zod";

export interface Tool<Args = undefined, Result = unknown> {
  function: Args extends undefined
    ? () => Result | Promise<Result>
    : (args: Args) => Result | Promise<Result>;
  declaration: {
    name: string;
    description: string;
    parameters?: ZodRawShape;
  };
}