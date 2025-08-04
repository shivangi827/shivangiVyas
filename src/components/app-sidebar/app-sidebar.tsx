import { Component, h, State } from '@stencil/core';

@Component({
  tag: 'app-sidebar',
  styleUrl: 'app-sidebar.scss',
  shadow: false,
})
export class AppSidebar {
  @State() showContacts = false;

  toggleContacts = () => {
    this.showContacts = !this.showContacts;
  };

  render() {
    return (
      <aside class={`sidebar ${this.showContacts ? 'active' : ''}`} data-sidebar>
        <div class="sidebar-info">
          <figure class="avatar-box">
            <img src="/assets/profile-photo.png" alt="Shivangi Vyas" width="80" />
          </figure>

          <div class="info-content">
            <h1 class="name">Shivangi Vyas</h1>
            <p class="title">Software Engineer</p>
          </div>

          <button class="info_more-btn" onClick={this.toggleContacts}>
            <span>{this.showContacts ? 'Hide Contacts' : 'Show Contacts'}</span>
            <ion-icon name={this.showContacts ? 'chevron-up' : 'chevron-down'}></ion-icon>
          </button>
        </div>

        <div class="sidebar-info_more">
          <div class="separator"></div>

          <ul class="contacts-list">
            <li class="contact-item">
              <div class="icon-box">
                <ion-icon name="mail-outline"></ion-icon>
              </div>
              <div class="contact-info">
                <p class="contact-title">Email</p>
                <a href="mailto:shivangivyas.278@gmail.com">shivangivyas.278@gmail.com</a>
              </div>
            </li>

            <li class="contact-item">
              <div class="icon-box">
                <ion-icon name="logo-linkedin"></ion-icon>
              </div>
              <div class="contact-info">
                <p class="contact-title">LinkedIn</p>
                <a href="https://linkedin.com/in/vyas-shivangi" target="_blank">vyas-shivangi</a>
              </div>
            </li>
          </ul>
        </div>
      </aside>
    );
  }
}