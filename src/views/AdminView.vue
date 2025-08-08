<template>
  <div>
    <h2> Welcome, Admin!</h2>
    <button @click="logout">Logout</button>
  </div>
</template>

<script setup>
import { getAuth, signOut } from 'firebase/auth'

const logout = () => {
  const auth = getAuth()
  signOut(auth).then(() => {
    console.log("✅ 已登出")
    console.log("当前用户：", auth.currentUser) 
  })
}
</script>