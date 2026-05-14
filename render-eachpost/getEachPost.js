import { comments } from './getComments.js'
const params = new URLSearchParams(location.search)
export const userId = params.get('userId')
export const id = params.get('id')
// Fetch Post
;(async () => {
  const request = await fetch(
    'https://jsonplaceholder.typicode.com/posts?userId=' + userId + '&id=' + id
  )
  const response = await request.json()
  const post = response[0]
  const title = post.title
  const body = post.body
  renderPost(userId, id, title, body)
  // await renderPost
})()

// Fetch Post Author
const author = (async () => {
  const req = await fetch(
    'https://jsonplaceholder.typicode.com/users?id=' + userId
  )
  const res = await req.json()
  const author = res[0]['name']
  return author
})()

// Render Post
async function renderPost (userId, id, title, body) {
  const div = document.createElement('div')
  div.setAttribute('class', 'container')
  const divAuthor = document.createElement('div')
  const headingAuthor = document.createElement('h1')
  const divTitle = document.createElement('div')
  const divBody = document.createElement('div')

  const divComments = document.createElement('div')
  const getcomment = await comments(id)

  const ul = document.createElement('ul')
  getcomment.forEach(element => {
    // let commentname = element['name']
    const li = document.createElement('li')
    let commenteach = element['body']
    li.textContent = element['body']
    // let commentemail = element['email']
    ul.appendChild(li)
  })

  console.log(divComments)
  const heading = document.createElement('h1')
  const comment = document.createElement('div')

  //Assign values to author, title and body
  headingAuthor.textContent = await author

  divTitle.textContent = title
  divBody.textContent = body

  //assign values

  //append child
  divAuthor.appendChild(headingAuthor)
  div.appendChild(divAuthor)

  div.appendChild(divTitle)
  div.appendChild(divBody)
  divComments.appendChild(ul)
  div.appendChild(divComments)

  // divComments.appendChild(comment);
  document.body.appendChild(div)
}
