<template>
  <div class="form-container">
    <div class="content-box">
      <h1>Add Book</h1>
      <form @submit.prevent="addBook">
        <div class="form-group mb-3">
          <label for="isbn" class="form-label">ISBN:</label>
          <input type="text" v-model="isbn" id="isbn" class="form-control" required />
        </div>
        <div class="form-group mb-3">
          <label for="name" class="form-label">Name:</label>
          <input type="text" v-model="name" id="name" class="form-control" required />
        </div>
        <button type="submit" class="btn btn-primary">Add Book</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { collection, addDoc } from 'firebase/firestore'
import db from '../firebase/init.js'

const isbn = ref('')
const name = ref('')

const addBook = async () => {
  try {
    const isbnNumber = Number(isbn.value)
    if (isNaN(isbnNumber)) {
      alert('ISBN must be a valid number')
      return
    }

    await addDoc(collection(db, 'books'), {
      isbn: isbnNumber,
      name: name.value
    })
    
    isbn.value = ''
    name.value = ''
    alert('Book added successfully!')
  } catch (error) {
    console.error('Error adding book: ', error)
  }
}
</script>

<style scoped>
.form-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80vh;
  padding: 20px;
}

.content-box {
  width: 100%;
  max-width: 600px;
  padding: 2rem;
  background-color: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

h1 {
  text-align: center;
  color: #333;
  margin-bottom: 2rem;
}

.btn-primary {
  width: 100%;
  margin-top: 1rem;
}

input:invalid {
  border-color: #dc3545;
}

input:valid {
  border-color: #198754;
}
</style>
