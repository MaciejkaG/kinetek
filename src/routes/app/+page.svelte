<script lang="ts">
  import { onMount } from 'svelte';
  import { writable, type Writable } from 'svelte/store';
  import WelcomeDrawer from '$lib/components/app/WelcomeDrawer.svelte';
  import CoreCard from '$lib/components/app/CoreCard.svelte';
  import AccessoryGrid from '$lib/components/app/AccessoryGrid.svelte';
  import BottomNav from '$lib/components/app/BottomNav.svelte';
  import SettingsDrawer from '$lib/components/app/SettingsDrawer.svelte';
  import StatusBar from '$lib/components/app/StatusBar.svelte';
  import type { AppState, Core, Accessory } from '$lib/types';

  // Store for app state
  export const appState: Writable<AppState> = writable({
    isFirstVisit: true,
    connectedCores: [
      { id: 'core_001', name: 'Main Core', batteryLevel: 85, isConnected: true, signal: -45 }
    ],
    accessories: [
      { id: 'lights', name: 'Smart Lights', type: 'light', isActive: false, batteryLevel: 92 },
      { id: 'bell', name: 'Electronic Bell', type: 'bell', isActive: true, batteryLevel: null },
      { id: 'speed', name: 'Speed Sensor', type: 'speed', isActive: true, value: 0, batteryLevel: 88 },
      { id: 'range', name: 'Range Tracker', type: 'range', isActive: true, value: 127.5, batteryLevel: null },
      { id: 'battery', name: 'Power Monitor', type: 'battery', isActive: true, batteryLevel: 85, value: 12.6 }
    ]
  });

  let showWelcome = false;
  let showSettings = false;
  let currentView = 'home';

  onMount(() => {
    const hasVisited = localStorage.getItem('kinetek-visited');
    if (!hasVisited) {
      showWelcome = true;
      localStorage.setItem('kinetek-visited', 'true');
    }
  });

  function handleWelcomeClose() {
    showWelcome = false;
  }

  function handleNavigate(event: CustomEvent<string>) {
    currentView = event.detail;
  }

  function handleOpenSettings() {
    showSettings = true;
  }

  function handleSettingsClose() {
    showSettings = false;
  }
</script>

<main class="min-h-screen bg-background text-foreground overflow-hidden">
  <!-- Status Bar -->
  <StatusBar />
  
  <!-- Main Content -->
  <div class="px-4 pb-20 pt-2 space-y-6">
    <!-- Header -->
    <header class="flex items-center justify-between py-4">
      <div>
        <h1 class="text-2xl font-display font-bold tracking-tight">KineTek</h1>
        <p class="text-sm text-discreet">Bike, smarter</p>
      </div>
      <button 
        class="p-2 rounded-xl bg-foreground/5 backdrop-blur-sm border border-foreground/10 hover:bg-foreground/10 transition-all duration-200 active:scale-95"
        on:click={() => showSettings = true}
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
        </svg>
      </button>
    </header>

    <!-- Connected Cores -->
    <section class="space-y-3">
      <h2 class="text-lg font-display font-semibold">Connected Cores</h2>
      {#each $appState.connectedCores as core (core.id)}
        <CoreCard {core} />
      {/each}
    </section>

    <!-- Accessories -->
    <section class="space-y-3">
      <h2 class="text-lg font-display font-semibold">Accessories</h2>
      <AccessoryGrid accessories={$appState.accessories} />
    </section>
  </div>

  <!-- Bottom Navigation -->
  <BottomNav on:navigate={handleNavigate} on:settings={handleOpenSettings} />

  <!-- Welcome Drawer -->
  <WelcomeDrawer open={showWelcome} on:close={handleWelcomeClose} />
  
  <!-- Settings Drawer -->
  <SettingsDrawer open={showSettings} on:close={handleSettingsClose} />
</main>

<style>
  :global(html) {
    scroll-behavior: smooth;
  }
  
  :global(body) {
    overscroll-behavior: none;
    -webkit-overflow-scrolling: touch;
  }

  /* Custom scrollbar */
  :global(::-webkit-scrollbar) {
    width: 4px;
  }
  
  :global(::-webkit-scrollbar-track) {
    background: transparent;
  }
  
  :global(::-webkit-scrollbar-thumb) {
    background: oklch(from var(--foreground) l c h / 0.2);
    border-radius: 2px;
  }
</style>
