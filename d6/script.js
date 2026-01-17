function handle_submit(){
    let firstname_field=document.getElementById('firstname');
    let firstname_value=firstname_field.value;
    let lastname_field=document.getElementById('lastname');
    let lastname_value=lastname_field.value;
    let email_field=document.getElementById('email');
    let email_val=email_field.value;
    let phone_field=document.getElementById('phone');
    let phone_val=phone_field.value;

    const pattern = /^\d{10}$/;
    const isValid = pattern.test(phone_val);
    
    let error_color="red";
    let verified_color="green";
    let firstname_text="Please enter your first name";
    let email_text="Please enter your email address";
    let phone_text="Please enter your phone number";
    let phone_text2="Please enter a valid phone number";
    let email_text2="Please enter a valid email";
    
    if(firstname_value==""){
        document.getElementById("firstname").style.borderColor=error_color;
        document.getElementById("empty_firstname").innerHTML=firstname_text;
    }
    if(email_val==""){    
        document.getElementById("email").style.borderColor=error_color;
        document.getElementById("empty_email").innerHTML=email_text;
    }
    if(phone_val==""){
        document.getElementById("phone").style.borderColor=error_color;
        document.getElementById("empty_phone").innerHTML=phone_text;
    }

    if(email_val!=""){
        if(!email_val.includes("gmail.com")){
            document.getElementById("email").style.borderColor=error_color;
            document.getElementById("empty_email").innerHTML=email_text2;
        }

    }
    if(phone_val!=""){
        if(!isValid){
            document.getElementById("phone").style.borderColor=error_color;
            document.getElementById("empty_phone").innerHTML=phone_text2;
        }
    }

    if(firstname_value != "" && email_val !="" && phone_val !="" && email_val.includes("gmail.com") && isValid){
        document.getElementById("first_name").innerHTML=firstname_value;
        document.getElementById("last_name").innerHTML=lastname_value;
        document.getElementById("email_address").innerHTML=email_val;
        document.getElementById("phone_number").innerHTML=phone_val;
        document.getElementById("fname").style.borderColor=verified_color;
        document.getElementById("lname").style.borderColor=verified_color;
        document.getElementById("email").style.borderColor=verified_color;
        document.getElementById("phone").style.borderColor=verified_color;
        document.getElementById("empty_email").innerHTML="";
        document.getElementById("empty_phone").innerHTML="";
        document.getElementById("empty_firstname").innerHTML="";
    }
}

