const BASE_URL ="https://open.er-api.com/v6/latest/";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

for(let select of dropdowns){
    for(code in countryList){
        let newOption = document.createElement("option");
        newOption.innerText = code;
        newOption.value = code;
        if(select.name === "From" && code === "USD"){
            newOption.selected = "selected";
        } else if(select.name === "To" && code === "INR"){
            newOption.selected = "selected";
        }
        select.append(newOption);
}
select.addEventListener("change",(evt)=>{
    updateFlag(evt.target);
})
}

const updateFlag = (element)=>{
    let code = element.value;
    let countryCode = countryList[code];
    let newSrc =   `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
    
}

btn.addEventListener("click",async(evt)=>{
    evt.preventDefault();
    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;
    if(amtVal === "" || amtVal <0){
        amtVal = 0;
        amount.value = 0;
    }

    const URL =`${BASE_URL}/${fromCurr.value}`; 
    let resCurr = toCurr.value;
    let response = await fetch(URL);
    let data = await response.json();
    let rate = data.rates[resCurr];
    let finalAmount = amtVal*rate;
    msg.innerText = `${amtVal} ${fromCurr.value} is ${Math.round(finalAmount*100)/100} ${resCurr}`;
    msg.classList.remove("hide");
})