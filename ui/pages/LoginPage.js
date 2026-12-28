// Pantalla de inicio de sesión (/).
class LoginPage {
  constructor(page) {
    this.page = page;
    this.usuario = page.locator('[data-test="username"]');
    this.clave = page.locator('[data-test="password"]');
    this.botonEntrar = page.locator('[data-test="login-button"]');
    this.mensajeError = page.locator('[data-test="error"]');
  }

  async abrir() {
    await this.page.goto('/');
  }

  async entrar(usuario, clave) {
    await this.usuario.fill(usuario);
    await this.clave.fill(clave);
    await this.botonEntrar.click();
  }
}

module.exports = { LoginPage };
