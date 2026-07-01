import { countryList } from './codes.js';
const base_url = "https://v6.exchangerate-api.com/v6/3cdeb9ee467161cf7afaecf5/latest/USD";
const dropDowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");
const icon = document.querySelector("i");


window.addEventListener("load", () => {
    updateExchangeRate();
});

for (let select of dropDowns) {
    for (let curr_code in countryList) {
        let newOption = document.createElement("option");
        newOption.innerHTML = curr_code;
        newOption.value = curr_code;
        // for selected ,in start from should be usd and to is inr
        if (select.name === "from" && curr_code === "USD") newOption.selected = "selected";
        else if (select.name === "to" && curr_code === "INR") newOption.selected = "selected";

        select.appendChild(newOption);
    }
    // select ko event de rahe hai kijb bhi wo change ho hame flag bhi change krna hai ab hota  ye hai ki event ye object inbuilt pass hota hai event hote hi to isko ek update function pr bhejte hai target batata hai ki kis pr event hua hai ye target me select element bhejega ham udhr .value kr k jo bhi country choose krenge uska code dedega
    select.addEventListener("change", (evnt) => {
        UpdateFlag(evnt.target);
    })
}


const UpdateFlag = (element) => {
    let curr_code = element.value;
    let countryCode = countryList[curr_code];
    let newSrc = `https://flagsapi.com/${countryCode}/shiny/64.png`;
    //element ye select hoga aur select ka parent udhr ek div hai jo ki select-container hai aur usme img tag hai ab chunki hame from aur to dono k liye idhr hi likhna hai to thoda universal code likh rahe hai
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
}

btn.addEventListener("click", (evnt) => {
    evnt.preventDefault(); //button pr click krne se kuch defaults hote hai page reload get request etc wp hat jayega isse.
    updateExchangeRate(); //load pr bhi yahi aayega taki usd to inr hamesha latest wala mile

});

const updateExchangeRate = async() => {
    let amount = document.querySelector(".amount input");
    let amountval = amount.value;
    if (amountval === "" || amountval < 0) {
        amountval = 1;
        amount.value = "1";
    }
    let response = await fetch(base_url);
    let data = await response.json();
    let conversion_list = data.conversion_rates; //hamare paas data me wo list k form me hai like { USD:1,INR:94.89 } jisme har ek ka usd ke hisab se conversion diya hai jaise 1 usd matlab 94.89 inr etc.
    // baat ye hai ki hamare paas jo api hai wo usd ke base pr sabki value or exchange rate de raha hai to pehle ham given from amount ko usd me convert kr rahe hai(fromAmount_in_usd) then usko uske exchange rate (yani ek usd ka rate) ke multiply kr ke final amount nikal rahe hai.
    let fromAmount_in_usd = amountval / conversion_list[fromCurr.value];
    let toamount = fromAmount_in_usd * conversion_list[toCurr.value];
    let roundoff = Math.round(toamount * 10000) / 10000; //4 decimal tk round off kr raha hu
    msg.innerText = `${amountval} ${fromCurr.value} = ${roundoff} ${toCurr.value}`;
}
icon.addEventListener("click", () => {
    let temp = fromCurr.value;
    fromCurr.value = toCurr.value;
    toCurr.value = temp;
    // now update the flag
    let countryCode_from = countryList[fromCurr.value];
    let countryCode_to = countryList[toCurr.value];

    let newSrc_from = `https://flagsapi.com/${countryCode_from}/shiny/64.png`;
    let newSrc_to = `https://flagsapi.com/${countryCode_to}/shiny/64.png`;

    let img_from = document.querySelector("#img1");
    let img_to = document.querySelector("#img2");

    img_from.src = newSrc_from;
    img_to.src = newSrc_to;
});