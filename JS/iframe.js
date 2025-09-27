// Encapsulando os links
const videos = {
    johnwick: "1Wo8kQVsDHX14L5YntMuRPDaN-VriR7Yr",
    johnwick2: "1YXbzIXTYCksmDmI7Zy4LF39AP1cujKmf",
    johnwick3: "1oVzEJu5WrKq6snsqOOoc5GXZD325DGlZ",
    johnwick4: "1oU9YOy0eRt3oFZbsV5jvblxTobQg2LL3",
    bailarina: "1HEuv5xxbK4GCo9DXMKtYQ5ruIvxk8gME",
    f1: "1rpsZXZWwzZFzyF56P-wr07ukg6fcGtdl",
    fast1: "15z7O_oN3h5Tc0peJTDDx897TDYEkMmDi",
    fast2: "1ZS5MynwUJaXaSrnEfMNzqSxCmR2Kc648",
    fast3: "1H9rm2eX2btdfbm-HFgvjtK-nreftOO9G",
    fast4: "1Oq6CGm4zd_WsdbQrqQPd9Y82S6iSlRZk",
    fast5: "1mN6Kiw9cQRBO8wn62gKsT8c7AvBSOrPM",
    fast6: "16uVs6X1K2eLa3X_3Pqobp4Ir5LbyyF6V",
    fast7: "1lwLreAxo5bVpa1T5VlWd2QKWlonIB1b1",
    fast8: "1E-icym5HHHJQVYBpsFihuz_fizPxjrDu",
    fast9: "1yUXOMmFMNcw-kCVRVtxbyhAWul3o_71i",
    fast10: "1LOo1Eoj1kh-Ac3JDHJMDkhfu93waoi1q",
    hobbs: "1mR8wLkNcfIQ9_ZMHT7_AnEkpOO5QtIEI",
    GP: "1RXfKGFxWUi2BgFpDYsFwEziWoUzlBu6d",
    HP1: "16M75bMVhqhxGLpvUAqTZwyO0G4kBYlYH",
    HP2: "150LmkG8sibTOoUEh_BIW81aXRzmMUrc5",
    HP3: "1u6NR-qD8rUcWqDy3LX0uz26PZ_uViM7q",
    HP4: "1eld6G6RuxtBPYxzYztXjE0G-cJM7xwxD",
    HP5: "1LZbTCDFJbHAAaY_DRYYJ2ApINqb6uJUY",
    HP6: "1xAAAr6IuEEFGbUIHovw_XJjImJLaCpTf",
    HP7: "1y1Gu-Od8KOnVowqpFrAr0UiW1DOcywd5",
    HP71: "1S-2fDGHLXF8L6T8msqo8NQ9yWnnXBgay",
    HSM1: "1FY_vvR5b9UTFlfbwDzQDQ0_McwhvZm9T",
    HSM2: "1X33f_qrmJMtfrFrI87JNjNQC-w59fUh_",
    HSM3: "1-hB9RGrGeYM0PRhEKhIJMGLYkdat7nzs",
    LB: "1oZUygKXELBAAd22RNTA2056asqLIQEac"
};

// Retorna URL do Google Drive
function getVideoURL(id) {
    if (!videos[id]) {
        console.warn("Vídeo não encontrado:", id);
        return null;
    }
    return `https://drive.google.com/file/d/${videos[id]}/preview`;
}

// Abrir vídeo e sinopse
function abrirVideo(id, idSinopse) {
    const iframe = document.getElementById('meuIframe');
    const url = getVideoURL(id);
    const sinopse = document.getElementById(idSinopse);

    if (!iframe || !url) return;

    // Toggle: se clicar no mesmo vídeo, fecha
    if (iframe.src.includes(videos[id])) {
        iframe.src = '';
        if(sinopse) sinopse.style.display = 'none';
        return;
    }

    // Caso contrário, abre o vídeo
    const novoIframe = iframe.cloneNode();
    novoIframe.src = url;
    novoIframe.allow = "autoplay; fullscreen";
    iframe.parentNode.replaceChild(novoIframe, iframe);
    novoIframe.id = 'meuIframe';

    // Esconde todas as sinopses e mostra só a selecionada
    document.querySelectorAll(".sinopse").forEach(s => s.style.display = "none");
    if(sinopse) sinopse.style.display = 'block';
}

// Função toggle de exibição de capas
let ultimoGrupoMostrado = null;
function mostrarCapas(grupo) {
    const todasCapas = document.querySelectorAll("#capas a.capas");

    // Se clicar no mesmo grupo, esconde todas
    if (ultimoGrupoMostrado === grupo) {
        todasCapas.forEach(c => c.classList.remove('mostrar'));
        ultimoGrupoMostrado = null;
        return;
    }

    // Caso contrário, mostra apenas o grupo
    todasCapas.forEach(c => {
        const deveMostrar = (grupo === 'todos') || c.classList.contains(grupo);
        c.classList.toggle('mostrar', deveMostrar);
    });

    ultimoGrupoMostrado = grupo;
};
