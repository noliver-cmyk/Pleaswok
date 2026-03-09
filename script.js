let peer
let conn
let username=""

function createRoom(){

username=document.getElementById("username").value
let room=document.getElementById("room").value

peer=new Peer(room)

peer.on("open",id=>{

document.getElementById("status").textContent="Room created: "+room
startChat()

})

peer.on("connection",connection=>{

conn=connection
setupConnection()

})

}

function joinRoom(){

username=document.getElementById("username").value
let room=document.getElementById("room").value

peer=new Peer()

peer.on("open",id=>{

conn=peer.connect(room)
setupConnection()

})

}

function setupConnection(){

startChat()

conn.on("data",data=>{

display(data)

})

}

function startChat(){

document.getElementById("chat").style.display="block"

}

function sendMsg(){

let text=document.getElementById("msg").value

let message=username+": "+text

conn.send(message)

display(message)

document.getElementById("msg").value=""

}

function display(text){

let div=document.createElement("div")

div.className="message"

div.textContent=text

document.getElementById("messages").appendChild(div)

jbj}