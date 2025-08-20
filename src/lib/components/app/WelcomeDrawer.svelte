<script lang="ts">
  import { createEventDispatcher } from 'svelte';

  export let open = false;

  const dispatch = createEventDispatcher<{ close: void }>();

  interface Step {
    title: string;
    subtitle: string;
    content: string;
    icon: string;
  }

  let currentStep = 0;

  const steps: Step[] = [
    {
      title: 'Welcome to KineTek',
      subtitle: 'Your smart bike companion',
      content: 'Transform your bicycle into a smart, connected experience with our open-source ecosystem.',
      icon: '🚴‍♂️'
    },
    {
      title: 'Connect Your Core',
      subtitle: 'The brain of your bike',
      content: "Your KineTek core connects via Bluetooth and manages all your bike's smart accessories seamlessly.",
      icon: '📡'
    },
    {
      title: 'Control Everything',
      subtitle: 'Lights, bell, sensors & more',
      content: 'Monitor speed, track range, control lighting, and customize your riding experience all from one place.',
      icon: '⚡'
    },
    {
      title: "You're All Set!",
      subtitle: 'Start your smart riding journey',
      content: "Ready to explore? Let's connect your first core and begin customizing your bike.",
      icon: '🎯'
    }
  ];

  function nextStep() {
    if (currentStep < steps.length - 1) {
      currentStep++;
    } else {
      dispatch('close');
    }
  }

  function prevStep() {
    if (currentStep > 0) {
      currentStep--;
    }
  }

  function skip() {
    dispatch('close');
  }

  $: currentStepData = steps[currentStep];
  $: isLastStep = currentStep === steps.length - 1;
</script>

{#if open}
  <!-- Overlay -->
  <div 
    class="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 transition-opacity duration-300"
    class:opacity-100={open}
    on:click={skip}
  ></div>
  
  <!-- Drawer -->
  <div 
    class="fixed inset-x-0 bottom-0 z-50 bg-background rounded-t-3xl border-t border-foreground/10 shadow-2xl transition-transform duration-500 ease-out"
    class:translate-y-0={open}
    class:translate-y-full={!open}
  >
    <!-- Handle -->
    <div class="flex justify-center pt-3 pb-2">
      <div class="w-10 h-1 bg-foreground/20 rounded-full"></div>
    </div>

    <!-- Content -->
    <div class="px-6 pb-8 pt-4 min-h-[60vh] flex flex-col">
      <!-- Step indicator -->
      <div class="flex justify-center space-x-2 mb-8">
        {#each steps as _, i}
          <div
            class="w-2 h-2 rounded-full transition-all duration-300 {i === currentStep
              ? 'bg-link scale-125'
              : 'bg-foreground/20'}"
          ></div>
        {/each}
      </div>

      <!-- Step content -->
      <div class="flex-1 flex flex-col items-center text-center space-y-6">
        <!-- Icon with animation -->
        <div class="text-6xl animate-bounce" style="animation-duration: 2s;">
          {currentStepData.icon}
        </div>

        <!-- Text content -->
        <div class="space-y-3 max-w-sm">
          <h2 class="text-2xl font-display font-bold">{currentStepData.title}</h2>
          <p class="text-link font-medium">{currentStepData.subtitle}</p>
          <p class="text-discreet leading-relaxed">{currentStepData.content}</p>
        </div>
      </div>

      <!-- Actions -->
      <div class="flex items-center justify-between pt-8">
        <!-- Skip/Back -->
        <button 
          class="px-4 py-2 text-discreet hover:text-foreground transition-colors"
          on:click={currentStep === 0 ? skip : prevStep}
        >
          {currentStep === 0 ? 'Skip' : 'Back'}
        </button>

        <!-- Progress -->
        <span class="text-sm text-discreet font-medium">
          {currentStep + 1} / {steps.length}
        </span>

        <!-- Next/Get Started -->
        <button 
          class="px-6 py-3 bg-link text-background font-medium rounded-xl hover:bg-link/90 active:scale-95 transition-all duration-200 shadow-lg"
          on:click={nextStep}
        >
          {isLastStep ? 'Get Started' : 'Next'}
        </button>
      </div>
    </div>
  </div>
{/if}

<style>
  @keyframes slideUp {
    from {
      transform: translateY(100%);
    }
    to {
      transform: translateY(0);
    }
  }

  .animate-slide-up {
    animation: slideUp 0.5s ease-out;
  }
</style>
