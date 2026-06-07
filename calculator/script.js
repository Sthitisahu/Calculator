let display = document.querySelector('input[name = "display"]');
let button = document.querySelectorAll('input[type = "button"]');

button.forEach(button => {
    button.addEventListener("click", () => {
        let value = button.value

        if(value === "AC"){
            display.value = " ";
        }
        else if(value === "DE"){
            display.value = display.value.slice(0, -1);
        }
        else if(value === "="){
            try{
                display.value = eval(display.value);
            }
            catch{
                display.value = "error";
            }
        }
        else{
            display.value += value;
        }
    });
});