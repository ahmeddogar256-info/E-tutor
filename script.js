// 📌 UNIVERSAL SCREEN SWITCHER
function show(pageID){
    document.querySelectorAll(".card").forEach(s => s.style.display="none");
    document.getElementById(pageID).style.display="block";
}

// Start Page
show("startPage");

// LOGIN CONTROL
function showLogin(){ show("loginPage"); }
function showCreateAcc(){ show("createPage"); }
function backHome(){ show("startPage"); }

// 🔑 Login
function login(){
    let user = document.getElementById("loginUser").value;
    let pass = document.getElementById("loginPass").value;

    if((user=="ahmad123" && pass=="ahmad123") || localStorage.getItem(user)==pass){
        show("roleSelect");
    }else{
        document.getElementById("loginError").innerHTML="⚠ Invalid Login!";
    }
}

// 📌 Create Account
function createAccount(){
    let u=document.getElementById("newUser").value;
    let p=document.getElementById("newPass").value;
    if(u==""||p==""){ alert("Fill both fields"); return; }
    localStorage.setItem(u,p);
    alert("Account Created ✔ Now Login");
    show("loginPage");
}

// ROLE SELECT
function selectRole(type){
    localStorage.setItem("role",type);
    show("emailPage");
}

// EMAIL
function submitEmail(){
    if(document.getElementById("emailInput").value==""){ alert("Enter email"); return; }
    document.getElementById("joinedText").innerText="You joined as "+localStorage.getItem("role");
    show("joinedPage");
}

// MOVE TO PROFILE DETAILS
function goCreateDetails(){
    let role = localStorage.getItem("role");
    let extraArea=document.getElementById("extraFields");
    extraArea.innerHTML="";

    if(role=="Mentor"){
        extraArea.innerHTML=`<input type='text' id='qual' placeholder='Qualification'>
                             <input type='text' id='inst' placeholder='Institute'>`;
    }else{
        extraArea.innerHTML=`<input type='text' id='cls' placeholder='Class Studying'>`;
    }

    show("detailsPage");
}

// NEXT STAGE
function nextStage(){
    if(localStorage.getItem("role")=="Student") show("studentForm");
    else show("mentorForm");
}

// BULB
document.getElementById("studentForm").addEventListener("click",()=>{
    document.getElementById("bulbArea").style.display="block";
});
document.getElementById("bulb").onclick=()=>{
    document.getElementById("bulb").style.opacity=".3";
    document.getElementById("hand").style.opacity="1";
    setTimeout(()=>document.getElementById("hand").style.opacity="0",800);
};

// SERVICE CHOICE
function showPink(){ show("choicePage"); }
function goOnline(){ show("methodPage"); }
function goNotes(){ goSummary(); }
function goHomeTeach(){ goSummary(); }

// SUMMARY PAGE
function goSummary(){
    document.getElementById("sum").innerHTML="Price: Rs 1500 <br>Order Prepared ✔";
    show("summaryPage");
}

// PAYMENTS
function payOnline(){
    fallRight("🍇"); fallLeft("🍇");
    setTimeout(()=>show("onlineSuccess"),800);
}
function payCard(){ show("cardPay"); }
function completeCard(){
    fallRight("🍎"); fallLeft("🍎");
    setTimeout(()=>show("orderPlaced"),800);
}

// MENTOR SIDE
function mentorNext(){ show("mentorPay"); }
function uploadPic(){ show("uploadScreen"); }
function finishMentor(){
    fallLeft("📚"); fallRight("📚");
    setTimeout(()=>show("mentorFinal"),600);
}

// FALLING OBJECTS
function fallLeft(icon){ drop("#fall-left",icon); }
function fallRight(icon){ drop("#fall-right",icon); }
function drop(area,icon){
    let e=document.createElement("div");
    e.className="fall";
    e.innerText=icon;
    e.style.left=Math.random()*60+"px";
    document.querySelector(area).appendChild(e);
    setTimeout(()=>e.remove(),3500);
}

// RESTART
function restart(){ show("startPage"); }
