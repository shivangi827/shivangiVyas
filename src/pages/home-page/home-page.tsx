import { Component, h } from '@stencil/core';

@Component({
  tag: 'home-page',
  shadow: false
})
export class HomePage {
  render() {
    return (
      <main>
        <app-home></app-home>
      </main>
    );
  }
}
