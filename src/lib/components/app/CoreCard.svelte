<script lang="ts">
  import { createEventDispatcher } from 'svelte';
  import type { Core } from '$lib/types';

  export let core: Core;

  const dispatch = createEventDispatcher<{
    connect: { coreId: string };
    disconnect: { coreId: string };
  }>();

  function getSignalStrength(signal: number) {
    if (signal > -50) return 'excellent';
    if (signal > -60) return 'good';
    if (signal > -70) return 'fair';
    return 'poor';
  }

  function getSignalBars(signal: number) {
    if (signal > -50) return 4;
    if (signal > -60) return 3;
    if (signal > -70) return 2;
    return 1;
  }

  function handleConnect() {
    dispatch('connect', { coreId: core.id });
  }

  function handleDisconnect() {
    dispatch('disconnect', { coreId: core.id });
  }

  $: signalStrength = getSignalStrength(core.signal);
  $: signalBars = getSignalBars(core.signal);
  $: batteryColor = core.batteryLevel > 20 ? 'bg-green-500' : core.batteryLevel > 10 ? 'bg-yellow-500' : 'bg-red-500';
</script>

<div class="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-foreground/5 to-foreground/10 backdrop-blur-sm border border-foreground/10 p-4 hover:border-foreground/20 transition-all duration-300 active:scale-[0.98]">
  <!-- Status indicator -->
  <div class="absolute top-3 right-3 flex items-center space-x-1">
    <div 
      class="w-2 h-2 rounded-full transition-all duration-300"
      class:bg-green-500={core.isConnected}
      class:bg-red-500={!core.isConnected}
      class:animate-pulse={core.isConnected}
    ></div>
  </div>

  <!-- Core icon and info -->
  <div class="flex items-start space-x-3 mb-4">
    <!-- Icon with glow effect -->
    <div class="relative">
      <div class="w-12 h-12 rounded-xl bg-link/20 flex items-center justify-center group-hover:bg-link/30 transition-colors duration-300">
        <svg class="w-6 h-6 text-link" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"/>
        </svg>
      </div>
      {#if core.isConnected}
        <div class="absolute -inset-1 bg-link/20 rounded-xl blur-md -z-10 animate-pulse"></div>
      {/if}
    </div>

    <!-- Info -->
    <div class="flex-1 min-w-0">
      <h3 class="font-display font-semibold text-lg truncate">{core.name}</h3>
      <p class="text-sm text-discreet">Core • {core.id}</p>
    </div>
  </div>

  <!-- Stats -->
  <div class="grid grid-cols-2 gap-4 mb-4">
    <!-- Battery -->
    <div class="space-y-1">
      <div class="flex items-center space-x-2">
        <svg class="w-4 h-4 text-discreet" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
        </svg>
        <span class="text-xs text-discreet uppercase tracking-wide font-medium">Battery</span>
      </div>
      <div class="flex items-center space-x-2">
        <!-- Battery bar -->
        <div class="flex-1 h-2 bg-foreground/10 rounded-full overflow-hidden">
          <div 
            class="h-full transition-all duration-500 {batteryColor}"
            style="width: {core.batteryLevel}%"
          ></div>
        </div>
        <span class="text-sm font-medium tabular-nums">{core.batteryLevel}%</span>
      </div>
    </div>

    <!-- Signal -->
    <div class="space-y-1">
      <div class="flex items-center space-x-2">
        <svg class="w-4 h-4 text-discreet" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0"/>
        </svg>
        <span class="text-xs text-discreet uppercase tracking-wide font-medium">Signal</span>
      </div>
      <div class="flex items-center space-x-2">
        <!-- Signal bars -->
        <div class="flex items-end space-x-0.5">
          {#each Array(4) as _, i}
            <div
              class="w-1 rounded-sm transition-all duration-300 {i < signalBars ? 'bg-link' : 'bg-foreground/20'}"
              style="height: {(i + 1) * 3}px"
            ></div>
          {/each}
        </div>
        <span class="text-sm font-medium">{core.signal} dBm</span>
      </div>
    </div>
  </div>

  <!-- Action button -->
  <button
    class="w-full py-2 px-4 rounded-xl font-medium transition-all duration-200 active:scale-95 {core.isConnected
      ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
      : 'bg-link/20 text-link hover:bg-link/30'}"
    on:click={core.isConnected ? handleDisconnect : handleConnect}
  >
    {core.isConnected ? 'Disconnect' : 'Connect'}
  </button>

  <!-- Animated background pattern -->
  <div class="absolute inset-0 opacity-5 pointer-events-none">
    <div class="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-transparent via-link/10 to-transparent transform rotate-12 scale-150 group-hover:rotate-0 transition-transform duration-700"></div>
  </div>
</div>
