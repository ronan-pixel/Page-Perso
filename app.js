import { checkFirstName } from "./logic"

const projects = [
    {},
    {},
    {},
]

const form = document.querySelector(`#formulaire`)
const nameField = document.querySelector(`#Votre_nom`)
const error = document.querySelector(`#erreur`)
const list = document.querySelector(`#liste`)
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