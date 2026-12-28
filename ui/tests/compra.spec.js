const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');

test('un usuario compra la mochila de principio a fin', async ({ page }) => {
  const login = new LoginPage(page);
  const catalogo = new InventoryPage(page);
  const carrito = new CartPage(page);
  const pago = new CheckoutPage(page);

  // Entrar
  await login.abrir();
  await login.entrar('standard_user', 'secret_sauce');
  await expect(page).toHaveURL(/inventory\.html/);

  // Agregar al carrito
  await catalogo.agregarMochila();
  await expect(catalogo.contadorCarrito).toHaveText('1');
  await catalogo.abrirCarrito();
  await expect(page).toHaveURL(/cart\.html/);
  await expect(carrito.productos).toHaveText('Sauce Labs Backpack');

  // Completar datos
  await carrito.irAPagar();
  await expect(page).toHaveURL(/checkout-step-one\.html/);
  await pago.completarDatos('Ana', 'Pérez', '010101');
  await expect(pago.total).toHaveText('Total: $32.39');

  // Revisar el resumen
  await expect(page).toHaveURL(/checkout-step-two\.html/);
  await expect(pago.productos).toHaveText('Sauce Labs Backpack');
  await expect(pago.precios).toHaveText('$29.99');
  await expect(pago.total).toHaveText('Total: $32.39');

  // Finalizar
  await pago.finalizar();
  await expect(page).toHaveURL(/checkout-complete\.html/);
  await expect(pago.mensajeFinal).toHaveText('Thank you for your order!');
  await expect(catalogo.contadorCarrito).toHaveCount(0);
});
