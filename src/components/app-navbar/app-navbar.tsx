import { Component, h } from '@stencil/core';
import { Router } from '../../';

@Component({
  tag: 'app-navbar',
  styleUrl: 'app-navbar.scss',
  shadow: false,
})
export class AppNavbar {
  private navigate(path: string) {
    Router.push(path);
  }

  render() {
    return (
      <nav class="navbar">
        <button onClick={() => this.navigate('/resume')} class="nav-button">Resume</button>
        <button onClick={() => this.navigate('/blog')} class="nav-button">Blog</button>
        <button onClick={() => this.navigate('/contact')} class="nav-button">Contact Me</button>
      </nav>
    );
  }
}
