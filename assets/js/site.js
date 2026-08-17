

createStatics()




function createStatics(){
  console.log("createStatics() called");
let myAppElement=document.getElementById("app");

let myNumberSlider=document.createElement("input");
myNumberSlider.setAttribute("type","range");
myNumberSlider.setAttribute("min","1");
myNumberSlider.setAttribute("max","3");
myNumberSlider.setAttribute("value","2");
myNumberSlider.setAttribute("id","numberSlider");

let myNumberOutput=document.createElement("span");
myNumberOutput.setAttribute("id","numberOutput");
myNumberOutput.innerHTML=myNumberSlider.value;

myNumberSlider.addEventListener("input",function(){
    let myNumberValue=document.getElementById("numberSlider").value;
     myNumberOutput=document.getElementById("numberOutput");
    myNumberOutput.innerHTML=myNumberValue;
});

  myAppElement.appendChild(myNumberSlider);
  myAppElement.appendChild(myNumberOutput);

let myGenerateButton=document.createElement("button");

myGenerateButton.setAttribute("id","generateButton");
myGenerateButton.innerHTML="vælg gruppe";

let myOutputElement=document.createElement("div");
myOutputElement.setAttribute("id","output");
myOutputElement.innerHTML="";

myGenerateButton.addEventListener("click",function(){
    let myNumberValue=document.getElementById("numberSlider").value;
    let myRandomNumber=generateRandomNumber(1, myNumberValue);
    myOutputElement.innerHTML=myRandomNumber;
});

    myAppElement.appendChild(myGenerateButton);
    myAppElement.appendChild(myOutputElement);
}

function generateRandomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}