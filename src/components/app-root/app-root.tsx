import { Component, h } from '@stencil/core';
import { Router } from "../../";
import { Route, match } from "stencil-router-v2";

@Component({
  tag: 'app-root',
  styleUrl: 'app-root.scss',
  shadow: false,
})
export class AppRoot {
  render() {
    return (
      <div class="app-root min-h-screen bg-black text-white">
        <app-navbar />

        <main class="main-content p-6">
          <Router.Switch>
            <Route path="/">
              <home-page />
            </Route>

            <Route path="/resume">
              <resume-page />
            </Route>

            <Route path="/blog">
              <blog-page />
            </Route>

            <Route path="/contact">
              <contactme-page />
            </Route>

            <Route path={match("/profile/:name")}>
              {({ name }) => <app-profile name={name} />}
            </Route>
          </Router.Switch>
        </main>
      </div>
    );
  }
}
