import { Player, system } from '@minecraft/server';
import Benchmark from './Benchmark';

export * from './HoistedBenchmark';

let benchmarks: Benchmark[] | undefined;

function getBenchmarkStore(): Benchmark[] {
  if (!benchmarks) {
    benchmarks = [];
  }
  return benchmarks;
}

export function registerBenchmark(benchmark: Benchmark) {
  getBenchmarkStore().push(benchmark);
}

interface BenchmarkResults {
  unoptimized: number;
  optimized: number;
}

export function getResults(
  player: Player,
  callback: (results: Record<string, BenchmarkResults>, error?: any) => void
): void {
  const results: Record<string, BenchmarkResults> = {};
  const iterator = getBenchmarkStore()[Symbol.iterator]();
  const runId = system.runInterval(() => {
    const entry = iterator.next();
    if (entry.done) {
      system.clearRun(runId);
      callback(results, undefined);
      return;
    }
    try {
      const benchmark = entry.value;
      results[benchmark.name] = {
        unoptimized: 0,
        optimized: 0,
      };
      benchmark.runWarmup(player);
      const unoptimizedStart = new Date();
      benchmark.runUnoptimized(player);
      const unoptimizedEnd = new Date();
      results[benchmark.name].unoptimized =
        unoptimizedEnd.getTime() - unoptimizedStart.getTime();
      const optimizedStart = new Date();
      benchmark.runOptimized(player);
      const optimizedEnd = new Date();
      results[benchmark.name].optimized =
        optimizedEnd.getTime() - optimizedStart.getTime();
    } catch (e) {
      system.clearRun(runId);
      callback(results, e);
      return;
    }
  });
}

export function getDescription(name: string): string | undefined {
  for (const benchmark of getBenchmarkStore()) {
    if (benchmark.name === name) return benchmark.description;
  }
  return undefined;
}
