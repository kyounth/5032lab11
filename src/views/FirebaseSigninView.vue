<template>
  <div>
    <h2>Sign In</h2>
    <input v-model="email" placeholder="Email" />
    <input type="password" v-model="password" placeholder="Password" />
    <button @click="signin">Login</button>
    <p v-if="role">Role: {{ role }}</p >
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth'
import { getFirestore, doc, getDoc } from 'firebase/firestore'

const email = ref('')
const password = ref('')
const role = ref('')
const router = useRouter()
const auth = getAuth()
const db = getFirestore()

const signin = async () => {
  try {
    await signInWithEmailAndPassword(auth, email.value, password.value)
    const uid = auth.currentUser.uid
    console.log("✅ 登录成功，用户 UID：", uid)

    const userRef = doc(db, "users", uid)
    const userSnap = await getDoc(userRef)

    if (userSnap.exists()) {
      role.value = userSnap.data().role
      console.log("🎭 当前角色：", role.value)

      // 跳转到不同页面
      if (role.value === "admin") {
        router.push("/admin")
      } else if (role.value === "user") {
        router.push("/user")
      }
    } else {
      console.log(" 用户角色信息不存在")
    }
  } catch (err) {
    console.log(" 登录失败：", err.code)
  }
}
</script>