// Lógica para actualizar valores del slider
document.addEventListener("DOMContentLoaded", () => {
  const minInput = document.getElementById('minPrice');
  const maxInput = document.getElementById('maxPrice');
  const minVal = document.getElementById('minVal');
  const maxVal = document.getElementById('maxVal');

  if (minInput && maxInput && minVal && maxVal) {
    const updateSlider = () => {
      let min = parseInt(minInput.value);
      let max = parseInt(maxInput.value);

      // Asegurar que min no sea mayor que max
      if (min > max) {
        [min, max] = [max, min];
        minInput.value = min;
        maxInput.value = max;
      }

      minVal.textContent = `${min}$`;
      maxVal.textContent = `${max}$`;
    };

    minInput.addEventListener("input", updateSlider);
    maxInput.addEventListener("input", updateSlider);
  }
});