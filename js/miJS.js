const tasas = {
  USD: 0.054,
  EUR: 0.052,
  GBP: 0.045,
  JPY: 8.6
};

const banderas = {
  USD: "img/usa.png",
  EUR: "img/esp.png",
  GBP: "img/reu.png",
  JPY: "img/jap.png"
};

class Conversor{
    constructor(c, m){
        this.cantidad = c;
        this.moneda = m;
    }
    //metodos
    //calcular el pago mensual
    calcularConversion(){
        const resultado = this.cantidad * this.moneda;

        return resultado.toFixed(2);
    }

    //resumen
    resumen(){
        const cambio = this.calcularConversion();
        return `
        Cantidad en MXN : $ ${this.cantidad} <br>
        Moneda: ${this.moneda} % <br>
        Cambio total: $ ${cambio} <br>
        `;
    }
}


document.getElementById('formaConversor').addEventListener("submit", function(e){
  e.preventDefault();

  const cantidad = parseFloat(document.getElementById('cantidad').value);
  const monedaSeleccionada = document.getElementById('moneda').value;
  const tasa = tasas[monedaSeleccionada];
  const bandera = banderas[monedaSeleccionada];

  const objConversor = new Conversor(cantidad, tasa);

    //mostar resultado
  document.getElementById('resumen').innerHTML = `
    <div style="display:flex; align-items:center; gap:10px;">
      <img src="${bandera}" alt="Bandera ${monedaSeleccionada}" width="40">
      <h3>${monedaSeleccionada}</h3>
    </div>
    <strong>Cantidad en MXN:</strong> $${cantidad} <br>
    <strong>Cambio total:</strong> $${objConversor.calcularConversion()}
  `;
});