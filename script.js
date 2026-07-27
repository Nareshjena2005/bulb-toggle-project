const button=document.querySelector("button");
const bulb=document.querySelector(".bulb");
let flag=false;
button.addEventListener("click",(event)=>{
  //  if(flag===false){
  //    bulb.style.backgroundColor="yellow";
  //    button.textContent="OFF";
  //    flag=true;
  //  }
  //  else{
  //      bulb.style.backgroundColor="white";
  //    button.textContent="ON";
  //    flag=false;
  //  }
 const val =  bulb.classList.toggle('ligthing');
 if(val===true){
  button.innerText="off";
 }
  else{
    button.innerText="on";
  }
});