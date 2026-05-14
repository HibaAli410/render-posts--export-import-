import { id } from './getEachPost.js'
export async function comments (postId) {
  try {
    const request = await fetch(
      'https://jsonplaceholder.typicode.com/comments?postId=' + id
    )
    const data = await request.json()
    return data
  } catch (error) {
    console.log('Error is : ', error)
  }
}
