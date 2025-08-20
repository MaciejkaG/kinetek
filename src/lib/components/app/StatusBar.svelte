<script lang="ts">
  import { onMount } from 'svelte';

  // TypeScript definitions for the Battery Status API
  interface BatteryManager extends EventTarget {
    charging: boolean;
    chargingTime: number;
    dischargingTime: number;
    level: number;
  }

  interface NavigatorWithBattery extends Navigator {
    getBattery(): Promise<BatteryManager>;
  }

  let currentTime = new Date();
  let batteryLevel = 100;
  let isCharging = false;

  onMount(() => {
    const timeInterval = setInterval(() => {
      currentTime = new Date();
    }, 60000);

    if ('getBattery' in navigator) {
      (navigator as NavigatorWithBattery).getBattery().then((battery: BatteryManager) => {
        batteryLevel = Math.round(battery.level * 100);
        isCharging = battery.charging;

        battery.addEventListener('chargingchange', () => {
          isCharging = battery.charging;
        });

        battery.addEventListener('levelchange', () => {
          batteryLevel = Math.round(battery.level * 100);
        });
      });
    }

    return () => clearInterval(timeInterval);
  });

  $: timeString = currentTime.toLocaleTimeString('en-US', { 
    hour: 'numeric', 
    minute: '2-digit',
    hour12: false 
  });
</script>

<div class="flex items-center justify-between px-4 py-2 bg-background/80 backdrop-blur-md border-b border-foreground/5">
  <!-- Left side - Connection status -->
  <div class="flex items-center space-x-2">
    <div class="flex items-center space-x-1">
      <!-- BLE indicator -->
      <div class="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
      <span class="text-xs font-medium text-discreet">BLE</span>
    </div>
    
    <!-- Signal strength -->
    <div class="flex items-center space-x-0.5">
      <div class="w-1 h-2 bg-foreground/60 rounded-sm"></div>
      <div class="w-1 h-3 bg-foreground/60 rounded-sm"></div>
      <div class="w-1 h-4 bg-foreground/60 rounded-sm"></div>
      <div class="w-1 h-3 bg-foreground/30 rounded-sm"></div>
    </div>
  </div>

  <!-- Center - App indicator -->
  <div class="flex items-center space-x-1">
    <div class="w-1.5 h-1.5 rounded-full bg-link"></div>
    <span class="text-xs font-display font-medium">KineTek</span>
  </div>

  <!-- Right side - Time and battery -->
  <div class="flex items-center space-x-3">
    <time class="text-sm font-medium tabular-nums">
      {timeString}
    </time>
    
    <!-- Battery indicator -->
    <div class="flex items-center space-x-1">
      <div class="relative">
        <!-- Battery body -->
        <div class="w-6 h-3 border border-foreground/40 rounded-sm">
          <div 
            class="h-full rounded-sm transition-all duration-300"
            class:bg-green-500={batteryLevel > 20}
            class:bg-yellow-500={batteryLevel <= 20 && batteryLevel > 10}
            class:bg-red-500={batteryLevel <= 10}
            style="width: {batteryLevel}%"
          ></div>
        </div>
        <!-- Battery tip -->
        <div class="absolute -right-1 top-0.5 w-1 h-2 bg-foreground/40 rounded-r-sm"></div>
        <!-- Charging indicator -->
        {#if isCharging}
          <div class="absolute inset-0 flex items-center justify-center">
            <svg class="w-2 h-2 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clip-rule="evenodd"/>
            </svg>
          </div>
        {/if}
      </div>
      <span class="text-xs tabular-nums text-discreet">{batteryLevel}%</span>
    </div>
  </div>
</div>
