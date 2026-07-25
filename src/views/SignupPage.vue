<script setup>
import { ref } from 'vue'
import AuthLayout from '@/layouts/AuthLayout.vue'
import { register } from '@/services/auth.service'
import { useRouter } from 'vue-router'

const router = useRouter()

const fullName = ref('')
const email = ref('')
const password = ref('')
const acceptTerms = ref(false)

const handleSignup = async () => {
  await register({
    name: fullName.value,
    email: email.value,
    password: password.value,
  })
  router.push({ name: 'login' })
}
</script>

<template>
  <AuthLayout title="Create an Account">
    <!-- Increased gap from 4 to 5 for better breathing room -->
    <form @submit.prevent class="flex flex-column gap-5">
      <div class="flex flex-column gap-2">
        <label for="fullName" class="text-sm font-semibold text-700">Full Name</label>
        <InputText
          id="fullName"
          v-model="fullName"
          type="text"
          class="p-3 text-lg border-round-lg surface-50 border-300 w-full hover:border-indigo-400 focus:border-indigo-500 transition-colors transition-duration-200"
          placeholder="e.g. Jane Doe"
        />
      </div>

      <div class="flex flex-column gap-2">
        <label for="email" class="text-sm font-semibold text-700">Email Address</label>
        <InputText
          id="email"
          v-model="email"
          type="email"
          class="p-3 text-lg border-round-lg surface-50 border-300 w-full hover:border-indigo-400 focus:border-indigo-500 transition-colors transition-duration-200"
          placeholder="name@company.com"
        />
      </div>

      <div class="flex flex-column gap-2">
        <label for="password" class="text-sm font-semibold text-700">Password</label>
        <!-- Notice the inputClass applying the appealing styling to the inner input of the Password component -->
        <Password
          id="password"
          v-model="password"
          class="w-full"
          inputClass="p-3 text-lg border-round-lg surface-50 border-300 w-full hover:border-indigo-400 focus:border-indigo-500 transition-colors transition-duration-200"
          toggleMask
          placeholder="Create a strong password"
        />
      </div>

      <div class="flex align-items-center gap-3 mt-1">
        <Checkbox id="terms" v-model="acceptTerms" :binary="true" inputId="terms" />
        <label for="terms" class="text-600 text-sm">
          I agree to the
          <a href="#" class="text-indigo-500 font-semibold no-underline hover:underline"
            >Terms of Service</a
          >
        </label>
      </div>

      <!-- Added shadow-2 and transition for a premium button feel -->
      <Button
        label="Create Account"
        type="submit"
        class="w-full p-3 text-lg font-semibold border-round-lg shadow-2 bg-indigo-500 border-none hover:bg-indigo-600 transition-colors transition-duration-200 mt-2"
        @click="handleSignup"
      />
    </form>

    <template #footer>
      <div class="text-center text-600">
        Already have an account?
        <RouterLink
          :to="{ name: 'login' }"
          class="font-semibold text-indigo-500 no-underline hover:underline ml-1"
          >Sign In</RouterLink
        >
      </div>
    </template>
  </AuthLayout>
</template>

<style scoped>
/* No custom CSS needed! */
</style>
