export interface BinpxOptions {
  cwd?: string;
  allowFallback?: boolean;
  collectOutput?: boolean;
  raw?: boolean;
  isShell?: boolean;
  [key: string]: any;
}

export interface BinpxReturnCollected {
  stdout: string;
  stderr: string;
  code: number;
}

export interface BinpxReturnUnCollected {
  code: number;
}

function binpx(
  commandName: string,
  argv?: string[],
  options?: BinpxOptions & { raw: true }
): ChildProcess;

function binpx(
  commandName: string,
  argv?: string[],
  options?: BinpxOptions & { collectOutput?: true; raw?: false }
): Promise<BinpxReturnCollected>;

function binpx(
  commandName: string,
  argv?: string[],
  options?: BinpxOptions & { collectOutput: false; raw?: false }
): Promise<BinpxReturnUnCollected>;

function binpx(
  commandName: string,
  argv?: string[],
  options?: BinpxOptions
): Promise<BinpxReturnCollected | BinpxReturnUnCollected> | ChildProcess;

export default binpx;
