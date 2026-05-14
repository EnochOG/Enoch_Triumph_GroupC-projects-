 

const emailInput = document.getElementById("email");
const subscribeBtn= document.getElementById("subscribeBtn");

subscribeBtn.addEventListener("click", function () {

    const emailValue = emailInput.value.trim();

    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(validEmail.test(emailValue)){
        
        
         // Save email
        localStorage.setItem("subscriberEmail", emailValue);

        // Go to success page
        window.location.href = "success.html";

    }

    else{

        // Show invalid error
        email.classList.add("invalid");

        errorText.style.display = "block";
    }

});

     // Remove error immediately user starts typing again
emailInput.addEventListener("input", function () {
       errorText.style.display = "none";
    
     // Remove error style
         
       email.classList.remove("invalid");
});


