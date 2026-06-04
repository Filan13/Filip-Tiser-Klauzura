window.addEventListener("DOMContentLoaded", () => {

    // AUDIO

    const audio = document.getElementById("audio");
    const playButton = document.getElementById("playButton");
    const timeline = document.getElementById("timeline");

    playButton.addEventListener("click", () => {

        if (audio.paused) {
            audio.play();
            playButton.textContent = "❚❚";
        } else {
            audio.pause();
            playButton.textContent = "▶";
        }

    });

    audio.addEventListener("loadedmetadata", () => {
        timeline.max = audio.duration;
    });

    audio.addEventListener("timeupdate", () => {
        timeline.value = audio.currentTime;
    });

    timeline.addEventListener("input", () => {
        audio.currentTime = timeline.value;
    });


    // KARTY

    const cards = [

        {
            title: "O projektu",
            image: "projekt.jpg",
            text: " Tématem a inspirací pro mou klauzurní práci byli holubi a rytmus, který vzniká při jejich vrkání. Holuby jsem si vybral, protože mě v poslední době fascinují svými zvuky, jejich vzhledem a jejich chováním jak k lidem, tak k nim samotným. "
        },

        {
            title: "Kde vznikal",
            image: "hlavak.jpg",
            text: "Nahrávky holubů jsem pořizoval na Hlavnín nádraží v Praze. Tam jsem si sedl na zem mezi hejno holubů a nahrával je přes telefon. Následnou postprodukci zvuků a zvukových efektů jsem dělal v klidu doma."
        },

        {
            title: "Hudba",
            image: "hudba.jpg",
            text: "V samotné nahrávce jsem se zaměřoval na postupnou deformaci výšky a barvy tónů, které holubi vydávají. Nahrávka začíná přirozeným vrkáním, ke kterému se později přidávají za sebe řazené jednotlivé zvukové efekty. Ty vytvářejí rytmus a nové zvukové nahrávky."
        },

        {
            title: "Design",
            image: "design.jpg",
            text: "Při návrhu kazety jsem se inspiroval zbarvením holubů. V prvních návrzích jsem pracoval s barvou odlesků na jejich krku. Na hlavní stranu obalu jsem umístil holuba, jehož tvar se postupně stylizuje do kruhů. Druhou stranu jsem pojal konkrétněji. Použil jsem výřezy siluet holubů, které představují jednotlivé zvuky. Nakonec jsem si uvědomil, že původní barevná kombinace úplně neodpovídala pocitu, který jsem z nahrávky získával. Proto jsem se inspiroval další charakteristickou barvou holubů – červenou barvou jejich očí. V celém výsledném designu dominuje stylizované oko, doplněné dalšími prvky odkazujícími na holuba, například zobákem. To celé doplňují geometrická kompozice znázorňující zvuky nebo zvukové efekty, které jsem v nahrávce použil."
        }

    ];

    let currentCard = 0;

    const cardTitle = document.getElementById("cardTitle");
    const cardImage = document.getElementById("cardImage");
    const cardText = document.getElementById("cardText");

    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");

    const card = document.querySelector(".card");

    function showCard(index, direction) {

        if (direction === "next") {
            card.classList.add("fadeOutLeft");
        } else {
            card.classList.add("fadeOutRight");
        }

        setTimeout(() => {

            cardTitle.textContent = cards[index].title;
            cardImage.src = cards[index].image;
            cardText.textContent = cards[index].text;

            card.classList.remove("fadeOutLeft");
            card.classList.remove("fadeOutRight");

        }, 400);

    }

    nextBtn.addEventListener("click", () => {

        currentCard++;

        if (currentCard >= cards.length) {
            currentCard = 0;
        }

        showCard(currentCard, "next");

    });

    prevBtn.addEventListener("click", () => {

        currentCard--;

        if (currentCard < 0) {
            currentCard = cards.length - 1;
        }

        showCard(currentCard, "prev");

    });

});