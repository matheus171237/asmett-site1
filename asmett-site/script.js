window.addEventListener("load", () => {

    const loader =
        document.getElementById("loader");

    loader.style.opacity = "0";

    setTimeout(() => {

        loader.style.display = "none";

    }, 500);

});
// contador

const contadores =
document.querySelectorAll(".contador");

contadores.forEach((contador)=>{

    const atualizar = ()=>{

        const alvo =
        +contador.dataset.numero;

        const atual =
        +contador.innerText;

        const incremento =
        alvo / 100;

        if(atual < alvo){

            contador.innerText =
            Math.ceil(
                atual + incremento
            );

            setTimeout(
                atualizar,
                20
            );

        }
        else{

            contador.innerText =
            alvo;

        }

    };

    atualizar();

});

// botão topo

const topo =
document.getElementById("topo");

window.addEventListener(
"scroll",
()=>{

    if(
        window.scrollY > 400
    ){

        topo.style.display =
        "block";

    }
    else{

        topo.style.display =
        "none";

    }

});

topo.addEventListener(
"click",
()=>{

    window.scrollTo({

        top:0,
        behavior:"smooth"

    });

});
if(
window.matchMedia(
"(prefers-color-scheme: dark)"
).matches
){
    document.body.classList
    .add("dark");
}
if(
"serviceWorker"
in navigator
){

navigator.serviceWorker
.register("sw.js");

}
tsParticles.load("particles", {
    background: {
        color: {
            value: "transparent"
        }
    },

    particles: {
        number: {
            value: 40
        },

        color: {
            value: "#FF6B00"
        },

        links: {
            enable: true,
            color: "#0A1F44",
            distance: 150
        },

        move: {
            enable: true,
            speed: 2
        },

        size: {
            value: 3
        }
    }
});