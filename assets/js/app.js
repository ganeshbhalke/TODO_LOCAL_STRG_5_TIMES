

//====================================================================|| 1st Time ||=================================================================================

const cl = console.log;


const todoForm=document.getElementById('todoForm')
const todoItem=document.getElementById('todoItem')
const addTodoBtn=document.getElementById('addTodoBtn')
const updateTodoBtn=document.getElementById('updateTodoBtn')


let todoArr;
if(localStorage.getItem("todoArr")){
	todoArr=JSON.parse(localStorage.getItem('todoArr'))
}else{
	todoArr=[]
}
cl(todoArr)




const createLists=(arr)=>{
	result="";
	arr.forEach((todo)=>{
		result +=`<li class="list-group-item d-flex justify-content-between" id="${todo.todoId}">
		<strong>${todo.todoItem}</strong>
		<div>
		 <i class="fa-solid fa-pen-to-square fa-1x text-success mr-2" onclick="onEdit(this)"></i>
		 <i class="fa-solid fa-trash fa-1x text-danger" onclick="onRemove(this)" ></i>
		</div>
		</li>
		`;
	});
	todoList.innerHTML=result;
}
createLists(todoArr)



function onRemove(ele){
	let REMOVE_ID=ele.closest('li');
	cl(REMOVE_ID)
	let conformation=confirm(`Are sure Remove This todoItem with id="${REMOVE_ID}"`)
	
	if(conformation){
		
		let ganaindex=todoArr.findIndex(n =>n.todoId === REMOVE_ID)
		cl(ganaindex)
		
		todoArr.splice(ganaindex,1)
		ele.closest('li').remove()
		
		Swal.fire({
		title:"Thank You Removed Successfully!!",
		icon:"success",
		timer:1500
		
	})
		
	}
}

let EDIT_ID="";
function onEdit(ele){
	EDIT_ID=ele.closest('li').id
	cl(EDIT_ID)
	
	let gana=todoArr.find(t =>{
		return t.todoId === EDIT_ID
	})
	
	todoItem.value=EDIT_ID.todoItem;
	todoItem.value=gana.todoItem;
	
	localStorage.setItem('EDIT_ID',EDIT_ID)
	
	addTodoBtn.classList.add('d-none')
	updateTodoBtn.classList.remove('d-none')
	
}


function onTodoUpdate(eve){
	let UPDATE_ID=localStorage.getItem("EDIT_ID")
	cl("UPDATE_ID",UPDATE_ID)
	
	let UPDATE_OBJ={
		todoItem:todoItem.value,
		todoId:UPDATE_ID
	}
	
	let getIndex=todoArr.findIndex(t => t.todoId === UPDATE_ID)
	cl(getIndex)
	
	todoArr[getIndex]=UPDATE_OBJ
	
	localStorage.setItem("todoArr",JSON.stringify(todoArr));
	
	
	let li=document.getElementById(UPDATE_ID);
	li.firstElementChild.innerText=UPDATE_OBJ.todoItem;
	
	addTodoBtn.classList.remove('d-none')
	updateTodoBtn.classList.add('d-none')
	
	Swal.fire({
		title:"UPDATED TODO  Successfully!!",
		icon:"success",
		timer:1500
		
	})
	todoForm.reset()
	
}


function onEveSub(eve){
	eve.preventDefault()
	// cl(eve)
	
	
	let todoobj={
		todoItem:todoItem.value,
		todoId:Date.now().toString()
	}
	
	todoForm.reset()
	
	todoArr.push(todoobj)
	
	localStorage.setItem("todoArr",JSON.stringify(todoArr));
	
	let li=document.createElement('li')
	li.id=todoobj.todoId
	li.className=`list-group-item d-flex justify-content-between`
	
	li.innerHTML=`
	<strong>${todoobj.todoItem}</strong>
	<div>
	 <i class="fa-solid fa-pen-to-square fa-1x text-success mr-2" onclick="onEdit(this)"></i>
		 <i class="fa-solid fa-trash fa-1x text-danger" onclick="onRemove(this)" ></i>
	</div>
	`;
	
	todoList.append(li)
	
	Swal.fire({
		title:"New todoItem Added Successfully!!",
		icon:"success",
		timer:1500
		
	})
}

updateTodoBtn.addEventListener('click',onTodoUpdate)
todoForm.addEventListener('submit',onEveSub)





//====================================================================|| 2nd Time ||=================================================================================


// const cl = console.log;


