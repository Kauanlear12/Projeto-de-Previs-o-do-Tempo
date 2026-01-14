const btnSearch = document.getElementById("btn-search");
const cityInput = document.getElementById("btn_data");
const local = document.getElementById("local");
const temperatura = document.getElementById("temperatura")
const iconesTempo = document.getElementById("iconesTempo");
const descritionSky = document.getElementById("descrition-sky")
const sensacao_termica = document.getElementById("sensacao_termica");
const umidade = document.getElementById("umidade");
const velVento = document.getElementById("velVento");
const data_atual = document.getElementById("data_atual");
const date = new Date();

async function search(){
    try{
        const URL = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityInput.value}&appid=${key}`);
        const data = await URL.json();
        console.log(data);

        // chamar funções de validação
        validaçãoCampoVazio();
        validaçãoNomeCidade(data);

        // função de alteração do DOM
        consumindoApi(data);

    } catch(error){
        notie.alert({
            type: 'error',
            text: error.message,
            time: 3
        })
    };

    cityInput.value = "";
}

// função que consome a API e altera o DOM
function consumindoApi(data){
    local.innerHTML = ` <h5>Local:  ${data.name}</h5>`
    console.log()
    temperatura.innerHTML = (`
            <div id="iconesTempo"> 
                <img src="https://openweathermap.org/img/wn/${data.weather[0].icon}.png" alt="Cloud with rain and a small sun peeking out, representing light rain showers. The background is a simple gray and white square. Weather icon is centered and minimalistic." />
            </div>
            <h1 id="graus">${transformarTemperatura(data.main.temp)}°</h1>
    `);

    descritionSky.innerText = `Descrição do céu: ${data.weather[0].description}`;
    sensacao_termica.innerText = ` ${transformarTemperatura(data.main.feels_like)}°C`;
    umidade.innerText = ` ${data.main.humidity}%`;
    velVento.innerText = ` ${data.wind.speed} km/h`;
}

// converte temperatura de Kelvin para Celsius
function transformarTemperatura(temperaturaKelvin){
    const temperaturaCelsius = Math.ceil(temperaturaKelvin - 273.15);
    return temperaturaCelsius;
}

// criando layout para a data atual
function LayoutdaData(data_atual){
    if (date.getDate() < 9) {
        data_atual.innerText = `Data Atual: ${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
    } else{
        data_atual.innerText = `Data Atual: ${date.getDate()}/0${date.getMonth() + 1}/${date.getFullYear()}`;
    }
}

LayoutdaData(data_atual)
btnSearch.addEventListener("click", search);