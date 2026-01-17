function handleSubmit(){
    let nameField=document.getElementsByClassName('NameField');
    let nameValue=nameField.value;
    let ageField=document.getElementsByClassName('AgeField');
    let ageValue=ageField.value;
    let countryField=document.getElementsByClassName('CountryField');
    let countryValue=countryField.value;
    let rankingField=document.getElementsByClassName('RankingField');
    let rankingValue=rankingField.value;

    

    let error_color="red";
    let verified_color="green";

    let nameText="Please enter Player name";
    let ageText="Please enter Player age";
    let invalidAge="Please enter a valid age for the player"
    let countryText="Please enter Player country";
    let rankingText="Please enter Player ranking";
    let invalidRankingText="Please enter a valid Player ranking";

    if(nameValue===""){
        document.getElementsByClassName("NameField").style.borderColor=error_color;
        document.getElementsByClassName("emptyName").innerHTML=nameText;
    }

    if(ageValue===""){
        document.getElementsByClassName("AgeField").style.borderColor=error_color;
        document.getElementsByClassName("invalidAge").innerHTML=ageText;
    }

    if(ageValue<5 || ageValue>80){
        document.getElementsByClassName("AgeField").style.borderColor=error_color;
        document.getElementsByClassName("invalidAge").innerHTML=invalidAge;
    }

    if(countryValue===""){
        document.getElementsByClassName("CountryField").style.borderColor=error_color;
        document.getElementsByClassName("emptyCountry").innerHTML=countryText;
    }

    if(rankingValue===""){
        document.getElementsByClassName("RankingField").style.borderColor=error_color;
        document.getElementsByClassName("invalidRanking").innerHTML=rankingText;
    }

   if(rankingValue<=1 || rankingValue>=200){
    document.getElementsByClassName("RankingField").style.borderColor=error_color;
    document.getElementsByClassName("invalidRanking").innerHTML=invalidRankingText;
    }

    let notNull=(nameValue!="" && ageValue!="" && countryValue!="" && rankingValue!="");
    let ageValidation=(ageValue>=5 && ageValue<80);
    let rankingValidation=(rankingValue>=1 && rankingValue<=200);


    if(notNull && ageValidation && rankingValidation){
        document.getElementsByClassName("NameField").style.borderColor=verified_color;
        document.getElementsByClassName("AgeField").style.borderColor=verified_color;
        document.getElementsByClassName("CountryField").style.borderColor=verified_color;
        document.getElementsByClassName("RankingField").style.borderColor=verified_color;
        document.getElementsByClassName("emptyName").innerHTML="";
        document.getElementsByClassName("invalidAge").innerHTML="";
        document.getElementsByClassName("emptyCountry").innerHTML="";
        document.getElementsByClassName("invalidRanking").innerHTML="";
        document.getElementsByClassName("PlayerName").innerHTML=nameValue;
        document.getElementsByClassName("PlayerAge").innerHTML=ageValue;
        document.getElementsByClassName("PlayerCountry").innerHTML=countryValue;
        document.getElementsByClassName("PlayerRanking").innerHTML=rankingValue;
        alert("Saved successfully")
    }
    }

function handleEdit(){
    let editColor="lightblue";

    PlayerName.style.backgroundColor = editColor;
    PlayerAge.style.backgroundColor = editColor;
    PlayerCountry.style.backgroundColor = editColor;
    PlayerRanking.style.backgroundColor = editColor;

    PlayerName.contentEditable = true;
    PlayerAge.contentEditable = true;
    PlayerCountry.contentEditable = true;
    PlayerRanking.contentEditable = true;
}

function handleSave() {
    let saveColor = "aliceblue";

    let outputNameText = "Player Name can't be empty";
    let outputAgeText = "Player Age can't be empty";
    let outputAgeInvalid = "Player Age can be only between 5 and 80";
    let outputCountryText = "Player Country can't be empty";
    let outputRankingText = "Player Ranking can't be empty";
    let outputRankingInvalid = "Player Ranking can be only between 1 and 200";

    if (PlayerName.textContent === "") {
        document.getElementsByClassName("emptyNameOutput").innerHTML = outputNameText;
    } else {
        document.getElementsByClassName("emptyNameOutput").innerHTML = "";
    }
    if (PlayerAge.textContent === "") {
        document.getElementsByClassName("emptyAgeOutput").innerHTML = outputAgeText;
    } else if (PlayerAge.textContent < 5 || PlayerAge.textContent > 80) {
        document.getElementsByClassName("emptyAgeOutput").innerHTML = outputAgeInvalid;
    }
    else {
        document.getElementsByClassName("emptyAgeOutput").innerHTML = "";
    }
    if (PlayerCountry.textContent === "") {
        document.getElementsByClassName("emptyCountryOutput").innerHTML = outputCountryText;
    } else {
        document.getElementsByClassName("emptyCountryOutput").innerHTML = "";
    }
    if (PlayerRanking.textContent === "") {
        document.getElementsByClassName("emptyRankingOutput").innerHTML = outputRankingText;
    } else if (PlayerRanking.textContent < 1 || PlayerRanking.textContent > 200) {
        document.getElementsByClassName("emptyRankingOutput").innerHTML = outputRankingInvalid;
    } else {
        document.getElementsByClassName("emptyRankingOutput").innerHTML = "";
    }

    let notNull=(PlayerName.textContent !== "" && PlayerAge.textContent !== "" && PlayerCountry.textContent !== "" && PlayerRanking.textContent !== "");
    let ageValidation=(PlayerAge.textContent >= 5 && PlayerAge.textContent <= 80);
    let rankingValidation=(PlayerRanking.textContent >= 1 && PlayerRanking.textContent <= 200)

    if (notNull && ageValidation && rankingValidation) {
        PlayerName.contentEditable = false;
        PlayerAge.contentEditable = false;
        PlayerCountry.contentEditable = false;
        PlayerRanking.contentEditable = false;
        document.getElementsByClassName("   ").textContent = null;
        document.getElementsByClassName("emptyAgeOutput").textContent = null;
        document.getElementsByClassName("emptyCountryOutput").textContent = null;
        document.getElementsByClassName("emptyRankingOutput").textContent = null;
        PlayerName.style.backgroundColor = saveColor;
        PlayerAge.style.backgroundColor = saveColor;
        PlayerCountry.style.backgroundColor = saveColor;
        PlayerRanking.style.backgroundColor = saveColor;
    }
}


function handleRestore(){

    let nameField=document.getElementsByClassName('NameField');
    let nameValue=nameField.value;
    let ageField=document.getElementsByClassName('AgeField');
    let ageValue=ageField.value;
    let countryField=document.getElementsByClassName('CountryField');
    let countryValue=countryField.value;
    let rankingField=document.getElementsByClassName('RankingField');
    let rankingValue=rankingField.value;

    document.getElementsByClassName("PlayerName").innerHTML=nameValue;
    document.getElementsByClassName("PlayerAge").innerHTML=ageValue;
    document.getElementsByClassName("PlayerCountry").innerHTML=countryValue;
    document.getElementsByClassName("PlayerRanking").innerHTML=rankingValue;
    

    }
    

function handleDelete(){
        document.getElementsByClassName("PlayerName").innerHTML=null;
        document.getElementsByClassName("PlayerAge").innerHTML=null;
        document.getElementsByClassName("PlayerCountry").innerHTML=null;
        document.getElementsByClassName("PlayerRanking").innerHTML=null;
}