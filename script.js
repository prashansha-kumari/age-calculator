const input = document.getElementsByClassName("input")[0];
// const button=document.getElementsByClassName("button");
const button = document.querySelector("button");
const box2=document.getElementsByClassName("box2")[0];
const alert=document.getElementsByClassName("alert")[0];

console.log(input.value)

button.addEventListener("click", (e) => {
    let inputDate = input.value;
    if (inputDate == '') {

        
        let p=document.createElement("p");
        p.innerText="Please select any date.";
        p.classList.add("alert-css");
        alert.appendChild(p);
    }
    else {
        let inputDate = new Date(input.value);
        const today = new Date();

        let years = today.getFullYear() - inputDate.getFullYear();
        let months = today.getMonth() - inputDate.getMonth();
        let days = today.getDate() - inputDate.getDate();

        // Adjust for negative months or days
        if (days < 0) {
            months -= 1;
            // Get the number of days in the previous month
            const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
            days += prevMonth.getDate();
        }

        if (months < 0) {
            years -= 1;
            months += 12;
        }

        // console.log(years)
        // console.log(months)
        // console.log(days)

        alert.innerHTML="";
        box2.innerHTML = "";

        let age=`You are ${years} years, ${months} months and ${days} days old.`;
        console.log(age);

        let p=document.createElement("p");
        p.innerText=age;
        p.classList.add("output");
        box2.appendChild(p);
    }
    // p.innerText="";
    // p.remove();

})