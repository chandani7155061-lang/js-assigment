        let a = Number(prompt("Enter first number:"));
        let b = Number(prompt("Enter second number:"));
        let op = prompt("Enter operator (+,-,*,/):");

        if(op=="+"){
            message=`Sum of ${a} and ${b} is ${a+b}`
        }

        else if(op=="-"){
            message=`Difference of ${a} and ${b} is ${a-b}`
        }

        else if(op=="*"){
            message=`Multiplication of ${a} and ${b} is ${a*b}`
        }
        
        else if(op=="/"){
            message=`Quotient of ${a} and ${b} is ${a/b}`
        }

        else{
            message="Invalid Operator"
        }

        let output=document.getElementById("p");

        output.innerText=`${message}`                   
