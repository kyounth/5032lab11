<template>
  <div class="container">
    <h1>Add Book</h1>
    <form @submit.prevent="addBook">
      <div>
        <label for="isbn">ISBN:</label>
        <input type="text" v-model="isbn" id="isbn" required />
      </div>
      <div>
        <label for="name">Name:</label>
        <input type="text" v-model="name" id="name" required />
      </div>
      <button type="submit">Add Book</button>
    </form>

    <!-- 图书列表组件 -->
    <BookList />
  </div>
</template>

<script>
import { ref } from 'vue'
import db from '../firebase/init.js'
import { collection, addDoc } from 'firebase/firestore'
import BookList from '../components/BookList.vue'

export default {
  setup() {
    const isbn = ref('')
    const name = ref('')

    const addBook = async () => {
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
    }

    return {
      isbn,
      name,
      addBook
    }
  },
  components: {
    BookList
  }
}
</script>

<style scoped>
.container {
  max-width: 400px;
  margin: auto;
  padding: 20px;
}

input {
  width: 100%;
  margin-bottom: 10px;
  padding: 8px;
}
</style>
