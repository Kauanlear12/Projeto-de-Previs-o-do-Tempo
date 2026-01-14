function validaçãoCampoVazio(){
    if(cityInput.value === ""){
        throw new Error("Você deve digitar o nome da cidade");
    }
}

function validaçãoNomeCidade(data){
        if (data.cod === "404"){
            throw new Error("Cidade não encontrada");
        } 
}