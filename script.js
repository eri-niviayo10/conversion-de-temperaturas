
function celsiusToFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}

function celsiusToKelvin(celsius) {
    return celsius + 273.15;
}


function realizarConversion() {
    let temperaturaCelsius;
    let entradaValida = false;

  
    while (!entradaValida) {
       
        const input = prompt("Por favor, introduce la temperatura en grados Celsius:");

       
        if (input === null) {
            console.log("Conversión cancelada por el usuario.");
            return;
        }

        const entradaLimpia = input.trim();
        temperaturaCelsius = parseFloat(entradaLimpia);

       
        if (!isNaN(temperaturaCelsius) && entradaLimpia !== '') {
            entradaValida = true;
        } else {
           
            alert("ERROR: El dato introducido no es un número válido. Por favor, inténtalo de nuevo.");
            console.error("ERROR: Entrada no numérica o vacía detectada: " + input);
            
        }
    }

    
    const temperaturaKelvin = celsiusToKelvin(temperaturaCelsius);
    const temperaturaFahrenheit = celsiusToFahrenheit(temperaturaCelsius);


    console.log(`--- Conversión de ${temperaturaCelsius}°C ---`);
    console.log(`Grados Kelvin: ${temperaturaKelvin.toFixed(2)}`);
    console.log(`Grados Fahrenheit: ${temperaturaFahrenheit.toFixed(2)}`);
    console.log('------------------------------');

    const resultadosDiv = document.getElementById('resultados');

    if (resultadosDiv) {
        resultadosDiv.innerHTML = `
            <h2>Resultados de la Conversión</h2>
            <p><strong>Temperatura en Celsius:</strong> ${temperaturaCelsius.toFixed(2)} °C</p>
            <p><strong>Grados Kelvin:</strong> ${temperaturaKelvin.toFixed(2)} K</p>
            <p><strong>Grados Fahrenheit:</strong> ${temperaturaFahrenheit.toFixed(2)} °F</p>
        `;
    } else {
        console.warn("Advertencia: No se encontró un elemento con ID 'resultados' para mostrar en el DOM.");
    }
}

realizarConversion();