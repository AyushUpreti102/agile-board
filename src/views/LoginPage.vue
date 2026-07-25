<script setup>
import { ref } from 'vue'
import AuthLayout from '@/layouts/AuthLayout.vue'
import { login } from '@/services/auth.service'
import { setAccessToken, setRefreshToken } from '@/utils/authUtils'
import { useRouter } from 'vue-router'

const router = useRouter()

const email = ref('')
const password = ref('')
const rememberMe = ref(false)

const handleLogin = async () => {
  const response = await login({ email: email.value, password: password.value })
  setAccessToken(response.accessToken)
  setRefreshToken(response.refreshToken)
  router.push({ name: 'dashboard' })
}
</script>

<template>
  <AuthLayout title="Sign In to your Account">
    <form @submit.prevent class="flex flex-column gap-5">
      <div class="flex flex-column gap-2">
        <label for="email" class="text-sm font-semibold text-700">Email or Username</label>
        <InputText
          id="email"
          v-model="email"
          type="text"
          class="p-3 text-lg border-round-lg surface-50 border-300 w-full hover:border-indigo-400 focus:border-indigo-500 transition-colors transition-duration-200"
          placeholder="name@company.com"
        />
      </div>

      <div class="flex flex-column gap-2">
        <label for="password" class="text-sm font-semibold text-700">Password</label>
        <Password
          id="password"
          v-model="password"
          class="w-full"
          :feedback="false"
          inputClass="p-3 text-lg border-round-lg surface-50 border-300 w-full hover:border-indigo-400 focus:border-indigo-500 transition-colors transition-duration-200"
          toggleMask
          placeholder="Enter your password"
        />
      </div>

      <div class="flex align-items-center justify-content-between mt-1">
        <div class="flex align-items-center gap-3">
          <Checkbox id="remember" v-model="rememberMe" :binary="true" inputId="remember" />
          <label for="remember" class="text-600 text-sm">Remember me</label>
        </div>
        <a href="#" class="text-sm font-semibold text-indigo-500 no-underline hover:underline"
          >Forgot password?</a
        >
      </div>

      <Button
        label="Sign In"
        type="submit"
        class="w-full p-3 text-lg font-semibold border-round-lg shadow-2 bg-indigo-500 border-none hover:bg-indigo-600 transition-colors transition-duration-200 mt-2"
        @click="handleLogin"
      />
    </form>

    <template #footer>
      <div class="text-center text-600">
        Don't have an account?
        <RouterLink
          :to="{ name: 'signup' }"
          class="font-semibold text-indigo-500 no-underline hover:underline ml-1"
          >Sign Up</RouterLink
        >
      </div>
    </template>
  </AuthLayout>
</template>

<style scoped>
/* No custom CSS needed! */
</style>
