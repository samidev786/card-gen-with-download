function gen(){
    let subbox = document.getElementById("sub-box")
    let name = document.getElementById("nameInput").value;
    let roll = document.getElementById("rollInput").value;
    
    // create a card 
    let card = document.createElement("div");
    let infoDiv = document.createElement("div");
    let nameDiv = document.createElement("div");
    let rollDiv = document.createElement("div");
    let nameSpan = document.createElement("span");
    let rollSpan = document.createElement("span");
    let qrDiv = document.createElement("div");
    let qr = document.createElement("img");
    let div2 = document.createElement("div");
    let h2 = document.createElement("h2");
    let downloadBtn = document.createElement("button");
    nameDiv.innerText = "Name: ";
    rollDiv.innerText = "Roll: ";

    // qr src 
    let src = `https://quickchart.io/qr?text=${name}+${roll}`;

    // setting attributes and inner text
    // qr.setAttribute("crossOrigin", "anonymous"); 
    qr.setAttribute("src",src);
    qrDiv.setAttribute("class","qrDiv");
    infoDiv.setAttribute("class","infoDiv");
    card.setAttribute("class","card");
    div2.setAttribute("class","div2");
    nameDiv.setAttribute("class","nameDiv");
    rollDiv.setAttribute("class","rollDiv");
    nameSpan.innerText = name;
    rollSpan.innerText = roll;
    h2.innerText = "Admit Card";
    downloadBtn.setAttribute("class","downloadBtn");
    downloadBtn.setAttribute("onclick","download(this.previousElementSibling)");
    downloadBtn.innerText = "Download";

    // append to their positions 
    nameDiv.appendChild(nameSpan); 
    rollDiv.appendChild(rollSpan);
    infoDiv.appendChild(nameDiv);
    infoDiv.appendChild(rollDiv);
    qrDiv.appendChild(qr);
    card.appendChild(h2);
    div2.appendChild(infoDiv);
    div2.appendChild(qrDiv);
    card.appendChild(div2);
    subbox.innerHTML = "";
    subbox.appendChild(card);
    subbox.appendChild(downloadBtn);
}


function download(){
       html2canvas(document.querySelector(".card")).then(c => {
    let a = document.createElement("a");
    a.href = c.toDataURL("image/png");
    a.download = "card.png";
    a.click();
});
}
