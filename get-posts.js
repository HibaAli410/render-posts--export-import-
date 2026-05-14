import { getPosts } from './fetch-posts.js'

export async function posts () {
  const posts = await getPosts()
  console.log(posts)
  return posts
}
