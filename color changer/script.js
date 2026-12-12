const buttons = document.querySelectorAll('.button');
const body = document.querySelector('body');

buttons.forEach(function(button){
    button.addEventListener('click' , function(e){
        if(e.target.id === "Pink"){
            body.style.backgroundColor = "#F8C8DC";
        }
         if(e.target.id === "Yellow"){
            body.style.backgroundColor = "#FFF2B2";
        }
         if(e.target.id === "Green"){
            body.style.backgroundColor =  "#B7E4C7";
        }
         if(e.target.id === "Lavender"){
            body.style.backgroundColor = "#DCC6E0";
        }
    });

});