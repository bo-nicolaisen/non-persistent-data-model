// write cool JS hwere!!
// data for wish list
// format {wish:value}

// load
let wishData = [];

//init
renderStatics("app");
renderList();

//#region view functions

function renderStatics(appId) {
  // her bor jeg
  let myAppContainer = document.getElementById(appId);

  const myHeader = document.createElement("header");

   //h1
  const myHeadline = document.createElement("h1");
  myHeadline.innerText = "Ønske sky";
  myHeadline.id = "myHeadline";
 myHeader.appendChild(myHeadline);


  //input
  const myInputSection = document.createElement("section");
  myInputSection.id = "myInputSection";

  const myInput = document.createElement("input");
  myInput.id = "myInput";
  myInput.placeholder = "Skriv dit ønske her";
  myInputSection.appendChild(myInput);

  //button
  const myButton = document.createElement("button");
  myButton.id = "myButton";
  myButton.innerText = "Gem ønske";

  myButton.addEventListener("click", newWishCallback);

  myInputSection.appendChild(myButton);

  myHeader.appendChild(myInputSection);

  myAppContainer.appendChild(myHeader);

  

  // wishlist
  const myWishListSection = document.createElement("section");
  myWishListSection.id = "myWishListSection";
  myWishListSection.innerText = "Her kommer dine ønsker";
  myAppContainer.appendChild(myWishListSection);
}


function renderList() {
  console.log("renderList called");
  // her bor listen
  let myListBox = document.getElementById("myWishListSection");

myListBox.innerHTML=""
  // loop
  wishData.forEach((dataEntry,index) => {
    // build html til liste element
    //console.log(dataEntry.wish);

    // list container
    let myWishCard = document.createElement("div");
myWishCard.classList.add("myWishCard");
    //list text
    let myWishText = document.createElement("p");
    let myDeleteButton = document.createElement("button");
    myWishText.innerText = dataEntry.wish;
    myWishCard.appendChild(myWishText);

    // delete button
    myDeleteButton.innerText = "Slet";
    myDeleteButton.addEventListener("click",()=>{
deleteWishCallback(index)
    })

    myWishCard.appendChild(myDeleteButton);
    myListBox.appendChild(myWishCard);
  });
}

/* view functions end   ------------------------------------------------------- */
//#endregion

//#region controllers


function newWishCallback() {
   

    let userWish=document.getElementById("myInput").value;

   createWish(userWish)
   renderList()
}

function deleteWishCallback(index) {
console.log("deleteWishCallback");
deleteWish(index)
renderList()

}


//#endregion

//#region model
/*  CRUD   ------------------------------------------------------- */

// format [ {wish:value} ]

function createWish(userWish) {
  let myData = { wish: userWish };
  wishData.push(myData);
  return "ok";
}

function readWish(index) {
  let myData = wishData[index];

  if (myData == undefined) {
    return "not found";
  }

  return myData;
}

function updateWish(index, newWish) {
  let myData = wishData[index];

  if (myData == undefined) {
    return "not found";
  }
  wishData.wish = newWish;

  return "ok";
}

function deleteWish(index) {
  let myData = wishData[index];

  if (myData == undefined) {
    return "not found";
  }

  wishData.splice(index, 1);

  return "ok";
}

//#endregion


