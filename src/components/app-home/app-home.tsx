import { Component, h } from '@stencil/core';

@Component({
  tag: 'app-home',
  styleUrl: 'app-home.scss',
  shadow: false,
})
export class AppHome {
  render() {
    return (
      <section class="home-wrapper">
        {/* Left column with avatar, name, title, contact info */}
        <aside class="left-column">
          <figure class="avatar-box">
            <img src="/assets/profile-picture.jpg" alt="Shivangi Vyas" class="avatar" />
          </figure>

          <div class="info-content">
            <h1 class="name">Shivangi Vyas</h1>
            <p class="title">Software Engineer</p>

            <div class="contact-info">
              <div class="contact-row">
                <ion-icon name="location-outline" class="contact-icon"></ion-icon>
                <span>Seattle, WA</span>
              </div>

              <div class="contact-row">
                <ion-icon name="logo-linkedin" class="contact-icon"></ion-icon>
                <a href="https://www.linkedin.com/in/vyas-shivangi/" target="_blank" rel="noopener noreferrer">
                  vyas-shivangi
                </a>
              </div>

              <div class="contact-row">
                <ion-icon name="mail-outline" class="contact-icon"></ion-icon>
                <a href="mailto:shivangivyas.278@gmail.com">shivangivyas.278@gmail.com</a>
              </div>
            </div>
          </div>
        </aside>

        {/* Right column with bio and action buttons */}
        <section class="right-column">
          <p class="bio">
            I build thoughtful, scalable software. From backend architecture to frontend UX, I’ve contributed to
            high-impact systems at Amazon and Goldman Sachs. Currently exploring GenAI and system design at scale.
          </p>

          <div class="actions">
            <a href="/resume" class="btn btn-outline btn-custom-hover">View Resume</a>
            <a href="/contact" class="btn btn-primary btn-custom-hover">Contact Me</a>
          </div>
        </section>
      </section>
    );
  }
}
