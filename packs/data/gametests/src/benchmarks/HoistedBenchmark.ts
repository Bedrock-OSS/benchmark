import { Player } from '@minecraft/server';
import Benchmark from './Benchmark';
import { registerBenchmark } from '.';

export default class HoistedBenchmark extends Benchmark {
  get name(): string {
    return 'HoistedBenchmark';
  }
  get description(): string {
    return 'Benchmark comparing property access vs hoisted property access 100,000 times (player.dimension.id vs const dim = player.dimension; dim.id)';
  }
  runUnoptimized(player: Player): void {
    let id = '';
    for (let i = 0; i < 100000; i++) {
      id = player.dimension.id;
    }
  }

  runOptimized(player: Player): void {
    let id = '';
    const dim = player.dimension;
    for (let i = 0; i < 100000; i++) {
      id = dim.id;
    }
  }

  runWarmup(player: Player): void {
    let id = '';
    for (let i = 0; i < 1000; i++) {
      id = player.dimension.id;
    }
  }
}

registerBenchmark(new HoistedBenchmark());
