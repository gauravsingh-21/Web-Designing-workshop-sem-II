function changeHeading(){
    let text=document.getElementById("textInput").value;
    document.getElementById("heading").innerHTML=text;
}

function changeBackground(){
    document.body.style.backgroundColor="lightyellow";
}

function increaseFont(){
    document.getElementById("heading").style.fontSize="50px";
}

function toggleParagraph(){
    let p=document.getElementById("paragraph");

    if(p.style.display==="none"){
        p.style.display="block";
    }
    else{
        p.style.display="none";
    }
}

function resetPage(){
    location.reload();
}