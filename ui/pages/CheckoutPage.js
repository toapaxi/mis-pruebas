// Pantallas del pago: datos (/checkout-step-one.html), resumen (/checkout-step-two.html)
// y confirmación (/checkout-complete.html). Se agrupan porque forman un solo flujo.
class CheckoutPage {
  constructor(page) {
    this.page = page;
    // Paso 1: datos del comprador
    this.nombre = page.locator('[data-test="firstName"]');
    this.apellido = page.locator('[data-test="lastName"]');
    this.codigoPostal = page.locator('[data-test="postalCode"]');
    this.botonContinuar = page.locator('[data-test="continue"]');
    // Paso 2: resumen
    this.productos = page.locator('[data-test="cart-list"] [data-test="inventory-item-name"]');
    this.precios = page.locator('[data-test="inventory-item-price"]');
    this.total = page.locator('[data-test="total-label"]');
    this.botonFinalizar = page.locator('[data-test="finish"]');
    // Confirmación
    this.mensajeFinal = page.locator('[data-test="complete-header"]');
  }

  async completarDatos(nombre, apellido, codigoPostal) {
    await this.nombre.fill(nombre);
    await this.apellido.fill(apellido);
    await this.codigoPostal.fill(codigoPostal);
    await this.botonContinuar.click();
  }

  async finalizar() {
    await this.botonFinalizar.click();
  }
}

module.exports = { CheckoutPage };
