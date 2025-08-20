<script lang="ts">
  import AccessoryCard from './AccessoryCard.svelte';
  import type { Accessory } from '$lib/types';

  export let accessories: Accessory[] = [];

  function handleAccessoryToggle(event: CustomEvent<{ accessoryId: string; isActive: boolean }>) {
    const { accessoryId, isActive } = event.detail;
    accessories = accessories.map(acc => 
      acc.id === accessoryId ? { ...acc, isActive } : acc
    );
  }

  function handleAccessoryAction(event: CustomEvent<{ accessoryId: string; action: string; value: any }>) {
    const { accessoryId, action, value } = event.detail;
    console.log(`Accessory ${accessoryId}: ${action}`, value);
    // Handle specific accessory actions here
  }
</script>

<div class="grid grid-cols-2 gap-3">
  {#each accessories as accessory (accessory.id)}
    <AccessoryCard 
      {accessory} 
      on:toggle={handleAccessoryToggle}
      on:action={handleAccessoryAction}
    />
  {/each}
</div>

<style>
  /* Responsive grid adjustments */
  @media (min-width: 480px) {
    .grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }

  @media (min-width: 768px) {
    .grid {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
  }
</style>
