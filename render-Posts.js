import { post } from './post.js'
const postdiv = document.createElement('div')
document.getElementById('container').appendChild(postdiv)

// loop
const eachpost = post.forEach(item => {
  let link = document.createElement('a')
  let id = item.id
  let userId = item.userId
  link.setAttribute(
    'href',
    './render-eachpost/getEachPost.html?userId=' + userId + '&id=' + id
  )
  let itemdiv = document.createElement('div')

  //swapy
  let slotid = 'slot-' + id
  let itemid = 'item-' + id
  itemdiv.setAttribute('class', slotid)

  let itemspan = document.createElement('span')
  itemspan.setAttribute('class', itemid)

  itemspan.textContent = item.title
  itemdiv.appendChild(link)
  link.appendChild(itemspan)
  postdiv.appendChild(itemdiv)
})
export { eachpost }
