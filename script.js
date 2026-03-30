var heading1 = document.querySelector("h5")


var addfriend = document.querySelector("#add")
var removefriend = document.querySelector("#remove")


addfriend.addEventListener("click",function(){
    heading1.innerHTML = "Friend";
     heading1.style.color = "green"
     
})

removefriend.addEventListener("click",function(){
    heading1.innerHTML = "Unfollow"
    heading1.style.color = "red"
})
