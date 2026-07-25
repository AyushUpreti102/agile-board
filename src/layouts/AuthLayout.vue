<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <div class="min-h-screen flex surface-ground">
    <!-- LEFT SIDE: Agile Board Info (Muted Gray/Blue Background) -->
    <!-- Moved to the top of the flex container so it renders on the left -->
    <div
      class="hidden md:flex md:w-6 lg:w-7 flex-column justify-content-center p-6 relative"
      style="background-color: #f8fafc"
    >
      <!-- Content Wrapper positioned nicely in the center -->
      <div class="max-w-30rem mx-auto z-1">
        <div class="text-indigo-500 font-bold mb-3 uppercase tracking-wide text-xl mt-6">
          Agile Kanban Workspace
        </div>

        <p class="text-xl text-600 line-height-3 m-0">
          Streamline your product design process. Manage tasks, track progress across planning,
          monetization, and architecture, and collaborate with your team in real-time.
        </p>

        <div class="flex gap-3 mt-6">
          <div class="w-3rem h-1rem surface-300 border-round-xl"></div>
          <div class="w-3rem h-1rem bg-indigo-500 border-round-xl shadow-1"></div>
          <div class="w-3rem h-1rem surface-300 border-round-xl"></div>
        </div>
      </div>
    </div>

    <!-- RIGHT SIDE: Form Container (White Background) -->
    <!-- Adjusted width classes to give the form perfect proportions -->
    <div class="w-full md:w-6 lg:w-5 surface-0 p-5 md:p-7 shadow-4 z-1">
      <div>
        <!-- Responsive logo for mobile only -->
        <div class="flex md:hidden align-items-center gap-2 mb-6">
          <div
            class="w-2rem h-2rem bg-cyan-400 border-round flex align-items-center justify-content-center"
          >
            <span class="text-white font-bold text-xl">F</span>
          </div>
          <span class="text-900 text-2xl font-bold">Fiord</span>
        </div>

        <h2 class="text-3xl md:text-4xl font-bold m-0 text-900 mb-6">{{ title }}</h2>

        <slot />
      </div>

      <div class="mt-3 pt-6 text-center">
        <slot name="footer" />
      </div>
    </div>
  </div>
</template>

<style scoped>
/* No custom CSS needed! */
</style>
