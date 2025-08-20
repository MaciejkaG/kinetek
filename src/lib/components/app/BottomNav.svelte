<script lang="ts">
  import { createEventDispatcher } from 'svelte';

  const dispatch = createEventDispatcher<{
    navigate: string;
    settings: void;
  }>();

  let activeTab = 'home';

  type NavItemId = 'home' | 'cores' | 'accessories' | 'settings';
  type IconId = 'home' | 'cpu' | 'puzzle' | 'settings';

  interface NavItem {
    id: NavItemId;
    label: string;
    icon: IconId;
  }

  const navItems: NavItem[] = [
    { id: 'home', label: 'Home', icon: 'home' },
    { id: 'cores', label: 'Cores', icon: 'cpu' },
    { id: 'accessories', label: 'Accessories', icon: 'puzzle' },
    { id: 'settings', label: 'Settings', icon: 'settings' }
  ];

  function getIcon(type: IconId): string {
    const icons = {
      home: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-7 4h6"/>`,
      cpu: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"/>`,
      puzzle: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z"/>`,
      settings: `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/>
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>`
    };
    return icons[type] || '';
  }

  function handleClick(item: NavItem) {
    if (item.id === 'settings') {
      dispatch('settings');
    } else {
      activeTab = item.id;
      dispatch('navigate', item.id);
    }
  }
</script>

<div class="fixed bottom-0 inset-x-0 bg-background/80 backdrop-blur-lg border-t border-foreground/10 z-40">
  <div class="flex justify-around items-center max-w-2xl mx-auto px-2 py-1">
    {#each navItems as item}
      <button
        class="flex flex-col items-center justify-center w-16 h-14 rounded-xl transition-all duration-300 {activeTab ===
        item.id
          ? 'text-link bg-link/10'
          : 'text-discreet'}"
        on:click={() => handleClick(item)}
      >
        <svg
          class="w-6 h-6 mb-1 transition-transform duration-200"
          class:scale-110={activeTab === item.id}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          {@html getIcon(item.icon)}
        </svg>
        <span class="text-xs font-medium">{item.label}</span>
      </button>
    {/each}
  </div>
</div>
