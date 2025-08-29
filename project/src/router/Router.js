import { HomePage } from '../pages/HomePage.js'
import { LoginPage } from '../pages/LoginPage.js'
import { RegisterPage } from '../pages/RegisterPage.js'
import { TestPage } from '../pages/TestPage.js'
import { ResultsPage } from '../pages/ResultsPage.js'
import { ModulesPage } from '../pages/ModulesPage.js'
import { AdminPage } from '../pages/AdminPage.js'

export class Router {
  constructor() {
    this.routes = {
      '/': () => this.redirect('/login'),
      '/login': () => new LoginPage(),
      '/register': () => new RegisterPage(),
      '/home': () => new HomePage(),
      '/test': () => new TestPage(),
      '/results': () => new ResultsPage(),
      '/modules': () => new ModulesPage(),
      '/admin': () => new AdminPage()
    }
    
    this.currentPage = null
  }

  init() {
    window.addEventListener('hashchange', () => this.handleRoute())
    window.addEventListener('load', () => this.handleRoute())
  }

  handleRoute() {
    const path = window.location.hash.slice(1) || '/'
    const route = this.routes[path]
    
    if (route) {
      this.loadPage(route())
    } else {
      this.navigate('/login')
    }
  }

  loadPage(page) {
    const app = document.getElementById('app')
    if (this.currentPage && this.currentPage.cleanup) {
      this.currentPage.cleanup()
    }
    
    if (page && page.render) {
      app.innerHTML = page.render()
      if (page.afterRender) {
        page.afterRender()
      }
    }
    
    this.currentPage = page
  }

  navigate(path) {
    window.location.hash = `#${path}`
  }

  redirect(path) {
    this.navigate(path)
  }
}