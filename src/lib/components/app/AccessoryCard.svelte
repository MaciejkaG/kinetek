<script lang="ts">
  import { createEventDispatcher } from 'svelte';
  import type { Accessory } from '$lib/types';

  export let accessory: Accessory;

  const dispatch = createEventDispatcher<{
    toggle: { accessoryId: string; isActive: boolean };
    action: { accessoryId: string; action: string; value: any };
  }>();

  function handleToggle() {
    dispatch('toggle', {
      accessoryId: accessory.id,
      isActive: !accessory.isActive
    });
  }

  function handleAction(action: string, value: any) {
    dispatch('action', {
      accessoryId: accessory.id,
      action,
      value
    });
  }
</script>

<div
  class="relative rounded-2xl p-3 transition-all duration-300 {accessory.isActive
    ? 'bg-link text-background'
    : 'bg-foreground/10 text-foreground'}"
>
  <div class="flex flex-col h-full">
    <div class="flex-1">
      <h4 class="font-medium truncate">{accessory.name}</h4>
      <p
        class="text-sm transition-colors duration-300 {accessory.isActive
          ? 'text-background/70'
          : 'text-discreet'}"
      >
        {accessory.isActive ? 'On' : 'Off'}
      </p>
    </div>
    <div class="mt-4">
      <button
        on:click={handleToggle}
        class="w-full py-2 px-4 rounded-xl font-medium transition-all duration-200 active:scale-95 {accessory.isActive
          ? 'bg-background/20 hover:bg-background/30'
          : 'bg-foreground/10 hover:bg-foreground/20'}"
      >
        Toggle
      </button>
    </div>
  </div>
</div>