// const todoForm=document.getElementById('todoForm')
// const todoItem=document.getElementById('todoItem')
// const addTodoBtn=document.getElementById('addTodoBtn')
// const updateTodoBtn=document.getElementById('updateTodoBtn')


// let todoArr;
// if(localStorage.getItem("todoArr")){
	// todoArr=JSON.parse(localStorage.getItem('todoArr'))
// }else{
	// todoArr=[]
// }
// cl(todoArr)




// const createLists=(arr)=>{
	// result="";
	// arr.forEach((todo)=>{
		// result +=`<li class="list-group-item d-flex justify-content-between" id="${todo.todoId}">
		// <strong>${todo.todoItem}</strong>
		// <div>
		 // <i class="fa-solid fa-pen-to-square fa-1x text-success mr-2" onclick="onEdit(this)"></i>
		 // <i class="fa-solid fa-trash fa-1x text-danger" onclick="onRemove(this)" ></i>
		// </div>
		// </li>
		// `;
	// });
	// todoList.innerHTML=result;
// }
// createLists(todoArr)



// function onRemove(ele){
	// let REMOVE_ID=ele.closest('li');
	// cl(REMOVE_ID)
	// let conformation=confirm(`Are sure Remove This todoItem with id="${REMOVE_ID}"`)
	
	// if(conformation){
		
		// let ganaindex=todoArr.findIndex(n =>n.todoId === REMOVE_ID)
		// cl(ganaindex)
		
		// todoArr.splice(ganaindex,1)
		// ele.closest('li').remove()
		
		// Swal.fire({
		// title:"Thank You Removed Successfully!!",
		// icon:"success",
		// timer:1500
		
	// })
		
	// }
// }

// let EDIT_ID="";
// function onEdit(ele){
	// EDIT_ID=ele.closest('li').id
	// cl(EDIT_ID)
	
	// let gana=todoArr.find(t =>{
		// return t.todoId === EDIT_ID
	// })
	
	// todoItem.value=EDIT_ID.todoItem;
	// todoItem.value=gana.todoItem;
	
	// localStorage.setItem('EDIT_ID',EDIT_ID)
	
	// addTodoBtn.classList.add('d-none')
	// updateTodoBtn.classList.remove('d-none')
	
// }


// function onTodoUpdate(eve){
	// let UPDATE_ID=localStorage.getItem("EDIT_ID")
	// cl("UPDATE_ID",UPDATE_ID)
	
	// let UPDATE_OBJ={
		// todoItem:todoItem.value,
		// todoId:UPDATE_ID
	// }
	
	// let getIndex=todoArr.findIndex(t => t.todoId === UPDATE_ID)
	// cl(getIndex)
	
	// todoArr[getIndex]=UPDATE_OBJ
	
	// localStorage.setItem("todoArr",JSON.stringify(todoArr));
	
	
	// let li=document.getElementById(UPDATE_ID);
	// li.firstElementChild.innerText=UPDATE_OBJ.todoItem;
	
	// addTodoBtn.classList.remove('d-none')
	// updateTodoBtn.classList.add('d-none')
	
	// Swal.fire({
		// title:"UPDATED TODO  Successfully!!",
		// icon:"success",
		// timer:1500
		
	// })
	// todoForm.reset()
	
// }


// function onEveSub(eve){
	// eve.preventDefault()
	// cl(eve)
	
	
	// let todoobj={
		// todoItem:todoItem.value,
		// todoId:Date.now().toString()
	// }
	
	// todoForm.reset()
	
	// todoArr.push(todoobj)
	
	// localStorage.setItem("todoArr",JSON.stringify(todoArr));
	
	// let li=document.createElement('li')
	// li.id=todoobj.todoId
	// li.className=`list-group-item d-flex justify-content-between`
	
	// li.innerHTML=`
	// <strong>${todoobj.todoItem}</strong>
	// <div>
	 // <i class="fa-solid fa-pen-to-square fa-1x text-success mr-2" onclick="onEdit(this)"></i>
		 // <i class="fa-solid fa-trash fa-1x text-danger" onclick="onRemove(this)" ></i>
	// </div>
	// `;
	
	// todoList.append(li)
	
	// Swal.fire({
		// title:"New todoItem Added Successfully!!",
		// icon:"success",
		// timer:1500
		
	// })
// }

// updateTodoBtn.addEventListener('click',onTodoUpdate)
// todoForm.addEventListener('submit',onEveSub)


//====================================================================|| 3rd Time ||=================================================================================


// const cl = console.log;


