function validatePincode(){

    let pincode = document.getElementById("pincode").value;

    if(pincode === ""){
        alert("Please enter your pincode");
        return false;
    }

    if(pincode.length !== 6 || isNaN(pincode)){
        alert("Please enter a valid 6 digit pincode");
        return false;
    }

    alert("Delivery available in your area!");
}
function validateEmail(){

    let email = document.getElementById("email").value;

    let pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if(email === ""){
        alert("Please enter email address");
        return false;
    }

    if(!email.match(pattern)){
        alert("Please enter valid email address");
        return false;
    }

    alert("Subscribed Successfully!");
}