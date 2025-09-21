/* function sum(a: number , b : number) : number{
    return a+b;
}
function runafter1s(fn:()=> void) {
    setTimeout(fn , 1000);
};
 runafter1s(()=>{
   console.log("Hi there");
}) */
// this is comment
/* function Islegal(age : number) : string{
    if(age>18){
        return "valid";
    }
    else{
        return "invalid"
    }
}
console.log(Islegal(45)); */
// Define the type first
interface User{
    name: string;
    age: number;
};

// Function using the type
function check(user: User) {
    if (user.age < 18) {
        console.log("Invalid");
    } else {
        console.log("Valid");
    }
}

// Call the function
check({ name: "Niraj", age: 20 });
