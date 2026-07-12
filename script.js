const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.textContent;

        switch(value){

            case "C":
                display.value = "";
                break;

            case "⌫":
                display.value = display.value.slice(0,-1);
                break;

            case "=":

                try{

                    if(display.value===""){
                        return;
                    }

                    display.value = eval(display.value);

                }

                catch{

                    display.value="Error";
                }

                break;

            default:

                display.value += value;
        }

    });

});

document.addEventListener("keydown",(e)=>{

    const key=e.key;

    if((key>='0' && key<='9') ||
        ['+','-','*','/','.','%'].includes(key))
    {
        display.value+=key;
    }

    else if(key==="Enter"){

        try{

            display.value=eval(display.value);

        }

        catch{

            display.value="Error";
        }

    }

    else if(key==="Backspace"){

        display.value=display.value.slice(0,-1);

    }

    else if(key==="Escape"){

        display.value="";
    }

});