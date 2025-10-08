import { Player } from '@minecraft/server';

export default abstract class Benchmark {
  abstract get name(): string;
  abstract get description(): string;
  abstract runUnoptimized(player: Player): void;
  abstract runOptimized(player: Player): void;
  abstract runWarmup(player: Player): void;
}
