export async function getPosts () {
  try {
    const request = await fetch('https://jsonplaceholder.typicode.com/posts')
    const response = await request.json()
    const posts = response.slice(0, 20)
    return posts
  } catch (error) {
    console.log('Error is : ', error)
  }
}
