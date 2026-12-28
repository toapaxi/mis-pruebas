// Pantalla del catálogo (/inventory.html).
class InventoryPage {
  constructor(page) {
    this.page = page;
    // El contador y el enlace están en la cabecera: existen en todas las pantallas tras entrar.
    this.contadorCarrito = page.locator('[data-test="shopping-cart-badge"]');
    this.enlaceCarrito = page.locator('[data-test="shopping-cart-link"]');
    this.botonAgregarMochila = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
  }

  async agregarMochila() {
    await this.botonAgregarMochila.click();
  }

  async abrirCarrito() {
    await this.enlaceCarrito.click();
  }
}

module.exports = { InventoryPage };
