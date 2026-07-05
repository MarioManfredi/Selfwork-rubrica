
// Wrapper
let wrapperCard = document.querySelector('#wrapperCard');
// Buttons
let checkList = document.querySelector('#checkList');
let addContact = document.querySelector('#addContact');
let deleteContact = document.querySelector('#deleteContact');
let changeContact = document.querySelector('#changeContact');
let user = document.querySelector('#user');
let changeNumber = document.querySelector('#changeNumber');
// insert
let addUser = document.querySelector('#addUser');
let addNumber = document.querySelector('#addNumber');
// check
let check = false;

let rubrica = {
    
    contatti : [
        {nome : 'Marco', telefono : 1111111111},
        {nome : 'Matteo', telefono : 2222222222},
        {nome : 'Luigi', telefono : 3333333333},
    ],
    
    mostra_contatti : function(){
        
        wrapperCard.innerHTML = '';
        this.contatti.forEach( (contatto)=>{
            let div = document.createElement('div');
            div.classList.add('card-custom');
            div.innerHTML = `
                <p class="lead">${contatto.nome}</p>
                <p>${contatto.telefono}</p>
            `;
            wrapperCard.appendChild(div);
        });
    },
    
    nascondiContatti : function(){
        rubrica.mostra_contatti();
        checkList.innerHTML = 'Nascondi Contatti';
        check = true;
    },
    
    aggiungi_contatto : function(newNome, newTelefono){
        
        let newContatto = {nome : newNome, telefono : newTelefono};
        
        if(addUser.value && addNumber.value){
            this.contatti.push(newContatto);
            rubrica.nascondiContatti();
        }
    },
    
    rimuovi_contatto : function(deleteNome){
        
        let nomeCheck = this.contatti.find( (contatto)=> contatto.nome == deleteNome);
        let index = this.contatti.indexOf(nomeCheck);
        if(index >= 0){
            this.contatti.splice(index, 1);
            rubrica.nascondiContatti();
        }
    },
    
    modifica_contatto : function(nome, newNumber){
        this.contatti.forEach( (contatto)=>{
            if(contatto.nome == nome && newNumber){
                if(newNumber.length == 10){
                    contatto.telefono = newNumber;
                    rubrica.nascondiContatti();
                }
            }
        });
    }
};

checkList.addEventListener('click', ()=>{
    
    if(check == false){
        rubrica.mostra_contatti();
        checkList.innerHTML = 'Nascondi Contatti';
        check = true;
        
    }else{
        wrapperCard.innerHTML = '';
        checkList.innerHTML = 'Mostra Contatti';
        check = false;
    }
});

addContact.addEventListener('click', ()=>{
    
    rubrica.aggiungi_contatto(addUser.value, addNumber.value);
    addUser.value = '';
    addNumber.value = '';
    
});

deleteContact.addEventListener('click', ()=>{
    
    rubrica.rimuovi_contatto(addUser.value);
    addUser.value = '';
    addNumber.value = '';
});

changeContact.addEventListener('click', ()=>{
    
    rubrica.modifica_contatto(user.value, changeNumber.value);
    user.value = '';
    changeNumber.value = '';
});