'use strict';

/**
 * Calcula la propina en función del consumo y el porcentaje.
 * @param {number} billAmount - Total consumido (>= 0)
 * @param {number} tipPercentage - Porcentaje de propina (>= 0)
 * @returns {number} Valor de la propina
 */
function calculateTip(billAmount, tipPercentage) {
  return billAmount * (tipPercentage / 100);
}

module.exports = { calculateTip };

// --- Ejemplos de uso (salida esperada en comentarios) ---
console.log(calculateTip(100, 10));     // 10
console.log(calculateTip(1524.33, 25 )); // 381.0825
