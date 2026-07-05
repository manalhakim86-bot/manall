
// first method function  without name
document.querySelector("#red").onclick = function (){
    document.querySelector("#demo").style.color ="red";
}
  document.querySelector("#green").onclick = function (){
    document.querySelector("#demo").style.color = "green";
  }
document.querySelector("#blue").onclick = function (){
    document.querySelector("#demo").style.color = "blue";
}
//=============================================================
 
// second method forEach loop

document.querySelectorAll("#manal").forEach(function (item){

    item.onclick=function(){

        document.querySelector("#mm").style.color=item.dataset.color;
        document.querySelector("#mm").style.textAlign=item.dataset.align;
    }
}) 
    
//==========================================================================
 document.querySelectorAll(".dark").forEach(function(item){

    item.onclick = function(){

        document.querySelector("#mode").style.backgroundColor = item.dataset.them;
    }

})


document.querySelector("#myform").addEventListener("submit", function(event){
    var works = document.querySelector("#works").value;
    var result= document.querySelector("#result");


    if(works=="") {
        alert("ENTER DATA")
        event.preventDefault();
    }else{
       var myli=document.createElement("li") 
       myli.innerHTML= works + '<button class="delete me-1 btn btn-danger">Delete</button>';
       result.append(myli);
       document.querySelector("#works").value="";
       event.preventDefault();
    }
})
 document.querySelector("#result").onclick = function(event){

    if(event.target.tagName == "BUTTON"){
        event.target.parentElement.remove();
    }

}



