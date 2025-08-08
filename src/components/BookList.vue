<template>
  <div>
    <h2>Books with ISBN > 1000</h2>
    <ul v-if="books.length > 0">
      <li v-for="book in books" :key="book.id">
        <div>
          <strong>{{ book.name }}</strong> - ISBN: {{ book.isbn }}
        </div>
        <input v-model="book.newName" placeholder="New name..." />
        <button @click="updateBook(book)">Update</button>
        <button @click="deleteBook(book.id)">Delete</button>
      </li>
    </ul>
    <p v-else>No books found.</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import db from '../firebase/init.js'
import {
  collection,
  getDocs,
  query,
  where,
  doc,
  updateDoc,
  deleteDoc
} from 'firebase/firestore'

const books = ref([])

const fetchBooks = async () => {
  const q = query(collection(db, 'books'), where('isbn', '>', 1000))
  const querySnapshot = await getDocs(q)
  books.value = querySnapshot.docs.map(docSnap => ({
    id: docSnap.id,
    ...docSnap.data(),
    newName: docSnap.data().name
  }))
}

const updateBook = async (book) => {
  const bookRef = doc(db, 'books', book.id)
  await updateDoc(bookRef, { name: book.newName })
  alert('Book updated!')
  await fetchBooks()
}

const deleteBook = async (id) => {
  const bookRef = doc(db, 'books', id)
  await deleteDoc(bookRef)
  alert('Book deleted!')
  await fetchBooks()
}

onMounted(fetchBooks)
</script>
