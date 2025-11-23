document.getElementById("gerar").addEventListener("click", () => {
    const inicial = parseInt(document.getElementById("digitoInicial").value);
    const numDig = parseInt(document.getElementById("numDigitos").value);
    const final = parseInt(document.getElementById("digitoFinal").value);

    const maxPorFolha = 16;
    const folhasContainer = document.getElementById("folhas");
    folhasContainer.innerHTML = "";

    const cards = [];

    for (let i = inicial; i <= final; i++) {
        const formatado = String(i).padStart(numDig, "0");
        cards.push(formatado);
    }

    let folha = null;

    cards.forEach((num, index) => {
        if (index % maxPorFolha === 0) {
            folha = document.createElement("div");
            folha.classList.add("folha");
            folhasContainer.appendChild(folha);
        }

        const card = document.createElement("div");
        card.classList.add("card-num");

        const titulo = document.createElement("div");
        titulo.innerText = num;
        titulo.style.fontSize = "22px";
        titulo.style.fontWeight = "bold";

        const qrDiv = document.createElement("div");
        qrDiv.classList.add("qr");

        // gerar QR code
        new QRCode(qrDiv, {
            text: num,
            width: 100,
            height: 100,
        });

        card.appendChild(titulo);
        card.appendChild(qrDiv);
        folha.appendChild(card);
    });
});
