import { checkFirstName } from "./logic"


const form = document.querySelector(`#formulaire`)
const nameField = document.querySelector(`#Votre_nom`)
const mailField = document.querySelector(`#Email`)
const questionField = document.querySelector(`#Votre_question`)








form.addEventListener(`submit`, (event) =>{
    event.preventDefault()
})

form.addEventListener(`submit`, (event) =>{
    event.preventDefault()
    const message = checkFirstName(nameField.value)
    error.textContent = message;
    
})