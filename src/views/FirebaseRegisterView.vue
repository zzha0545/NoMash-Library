<template>
  <div class="container">
    <h1>Create an Account</h1>
    <p><input type="text" placeholder="Email" v-model="email"/></p>
    <p><input type="password" placeholder="Password" v-model="password" /></p>
    <p v-if="errorMessage" class="error-message">{{ errorMessage }}</p>
    <p><button @click="register">Save to Firebase</button></p>
    <p class="text-center">
      Already have an account? 
      <router-link to="/FireLogin">Login here</router-link>
    </p>
  </div>
</template>

<script setup>
import { ref } from "vue"
import {getAuth, createUserWithEmailAndPassword} from "firebase/auth"
import {useRouter} from "vue-router"

const email = ref("")
const password = ref("")
const router = useRouter()
const auth = getAuth()
const errorMessage = ref("")

const register = () => {
  if (!email.value || !password.value) {
    errorMessage.value = "Please fill in all fields"
    return
  }
  errorMessage.value = ""
  createUserWithEmailAndPassword(auth, email.value, password.value)
    .then(() => {
      console.log("Firebase Register Successful!")
      alert("Registration successful! Please log in.")
      router.push("/FireLogin")
    }).catch((error) => {
      console.log(error.code)
      errorMessage.value = error.message
    })
};
</script>

<style scoped>
.container {
  max-width: 400px;
  margin: 0 auto;
  padding: 20px;
}

input {
  width: 100%;
  padding: 8px;
  margin: 8px 0;
  border: 1px solid #ddd;
  border-radius: 4px;
}

button {
  background-color: #4CAF50;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:hover {
  background-color: #45a049;
}

h1 {
  text-align: center;
  color: #333;
}

.error-message {
  color: #dc3545;
  text-align: center;
  margin-top: 10px;
}

.text-center {
  text-align: center;
  margin-top: 1rem;
}

a {
  color: #4CAF50;
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
}
</style>