// const todoForm=document.getElementById('todoForm')
// const todoItem=document.getElementById('todoItem')
// const addTodoBtn=document.getElementById('addTodoBtn')
// const updateTodoBtn=document.getElementById('updateTodoBtn')


// let todoArr;
// if(localStorage.getItem("todoArr")){
	// todoArr=JSON.parse(localStorage.getItem('todoArr'))
// }else{
	// todoArr=[]
// }
// cl(todoArr)




// const createLists=(arr)=>{
	// result="";
	// arr.forEach((todo)=>{
		// result +=`<li class="list-group-item d-flex justify-content-between" id="${todo.todoId}">
		// <strong>${todo.todoItem}</strong>
		// <div>
		 // <i class="fa-solid fa-pen-to-square fa-1x text-success mr-2" onclick="onEdit(this)"></i>
		 // <i class="fa-solid fa-trash fa-1x text-danger" onclick="onRemove(this)" ></i>
		// </div>
		// </li>
		// `;
	// });
	// todoList.innerHTML=result;
// }
// createLists(todoArr)



// function onRemove(ele){
	// let REMOVE_ID=ele.closest('li');
	// cl(REMOVE_ID)
	// let conformation=confirm(`Are sure Remove This todoItem with id="${REMOVE_ID}"`)
	
	// if(conformation){
		
		// let ganaindex=todoArr.findIndex(n =>n.todoId === REMOVE_ID)
		// cl(ganaindex)
		
		// todoArr.splice(ganaindex,1)
		// ele.closest('li').remove()
		
		// Swal.fire({
		// title:"Thank You Removed Successfully!!",
		// icon:"success",
		// timer:1500
		
	// })
		
	// }
// }

// let EDIT_ID="";
// function onEdit(ele){
	// EDIT_ID=ele.closest('li').id
	// cl(EDIT_ID)
	
	// let gana=todoArr.find(t =>{
		// return t.todoId === EDIT_ID
	// })
	
	// todoItem.value=EDIT_ID.todoItem;
	// todoItem.value=gana.todoItem;
	
	// localStorage.setItem('EDIT_ID',EDIT_ID)
	
	// addTodoBtn.classList.add('d-none')
	// updateTodoBtn.classList.remove('d-none')
	
// }


// function onTodoUpdate(eve){
	// let UPDATE_ID=localStorage.getItem("EDIT_ID")
	// cl("UPDATE_ID",UPDATE_ID)
	
	// let UPDATE_OBJ={
		// todoItem:todoItem.value,
		// todoId:UPDATE_ID
	// }
	
	// let getIndex=todoArr.findIndex(t => t.todoId === UPDATE_ID)
	// cl(getIndex)
	
	// todoArr[getIndex]=UPDATE_OBJ
	
	// localStorage.setItem("todoArr",JSON.stringify(todoArr));
	
	
	// let li=document.getElementById(UPDATE_ID);
	// li.firstElementChild.innerText=UPDATE_OBJ.todoItem;
	
	// addTodoBtn.classList.remove('d-none')
	// updateTodoBtn.classList.add('d-none')
	
	// Swal.fire({
		// title:"UPDATED TODO  Successfully!!",
		// icon:"success",
		// timer:1500
		
	// })
	// todoForm.reset()
	
// }


// function onEveSub(eve){
	// eve.preventDefault()
	// cl(eve)
	
	
	// let todoobj={
		// todoItem:todoItem.value,
		// todoId:Date.now().toString()
	// }
	
	// todoForm.reset()
	
	// todoArr.push(todoobj)
	
	// localStorage.setItem("todoArr",JSON.stringify(todoArr));
	
	// let li=document.createElement('li')
	// li.id=todoobj.todoId
	// li.className=`list-group-item d-flex justify-content-between`
	
	// li.innerHTML=`
	// <strong>${todoobj.todoItem}</strong>
	// <div>
	 // <i class="fa-solid fa-pen-to-square fa-1x text-success mr-2" onclick="onEdit(this)"></i>
		 // <i class="fa-solid fa-trash fa-1x text-danger" onclick="onRemove(this)" ></i>
	// </div>
	// `;
	
	// todoList.append(li)
	
	// Swal.fire({
		// title:"New todoItem Added Successfully!!",
		// icon:"success",
		// timer:1500
		
	// })
// }

// updateTodoBtn.addEventListener('click',onTodoUpdate)
// todoForm.addEventListener('submit',onEveSub)


//====================================================================|| 4th Time ||=================================================================================



