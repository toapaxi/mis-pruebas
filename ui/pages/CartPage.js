// Pantalla del carrito (/cart.html).
class CartPage {
  constructor(page) {
    this.page = page;
    // Solo los nombres dentro de la lista del carrito: el catálogo también los muestra
    // y, justo después de navegar, todavía puede estar en pantalla.
    this.productos = page.locator('[data-test="cart-list"] [data-test="inventory-item-name"]');
    this.botonPagar = page.locator('[data-test="checkout"]');
  }

  async irAPagar() {
    await this.botonPagar.click();
  }
}

module.exports = { CartPage };
