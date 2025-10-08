import { Player, system, TicksPerSecond, world } from '@minecraft/server';
import { ModalFormData } from '@minecraft/server-ui';

import { getDescription, getResults } from './benchmarks';
import { ChatColor } from '@bedrock-oss/bedrock-boost';

system.afterEvents.scriptEventReceive.subscribe(async (event) => {
  if (event.id !== 'oss:bench') return;
  const player = event.sourceEntity;
  if (!player) return;
  if (!(player instanceof Player)) return;
  getResults(player, (results, error) => {
    if (error) {
      console.warn(`Error during benchmark: ${error}`);
      return;
    }
    const form = new ModalFormData();
    form.header('Benchmark Results');
    for (const [name, result] of Object.entries(results)) {
      form.divider();
      form.label(
        `${ChatColor.BOLD}${name}\n${ChatColor.RESET}${getDescription(name)}`
      );
      form.label(`${ChatColor.RED}Unoptimized: ${result.unoptimized}ms`);
      form.label(`${ChatColor.GREEN}Optimized: ${result.optimized}ms`);
      const speedUp = result.unoptimized / result.optimized;
      const color =
        speedUp >= 2
          ? ChatColor.DARK_GREEN
          : speedUp >= 1.5
          ? ChatColor.GREEN
          : speedUp >= 1.2
          ? ChatColor.YELLOW
          : ChatColor.RED;
      form.label(`Speedup: ${color}${speedUp.toFixed(2)}x faster`);
    }
    form.show(player);
  });
});
