/**
@license
©2023 Hyland Software, Inc. and its affiliates. All rights reserved. 
All Hyland product names are registered or unregistered trademarks of Hyland Software, Inc. or its affiliates.

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an "AS IS" BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.
*/
import { html } from '@polymer/polymer/lib/utils/html-tag.js';
import { mixinBehaviors } from '@polymer/polymer/lib/legacy/class.js';
import '@polymer/iron-icon/iron-icon.js';
import '@polymer/iron-icons/iron-icons.js';
import '@nuxeo/nuxeo-elements/nuxeo-connection.js';
import '@nuxeo/nuxeo-elements/nuxeo-element.js';
import '@nuxeo/nuxeo-elements/nuxeo-operation.js';
import '@polymer/paper-icon-button/paper-icon-button.js';
import '@polymer/polymer/lib/elements/dom-if.js';
import { NotifyBehavior } from '@nuxeo/nuxeo-elements/nuxeo-notify-behavior.js';
import { FiltersBehavior } from '../nuxeo-filters-behavior.js';
import { FormatBehavior } from '../nuxeo-format-behavior.js';
import { I18nBehavior } from '../nuxeo-i18n-behavior.js';
import '../nuxeo-icons.js';
import '../widgets/nuxeo-tooltip.js';
import './nuxeo-action-button-styles.js';
import '../nuxeo-button-styles.js';

{
  /**
   * A toggle button element for lock/unlock a document.
   *
   * Example:
   *
   *     <nuxeo-lock-toggle-button document="[[document]]"></nuxeo-lock-toggle-button>
   *
   * @appliesMixin Nuxeo.I18nBehavior
   * @appliesMixin Nuxeo.FiltersBehavior
   * @appliesMixin Nuxeo.FormatBehavior
   * @memberof Nuxeo
   * @demo demo/nuxeo-lock-toggle-button/index.html
   */
  class LockToggleButton extends mixinBehaviors(
    [NotifyBehavior, I18nBehavior, FiltersBehavior, FormatBehavior],
    Nuxeo.Element,
  ) {
    static get template() {
      return html`
        <style include="nuxeo-action-button-styles nuxeo-button-styles">
          :host([locked]) paper-icon-button {
            color: var(--icon-toggle-outline-color, var(--nuxeo-action-color-activated));
          }
        </style>

        <nuxeo-connection id="nxcon"></nuxeo-connection>

        <nuxeo-operation id="opLock" op="Document.Lock" input="[[document.uid]]" headers='{"fetch-document": "lock"}'>
        </nuxeo-operation>
        <nuxeo-operation
          id="opUnlock"
          op="Document.Unlock"
          input="[[document.uid]]"
          headers='{"fetch-document": "lock"}'
        >
        </nuxeo-operation>

        <dom-if if="[[_isAvailable(document, locked)]]">
          <template>
            <div class="action">
              <paper-icon-button icon="[[icon]]" noink aria-labelledby="label"></paper-icon-button>
              <span class="label" hidden$="[[!showLabel]]" id="label">[[_label]]</span>
              <nuxeo-tooltip>[[tooltip]]</nuxeo-tooltip>
            </div>
          </template>
        </dom-if>
      `;
    }

    static get is() {
      return 'nuxeo-lock-toggle-button';
    }

    static get properties() {
      return {
        /**
         * Input document.
         */
        document: {
          type: Object,
          observer: '_documentChanged',
        },

        /**
         * Icon to use (iconset_name:icon_name).
         */
        icon: {
          type: String,
          computed: '_computeIcon(locked)',
        },

        locked: {
          type: Boolean,
          notify: true,
          reflectToAttribute: true,
        },

        /**
         * The translated label to be displayed by the action.
         */
        tooltip: {
          type: String,
          notify: true,
          computed: '_computeTooltip(locked, i18n, document)',
        },

        /**
         * `true` if the action should display the label, `false` otherwise.
         */
        showLabel: {
          type: Boolean,
          value: false,
        },

        _label: {
          type: String,
          computed: '_computeLabel(locked, i18n)',
        },
      };
    }

    ready() {
      super.ready();
      this.addEventListener('click', this._toggle);
    }

    _isAvailable(doc, locked) {
      return (
        doc &&
        !doc.isVersion &&
        !this.isImmutable(doc) &&
        doc.type !== 'Root' &&
        // XXX To be removed after NXP-27822 being solved.
        (this.hasPermission(doc, 'Write') || (locked && this.hasPermission(doc, 'Read')))
      );
    }

    _toggle() {
      if (!this.locked && this._canLock()) {
        this.$.opLock
          .execute()
          .then((doc) => {
            this.locked = true;
            this.dispatchEvent(
              new CustomEvent('document-locked', {
                composed: true,
                bubbles: true,
                detail: { doc },
              }),
            );
          })
          .catch(this._handleError.bind(this));
      } else if (this._canUnlock()) {
        this.$.opUnlock
          .execute()
          .then((doc) => {
            this.locked = false;
            this.dispatchEvent(
              new CustomEvent('document-unlocked', {
                composed: true,
                bubbles: true,
                detail: { doc },
              }),
            );
          })
          .catch(this._handleError.bind(this));
      }
    }

    _handleError(err) {
      const errorKey = `lockToggleButton.${this.locked ? 'unlock' : 'lock'}.error`;
      let message;
      switch (err.response.status) {
        case 403:
          message = this.i18n(`${errorKey}.noPermissions`);
          break;
        case 409:
          message = this.i18n(`${errorKey}.${this.locked ? 'lockedByAnotherUser' : 'alreadyLocked'}`);
          break;
        default:
          message = this.i18n(`${errorKey}.unexpectedError`);
      }
      this.notify({ message });
    }

    _computeTooltip(locked) {
      if (locked && this.document.lockOwner && this.document.lockCreated) {
        return this.i18n(
          'lockToggleButton.tooltip.lockedBy',
          this.document.lockOwner,
          this.formatDate(this.document.lockCreated),
        );
      }
      return this.i18n(`lockToggleButton.tooltip.${locked ? 'unlock' : 'lock'}`);
    }

    _computeLabel(locked) {
      return this.i18n(`lockToggleButton.tooltip.${locked ? 'unlock' : 'lock'}`);
    }

    _computeIcon(locked) {
      return locked ? 'nuxeo:lock' : 'nuxeo:unlock';
    }

    _documentChanged() {
      this.locked = !!(this.document && this.document.lockCreated);
    }

    _canLock() {
      return this.$.nxcon.connect().then((currentUser) => {
        if (this.document.isProxy || this.document.isVersion) {
          return false;
        }
        return (
          currentUser.isAdministrator ||
          this.document.contextParameters.permissions.includes('Everything') ||
          this.document.contextParameters.permissions.includes('Write')
        );
      });
    }

    _canUnlock() {
      return this.$.nxcon.connect().then((currentUser) => {
        if (this.document.isProxy) {
          return false;
        }
        return (
          (currentUser.isAdministrator || this.document.contextParameters.permissions.includes('Everything')
            ? true
            : this._username(currentUser) === this.document.lockOwner &&
              this.document.contextParameters.permissions.includes('Write')) && !document.isVersion
        );
      });
    }

    /**
     * Returns the username of a user entity. `lockOwner` holds the username, while the entity `id` is a generated
     * UID when the user/group external id is enabled (NXP-33313).
     */
    _username(user) {
      return user && (user.name || (user.properties && user.properties.username) || user.id);
    }
  }

  customElements.define(LockToggleButton.is, LockToggleButton);
  Nuxeo.LockToggleButton = LockToggleButton;
}
