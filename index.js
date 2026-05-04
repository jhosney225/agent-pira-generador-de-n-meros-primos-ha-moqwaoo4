```javascript
const readline = require('readline');

// Función para verificar si un número es primo
function esPrimo(num) {
  if (num <= 1) return false;
  if (num <= 3) return true;
  if (num % 2 === 0 || num % 3 === 0) return false;
  
  for (let i = 5; i * i <= num; i += 6) {
    if (num % i === 0 || num % (i + 2) === 0) {
      return false;
    }
  }
  return true;
}

// Función para generar todos los números primos hasta N
function generarPrimosHastaN(n) {
  if (n < 2) {
    return [];
  }
  
  const primos = [];
  for (let i = 2; i <= n; i++) {
    if (esPrimo(i)) {
      primos.push(i);
    }
  }
  return primos;
}

// Función para generar primos usando la Criba de Eratóstenes (más eficiente)
function generarPrimosCriba(n) {
  if (n < 2) {
    return [];
  }
  
  const criba = new Array(n + 1).fill(true);
  criba[0] = false;
  criba[1] = false;
  
  for (let i = 2; i * i <= n; i++) {
    if (criba[i]) {
      for (let j = i * i; j <= n; j += i) {
        criba[j] = false;
      }
    }
  }
  
  const primos = [];
  for (let i = 2; i <= n; i++) {
    if (criba[i]) {
      primos.push(i);
    }
  }
  return primos;
}

// Función para mostrar estadísticas de los primos
function mostrarEstadisticas(primos, n) {
  console.log('\n' + '='.repeat(50));
  console.log('ESTADÍSTICAS DE NÚMEROS PRIMOS HASTA ' + n);
  console.log('='.repeat(50));
  console.log('Total de primos encontrados: ' + primos.length);
  console.log('Densidad de primos: ' + (primos.length / n * 100).toFixed(2) + '%');
  
  if (primos.length > 0) {
    console.log('Primer primo: ' + primos[0]);
    console.log('Último primo: ' + primos[primos.length - 1]);
    
    // Calcular promedio de diferencias entre primos consecutivos
    if (primos.length > 1) {
      let sumaDiferencias = 0;
      for (let i = 1; i < primos.length; i++) {
        sumaDiferencias += primos[i] - primos[i - 1];
      }
      const promedioDiferencias = sumaDiferencias / (primos.length - 1);
      console.log('Diferencia promedio entre primos consecutivos: ' + promedioDiferencias.toFixed(2));
    }
  }
  console.log('='.repeat(50) + '\n');
}

// Función para mostrar los primos de forma formateada
function mostrarPrimos(primos) {
  if (primos.length === 0) {
    console.log('No hay números primos para mostrar.');
    return;
  }
  
  console.log('\nNúmeros primos encontrados:');
  console.log(primos.join(', '));
}

// Función principal interactiva
function main() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });
  
  console.log('\n' + '='.repeat(50));
  console.log('GENERADOR DE NÚMEROS PRIMOS');
  console.log('='.repeat(50) + '\n');
  
  rl.question('Ingresa el número N (límite superior): ', (input) => {
    const n = parseInt(input, 10);
    
    if (isNaN(n) || n < 0) {
      console.log('Error: Debes ingresar un número válido mayor o igual a 0.');
      rl.close();
      return;
    }
    
    console.log('\nGenerando números primos hasta ' + n + '...\n');
    
    // Medir tiempo de ejecución
    const inicio = Date.now();
    const primos = generarPrimosCriba(n);
    const fin = Date.now();
    
    console.log('Tiempo de ejecución: ' + (fin - inicio) + ' ms');
    
    // Mostrar resultados
    mostrarPrimos(primos);
    mostrarEstadisticas(primos, n);
    
    // Preguntar si desea continuar
    rl.question('¿Deseas generar primos hasta otro número? (s/n): ', (respuesta) => {
      if (respuesta.toLowerCase() === 's') {
        rl.close();
        main(); // Recursión para volver a ejecutar
      } else {
        console.log('\n¡Hasta luego!\n');
        rl.close();
      }
    });
  });
}

// Demostración automática si no hay entrada interactiva
if (process.argv.length > 2 && process.argv[2] === '--demo') {
  console.log('\n' + '='.repeat(50));
  console.log('DEMOSTRACIÓN - GENERADOR DE NÚMEROS PRIMOS');
  console.log('='.repeat(50) + '\n');
  
  const numeros = [10, 50, 100, 1000];
  
  numeros.forEach(n =>