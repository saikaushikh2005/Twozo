function handleSubmit() {
    let nameField = document.querySelector('.NameField');
    let ageField = document.querySelector('.AgeField');
    let countryField = document.querySelector('.CountryField');
    let rankingField = document.querySelector('.RankingField');

    let nameValue = nameField.value;
    let ageValue = ageField.value;
    let countryValue = countryField.value;
    let rankingValue = rankingField.value;

    let Obj = {
        name: nameValue,
        age: ageValue,
        country: countryValue,
        rank: rankingValue
    };

    for (let i = 1; i <= 20; i++) {
        let playerText = document.getElementById(`outputPlayer${i}`);
        if (playerText.innerHTML === "") {
            playerText.innerHTML = `Name: ${Obj.name}, Age: ${Obj.age}, Country: ${Obj.country}, Rank: ${Obj.rank}`;
            break;
        }
        if (i === 20) {
            alert("You have reached the maximum number of players. Please delete a player to add a new one.");
        }
    }
}

function handleDelete1(){
        document.getElementById("outputName1").innerHTML="";
        document.getElementById("outputAge1").innerHTML="";
        document.getElementById("outputCountry1").innerHTML="";
        document.getElementById("outputRanking1").innerHTML="";
}
function handleDelete2(){
    document.getElementById("outputName2").innerHTML="";
    document.getElementById("outputAge2").innerHTML="";
    document.getElementById("outputCountry2").innerHTML="";
    document.getElementById("outputRanking2").innerHTML="";
}
function handleDelete3(){
    document.getElementById("outputName3").innerHTML="";
    document.getElementById("outputAge3").innerHTML="";
    document.getElementById("outputCountry3").innerHTML="";
    document.getElementById("outputRanking3").innerHTML="";
}
function handleDelete4(){
    document.getElementById("outputName4").innerHTML="";
    document.getElementById("outputAge4").innerHTML="";
    document.getElementById("outputCountry4").innerHTML="";
    document.getElementById("outputRanking4").innerHTML="";
}

function handleEdit1(){
    let editColor="lightblue"

    outputName1.style.backgroundColor=editColor;
    outputAge1.style.backgroundColor=editColor;
    outputCountry1.style.backgroundColor=editColor;
    outputRanking1.style.backgroundColor=editColor;

    outputName1.contentEditable = true;
    outputAge1.contentEditable = true;
    outputCountry1.contentEditable = true;
    outputRanking1.contentEditable = true;
}
function handleEdit2(){
    let editColor="lightblue"
    outputName2.style.backgroundColor=editColor;
    outputAge2.style.backgroundColor=editColor;
    outputCountry2.style.backgroundColor=editColor;
    outputRanking2.style.backgroundColor=editColor;

    outputName2.contentEditable = true;
    outputAge2.contentEditable = true;
    outputCountry2.contentEditable = true;
    outputRanking2.contentEditable = true;
}
function handleEdit3(){
    let editColor="lightblue"
    outputName3.style.backgroundColor=editColor;
    outputAge3.style.backgroundColor=editColor;
    outputCountry3.style.backgroundColor=editColor;
    outputRanking3.style.backgroundColor=editColor;

    outputName3.contentEditable = true;
    outputAge3.contentEditable = true;
    outputCountry3.contentEditable = true;
    outputRanking3.contentEditable = true;
}
function handleEdit4(){
    let editColor="lightblue"
    outputName4.style.backgroundColor=editColor;
    outputAge4.style.backgroundColor=editColor;
    outputCountry4.style.backgroundColor=editColor;
    outputRanking4.style.backgroundColor=editColor;

    outputName4.contentEditable = true;
    outputAge4.contentEditable = true;
    outputCountry4.contentEditable = true;
    outputRanking4.contentEditable = true;
}

function handleSave1(){
    let save_color="aqua";

    let OutputName1=document.getElementById("outputName1")
    let OutputAge1=document.getElementById("outputAge1")
    let OutputCountry1=document.getElementById("outputCountry1")
    let OutputRanking1=document.getElementById("outputRanking1")
    
    OutputName1.style.backgroundColor = save_color;
    OutputAge1.style.backgroundColor = save_color;
    OutputCountry1.style.backgroundColor = save_color;
    OutputRanking1.style.backgroundColor = save_color;

    OutputName1.contentEditable = false
    OutputAge1.contentEditable = false;
    OutputCountry1.contentEditable = false;
    OutputRanking1.contentEditable = false;
}
function handleSave2(){
    let save_color="aqua";

    let OutputName2=document.getElementById("outputName2")
    let OutputAge2=document.getElementById("outputAge2")
    let OutputCountry2=document.getElementById("outputCountry2")
    let OutputRanking2=document.getElementById("outputRanking2")
    
    OutputName2.style.backgroundColor = save_color;
    OutputAge2.style.backgroundColor = save_color;
    OutputCountry2.style.backgroundColor = save_color;
    OutputRanking2.style.backgroundColor = save_color;

    OutputName2.contentEditable = false
    OutputAge2.contentEditable = false;
    OutputCountry2.contentEditable = false;
    OutputRanking2.contentEditable = false;
}
function handleSave3(){
    let save_color="aqua";

    let OutputName3=document.getElementById("outputName3")
    let OutputAge3=document.getElementById("outputAge3")
    let OutputCountry3=document.getElementById("outputCountry3")
    let OutputRanking3=document.getElementById("outputRanking3")
    
    OutputName3.style.backgroundColor = save_color;
    OutputAge3.style.backgroundColor = save_color;
    OutputCountry3.style.backgroundColor = save_color;
    OutputRanking3.style.backgroundColor = save_color;

    OutputName3.contentEditable = false
    OutputAge3.contentEditable = false;
    OutputCountry3.contentEditable = false;
    OutputRanking3.contentEditable = false;
}
function handleSave4(){
    let save_color="aqua";

    let OutputName4=document.getElementById("outputName4")
    let OutputAge4=document.getElementById("outputAge4")
    let OutputCountry4=document.getElementById("outputCountry4")
    let OutputRanking4=document.getElementById("outputRanking4")
    
    OutputName4.style.backgroundColor = save_color;
    OutputAge4.style.backgroundColor = save_color;
    OutputCountry4.style.backgroundColor = save_color;
    OutputRanking4.style.backgroundColor = save_color;

    OutputName4.contentEditable = false
    OutputAge4.contentEditable = false;
    OutputCountry4.contentEditable = false;
    OutputRanking4.contentEditable = false;

}

