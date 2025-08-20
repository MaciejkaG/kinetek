<script lang="ts">
  import { createEventDispatcher, onMount } from 'svelte';

  export let open = false;

  const dispatch = createEventDispatcher<{ close: void }>();

  interface Settings {
    autoTheme: boolean;
    notifications: boolean;
    hapticFeedback: boolean;
    dataExport: boolean;
    autoSync: boolean;
    batteryOptimization: boolean;
  }

  let settings: Settings = {
    autoTheme: true,
    notifications: true,
    hapticFeedback: true,
    dataExport: false,
    autoSync: true,
    batteryOptimization: true
  };

  onMount(() => {
    const savedSettings = localStorage.getItem('kinetek-settings');
    if (savedSettings) {
      settings = { ...settings, ...JSON.parse(savedSettings) };
    }
  });

  function saveSettings() {
    localStorage.setItem('kinetek-settings', JSON.stringify(settings));
  }

  function handleToggle(key: keyof Settings) {
    settings[key] = !settings[key];
    saveSettings();
  }

  function handleClose() {
    dispatch('close');
  }

  function handleDataExport() {
    // Simulate data export
    alert('Data export started! You will receive a notification when ready.');
    handleToggle('dataExport');
  }

  function handleReset() {
    if (confirm('Are you sure you want to reset all settings? This cannot be undone.')) {
      localStorage.removeItem('kinetek-settings');
      localStorage.removeItem('kinetek-visited');
      alert('Settings reset! Please refresh the app.');
    }
  }

  function handleSync() {
    alert('Syncing data with cloud...');
  }

  type IconType = 'theme' | 'notifications' | 'haptic' | 'sync' | 'battery' | 'export' | 'reset';

  interface SettingsItem {
    key: keyof Settings;
    label: string;
    description: string;
    icon: IconType;
  }

  interface SettingsSection {
    title: string;
    items: SettingsItem[];
  }

  const settingsSections: SettingsSection[] = [
    {
      title: 'Appearance',
      items: [
        { key: 'autoTheme', label: 'Auto Theme', description: 'Use ambient light sensor for theme', icon: 'theme' }
      ]
    },
    {
      title: 'Notifications',
      items: [
        { key: 'notifications', label: 'Push Notifications', description: 'Receive alerts and updates', icon: 'notifications' },
        { key: 'hapticFeedback', label: 'Haptic Feedback', description: 'Vibration for interactions', icon: 'haptic' }
      ]
    },
    {
      title: 'Data & Sync',
      items: [
        { key: 'autoSync', label: 'Auto Sync', description: 'Sync data automatically', icon: 'sync' },
        { key: 'batteryOptimization', label: 'Battery Optimization', description: 'Optimize for battery life', icon: 'battery' }
      ]
    }
  ];

  function getIcon(type: IconType): string {
    const icons: Record<IconType, string> = {
      theme: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>`,
      notifications: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-3.405-3.405A2.032 2.032 0 0116 12V9a4 4 0 10-8 0v3a2.032 2.032 0 01-.595 1.595L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/>`,
      haptic: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/>`,
      sync: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>`,
      battery: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>`,
      export: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>`,
      reset: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>`
    };
    return icons[type] || '';
  }
</script>

{#if open}
  <!-- Overlay -->
  <div 
    class="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 transition-opacity duration-300"
    on:click={handleClose}
  ></div>
  
  <!-- Drawer -->
  <div 
    class="fixed inset-x-0 bottom-0 z-50 bg-background rounded-t-3xl border-t border-foreground/10 shadow-2xl transition-transform duration-500 ease-out max-h-[85vh] overflow-hidden"
    class:translate-y-0={open}
    class:translate-y-full={!open}
  >
    <!-- Handle -->
    <div class="flex justify-center pt-3 pb-2">
      <div class="w-10 h-1 bg-foreground/20 rounded-full"></div>
    </div>

    <!-- Header -->
    <div class="flex items-center justify-between px-6 py-4 border-b border-foreground/10">
      <h2 class="text-xl font-display font-bold">Settings</h2>
      <button 
        class="p-2 rounded-xl hover:bg-foreground/10 transition-colors active:scale-95"
        on:click={handleClose}
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
        </svg>
      </button>
    </div>

    <!-- Content -->
    <div class="px-6 py-4 space-y-6 overflow-y-auto max-h-[calc(85vh-8rem)]">
      <!-- Settings sections -->
      {#each settingsSections as section}
        <div class="space-y-3">
          <h3 class="text-sm font-display font-semibold text-discreet uppercase tracking-wide">
            {section.title}
          </h3>
          
          {#each section.items as item}
            <div class="flex items-center justify-between p-4 bg-foreground/5 rounded-xl hover:bg-foreground/10 transition-colors">
              <div class="flex items-center space-x-3 flex-1">
                <div class="w-8 h-8 rounded-lg bg-link/20 flex items-center justify-center">
                  <svg class="w-4 h-4 text-link" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {@html getIcon(item.icon)}
                  </svg>
                </div>
                
                <div class="flex-1">
                  <p class="font-medium">{item.label}</p>
                  <p class="text-sm text-discreet">{item.description}</p>
                </div>
              </div>
              
              <!-- Toggle switch -->
              <button
                class="relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-link focus:ring-offset-2 {settings[
                  item.key
                ]
                  ? 'bg-link'
                  : 'bg-foreground/20'}"
                on:click={() => handleToggle(item.key)}
              >
                <span 
                  class="inline-block h-4 w-4 transform rounded-full bg-background transition-transform duration-200"
                  class:translate-x-6={settings[item.key]}
                  class:translate-x-1={!settings[item.key]}
                ></span>
              </button>
            </div>
          {/each}
        </div>
      {/each}

      <!-- Action buttons -->
      <div class="space-y-3 pt-4">
        <h3 class="text-sm font-display font-semibold text-discreet uppercase tracking-wide">
          Actions
        </h3>
        
        <!-- Data Export -->
        <button 
          class="w-full flex items-center space-x-3 p-4 bg-blue-500/10 text-blue-400 rounded-xl hover:bg-blue-500/20 transition-colors active:scale-[0.98]"
          on:click={handleDataExport}
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {@html getIcon('export')}
          </svg>
          <span class="font-medium">Export Data</span>
        </button>

        <!-- Sync Now -->
        <button 
          class="w-full flex items-center space-x-3 p-4 bg-green-500/10 text-green-400 rounded-xl hover:bg-green-500/20 transition-colors active:scale-[0.98]"
          on:click={handleSync}
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {@html getIcon('sync')}
          </svg>
          <span class="font-medium">Sync Now</span>
        </button>

        <!-- Reset Settings -->
        <button 
          class="w-full flex items-center space-x-3 p-4 bg-red-500/10 text-red-400 rounded-xl hover:bg-red-500/20 transition-colors active:scale-[0.98]"
          on:click={handleReset}
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {@html getIcon('reset')}
          </svg>
          <span class="font-medium">Reset Settings</span>
        </button>
      </div>

      <!-- App info -->
      <div class="pt-6 pb-4 text-center text-sm text-discreet border-t border-foreground/10">
        <p>KineTek PWA v1.0.0</p>
        <p class="mt-1">Open source bicycle tech system</p>
      </div>
    </div>
  </div>
{/if}
