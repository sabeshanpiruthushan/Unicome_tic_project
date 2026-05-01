function createGreeting(firstName,lastName) {

   return "Hello,"+ firstName + " " + lastName+"! Welcome back.";

}
function shout(message){
    return message.toUpperCase()
}

 let loudGreeting = shout( createGreeting("John", "Doe") );
 console.log(loudGreeting);