// const cl = console.log;


// const todoForm=document.getElementById('todoForm')
// const todoItem=document.getElementById('todoItem')
// const addTodoBtn=document.getElementById('addTodoBtn')
// const updateTodoBtn=document.getElementById('updateTodoBtn')


// let todoArr;
// if(localStorage.getItem("todoArr")){
	// todoArr=JSON.parse(localStorage.getItem('todoArr'))
// }else{
	// todoArr=[]
// }
// cl(todoArr)




// const createLists=(arr)=>{
	// result="";
	// arr.forEach((todo)=>{
		// result +=`<li class="list-group-item d-flex justify-content-between" id="${todo.todoId}">
		// <strong>${todo.todoItem}</strong>
		// <div>
		 // <i class="fa-solid fa-pen-to-square fa-1x text-success mr-2" onclick="onEdit(this)"></i>
		 // <i class="fa-solid fa-trash fa-1x text-danger" onclick="onRemove(this)" ></i>
		// </div>
		// </li>
		// `;
	// });
	// todoList.innerHTML=result;
// }
// createLists(todoArr)



// function onRemove(ele){
	// let REMOVE_ID=ele.closest('li');
	// cl(REMOVE_ID)
	// let conformation=confirm(`Are sure Remove This todoItem with id="${REMOVE_ID}"`)
	
	// if(conformation){
		
		// let ganaindex=todoArr.findIndex(n =>n.todoId === REMOVE_ID)
		// cl(ganaindex)
		
		// todoArr.splice(ganaindex,1)
		// ele.closest('li').remove()
		
		// Swal.fire({
		// title:"Thank You Removed Successfully!!",
		// icon:"success",
		// timer:1500
		
	// })
		
	// }
// }

// let EDIT_ID="";
// function onEdit(ele){
	// EDIT_ID=ele.closest('li').id
	// cl(EDIT_ID)
	
	// let gana=todoArr.find(t =>{
		// return t.todoId === EDIT_ID
	// })
	
	// todoItem.value=EDIT_ID.todoItem;
	// todoItem.value=gana.todoItem;
	
	// localStorage.setItem('EDIT_ID',EDIT_ID)
	
	// addTodoBtn.classList.add('d-none')
	// updateTodoBtn.classList.remove('d-none')
	
// }


// function onTodoUpdate(eve){
	// let UPDATE_ID=localStorage.getItem("EDIT_ID")
	// cl("UPDATE_ID",UPDATE_ID)
	
	// let UPDATE_OBJ={
		// todoItem:todoItem.value,
		// todoId:UPDATE_ID
	// }
	
	// let getIndex=todoArr.findIndex(t => t.todoId === UPDATE_ID)
	// cl(getIndex)
	
	// todoArr[getIndex]=UPDATE_OBJ
	
	// localStorage.setItem("todoArr",JSON.stringify(todoArr));
	
	
	// let li=document.getElementById(UPDATE_ID);
	// li.firstElementChild.innerText=UPDATE_OBJ.todoItem;
	
	// addTodoBtn.classList.remove('d-none')
	// updateTodoBtn.classList.add('d-none')
	
	// Swal.fire({
		// title:"UPDATED TODO  Successfully!!",
		// icon:"success",
		// timer:1500
		
	// })
	// todoForm.reset()
	
// }


// function onEveSub(eve){
	// eve.preventDefault()
	// cl(eve)
	
	
	// let todoobj={
		// todoItem:todoItem.value,
		// todoId:Date.now().toString()
	// }
	
	// todoForm.reset()
	
	// todoArr.push(todoobj)
	
	// localStorage.setItem("todoArr",JSON.stringify(todoArr));
	
	// let li=document.createElement('li')
	// li.id=todoobj.todoId
	// li.className=`list-group-item d-flex justify-content-between`
	
	// li.innerHTML=`
	// <strong>${todoobj.todoItem}</strong>
	// <div>
	 // <i class="fa-solid fa-pen-to-square fa-1x text-success mr-2" onclick="onEdit(this)"></i>
		 // <i class="fa-solid fa-trash fa-1x text-danger" onclick="onRemove(this)" ></i>
	// </div>
	// `;
	
	// todoList.append(li)
	
	// Swal.fire({
		// title:"New todoItem Added Successfully!!",
		// icon:"success",
		// timer:1500
		
	// })
// }

// updateTodoBtn.addEventListener('click',onTodoUpdate)
// todoForm.addEventListener('submit',onEveSub)



//====================================================================|| 5th Time ||=================================================================================




