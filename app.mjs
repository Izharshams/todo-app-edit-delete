// let result = document.querySelector('.result');
// function todos(izhar) {
//     izhar.preventDefault()
//     console.log("enter button is running")

//     let userInput = document.querySelector('.userInput').value;
//     console.log(userInput)

//     result.innerHTML += `
//     <div>
//      <span  class="userValue">${userInput}</span> <button class="editBtn" onclick="editt(event)">Edit</buttton> <button class="deleteBtn" onclick="delet(event)">Delete</buttton>
//     </div>
//     `
// }

// function delet(event) {
//     event.target.parentNode.remove();
// }

// function editt(event) {

//     let userData = event.target.parentNode.querySelector('.userValue');
//     console.log('edit butto is runing', userData)
//     let editTex = prompt(userData);
//     userData.innerText = editTex

// }

let result = document.querySelector('.result');
function todos (izhar){
    izhar.preventDefault()
let userInput = document.querySelector('.userInput').value;
if(userInput == ''){
    alert('please enter value')
}
else{
    result.innerHTML += `
<div class="dynamic">
<span class="userValue"> ${userInput} </span> <button onclick="editBtn()">Edit</button>  <button onclick="delBtn(event)">Delete</button>
</div>
`
}
   document.querySelector('.userInput').value = '';
}

function editBtn(){
let userValue = document.querySelector('.userValue');
let peragraphedit = prompt(userValue);
if(peragraphedit){
    userValue.innerHTML= peragraphedit;
}
// is function mn mene sipmle basic kaam keya hy for example mene jo todos function mn edit kaa button banaya hy dynamic usko mene onclick laga kr editBtn ky naame sy function sy call kar deya hy or us funstion ky andar mene jo dynamic div hy usky child span jis kii class hy uservalue usko mene querySelector ky throw uthaya hy or phir usy ak variablr mn store kar deya hy us variable kaa name hy uservalue. ab ak or variable banaya hy peragraphedit ky naam sy or us mn prompt chala kar promptke andar uservalue daal deya hy taky user asaani sy edit kar saky jesy hii wo edit hoga to wo phir peragraphedit waly variable mn add hojai ga or mene phir us peragrapgedit waly variable ko uservalue waly variable mn innerhtaml kar ky output py show karwdeya hy
}


function delBtn(event){
    event.target.parentNode.remove();

    // is function mn mene event kii help sy is ky pory parent element ko remove ka method use kar ky remove kar deya hy  ab is ky parent mn jetnii data mojood hy wo sab remove yanii output sy hatt jai gii

}

