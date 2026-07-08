const button = document.getElementById("themeBtn");

button.addEventListener("click", () => {

    if(document.body.style.background === "lightblue"){
        document.body.style.background = "#f5f5f5";
    }else{
        document.body.style.background = "lightblue";
    }

});