// const cl = console.log;


// const todoForm=document.getElementById('todoForm')
// const todoItem=document.getElementById('todoItem')
// const addTodoBtn=document.getElementById('addTodoBtn')
// const updateTodoBtn=document.getElementById('updateTodoBtn')


// let todoArr;
// if(localStorage.getItem("todoArr")){
	// todoArr=JSON.parse(localStorage.getItem('todoArr'))
// }else{
	// todoArr=[]
// }
// cl(todoArr)




// const createLists=(arr)=>{
	// result="";
	// arr.forEach((todo)=>{
		// result +=`<li class="list-group-item d-flex justify-content-between" id="${todo.todoId}">
		// <strong>${todo.todoItem}</strong>
		// <div>
		 // <i class="fa-solid fa-pen-to-square fa-1x text-success mr-2" onclick="onEdit(this)"></i>
		 // <i class="fa-solid fa-trash fa-1x text-danger" onclick="onRemove(this)" ></i>
		// </div>
		// </li>
		// `;
	// });
	// todoList.innerHTML=result;
// }
// createLists(todoArr)



// function onRemove(ele){
	// let REMOVE_ID=ele.closest('li');
	// cl(REMOVE_ID)
	// let conformation=confirm(`Are sure Remove This todoItem with id="${REMOVE_ID}"`)
	
	// if(conformation){
		
		// let ganaindex=todoArr.findIndex(n =>n.todoId === REMOVE_ID)
		// cl(ganaindex)
		
		// todoArr.splice(ganaindex,1)
		// ele.closest('li').remove()
		
		// Swal.fire({
		// title:"Thank You Removed Successfully!!",
		// icon:"success",
		// timer:1500
		
	// })
		
	// }
// }

// let EDIT_ID="";
// function onEdit(ele){
	// EDIT_ID=ele.closest('li').id
	// cl(EDIT_ID)
	
	// let gana=todoArr.find(t =>{
		// return t.todoId === EDIT_ID
	// })
	
	// todoItem.value=EDIT_ID.todoItem;
	// todoItem.value=gana.todoItem;
	
	// localStorage.setItem('EDIT_ID',EDIT_ID)
	
	// addTodoBtn.classList.add('d-none')
	// updateTodoBtn.classList.remove('d-none')
	
// }


// function onTodoUpdate(eve){
	// let UPDATE_ID=localStorage.getItem("EDIT_ID")
	// cl("UPDATE_ID",UPDATE_ID)
	
	// let UPDATE_OBJ={
		// todoItem:todoItem.value,
		// todoId:UPDATE_ID
	// }
	
	// let getIndex=todoArr.findIndex(t => t.todoId === UPDATE_ID)
	// cl(getIndex)
	
	// todoArr[getIndex]=UPDATE_OBJ
	
	// localStorage.setItem("todoArr",JSON.stringify(todoArr));
	
	
	// let li=document.getElementById(UPDATE_ID);
	// li.firstElementChild.innerText=UPDATE_OBJ.todoItem;
	
	// addTodoBtn.classList.remove('d-none')
	// updateTodoBtn.classList.add('d-none')
	
	// Swal.fire({
		// title:"UPDATED TODO  Successfully!!",
		// icon:"success",
		// timer:1500
		
	// })
	// todoForm.reset()
	
// }


// function onEveSub(eve){
	// eve.preventDefault()
	// cl(eve)
	
	
	// let todoobj={
		// todoItem:todoItem.value,
		// todoId:Date.now().toString()
	// }
	
	// todoForm.reset()
	
	// todoArr.push(todoobj)
	
	// localStorage.setItem("todoArr",JSON.stringify(todoArr));
	
	// let li=document.createElement('li')
	// li.id=todoobj.todoId
	// li.className=`list-group-item d-flex justify-content-between`
	
	// li.innerHTML=`
	// <strong>${todoobj.todoItem}</strong>
	// <div>
	 // <i class="fa-solid fa-pen-to-square fa-1x text-success mr-2" onclick="onEdit(this)"></i>
		 // <i class="fa-solid fa-trash fa-1x text-danger" onclick="onRemove(this)" ></i>
	// </div>
	// `;
	
	// todoList.append(li)
	
	// Swal.fire({
		// title:"New todoItem Added Successfully!!",
		// icon:"success",
		// timer:1500
		
	// })
// }

// updateTodoBtn.addEventListener('click',onTodoUpdate)
// todoForm.addEventListener('submit',onEveSub)


































