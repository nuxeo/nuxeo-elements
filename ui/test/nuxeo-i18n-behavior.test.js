/**
@license
©2026 Hyland Software, Inc. and its affiliates. All rights reserved.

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
import { fixture, html } from '@nuxeo/testing-helpers';
import { Polymer } from '@polymer/polymer/polymer-legacy.js';
import { I18nBehavior, XHRLocaleResolver, setI18n } from '../nuxeo-i18n-behavior.js';

window.Polymer = Polymer;

Polymer({
  is: 'nuxeo-i18n-behavior-host',
  behaviors: [I18nBehavior],
});

suite('Nuxeo.I18nBehavior', () => {
  let originalLanguage;
  let originalEn;
  let originalFr;
  let originalTranslate;
  let originalResolver;

  setup(() => {
    originalLanguage = window.nuxeo.I18n.language;
    originalEn = window.nuxeo.I18n.en;
    originalFr = window.nuxeo.I18n.fr;
    originalTranslate = window.nuxeo.I18n.translate;
    originalResolver = window.nuxeo.I18n.localeResolver;
    window.nuxeo.I18n.en = {};
    window.nuxeo.I18n.language = 'en';
  });

  teardown(() => {
    window.nuxeo.I18n.language = originalLanguage;
    window.nuxeo.I18n.en = originalEn;
    window.nuxeo.I18n.fr = originalFr;
    window.nuxeo.I18n.translate = originalTranslate;
    window.nuxeo.I18n.localeResolver = originalResolver;
  });

  suite('translate', () => {
    test('returns the key when no translation exists', () => {
      expect(window.nuxeo.I18n.translate('not.found')).to.equal('not.found');
    });

    test('returns the value of a known key', () => {
      window.nuxeo.I18n.en['hello'] = 'Hello';
      expect(window.nuxeo.I18n.translate('hello')).to.equal('Hello');
    });

    test('substitutes positional parameters {0}, {1}, …', () => {
      window.nuxeo.I18n.en['greet'] = 'Hi {0}, you have {1} messages';
      expect(window.nuxeo.I18n.translate('greet', 'Ada', 3)).to.equal('Hi Ada, you have 3 messages');
    });

    test('falls back to the key when language is unset', () => {
      window.nuxeo.I18n.language = '';
      expect(window.nuxeo.I18n.translate('something')).to.equal('something');
    });
  });

  suite('I18nBehavior properties / lifecycle', () => {
    test('exposes the translate function as `i18n` on the host', async () => {
      const host = await fixture(html`
        <nuxeo-i18n-behavior-host></nuxeo-i18n-behavior-host>
      `);
      expect(host.i18n).to.equal(window.nuxeo.I18n.translate);
    });

    test('refreshI18n re-binds when translate is replaced', async () => {
      const host = await fixture(html`
        <nuxeo-i18n-behavior-host></nuxeo-i18n-behavior-host>
      `);
      const newTranslate = (key) => `T:${key}`;
      window.nuxeo.I18n.translate = newTranslate;
      host.refreshI18n();
      expect(host.i18n).to.equal(newTranslate);
    });

    test('listens for the i18n-locale-loaded event and refreshes', async () => {
      const host = await fixture(html`
        <nuxeo-i18n-behavior-host></nuxeo-i18n-behavior-host>
      `);
      window.nuxeo.I18n.translate = (key) => `XX:${key}`;
      document.dispatchEvent(new Event('i18n-locale-loaded'));
      expect(host.i18n('greet')).to.equal('XX:greet');
    });

    suite('document listener lifecycle (WEBUI-2411)', () => {
      const countCalls = (spy) => spy.getCalls().filter((c) => c.args[0] === 'i18n-locale-loaded').length;
      let addSpy;
      let removeSpy;

      setup(() => {
        addSpy = sinon.spy(document, 'addEventListener');
        removeSpy = sinon.spy(document, 'removeEventListener');
      });

      teardown(() => {
        addSpy.restore();
        removeSpy.restore();
      });

      test('an element that is created but never attached registers no document listener', () => {
        document.createElement('nuxeo-i18n-behavior-host');
        expect(countCalls(addSpy)).to.equal(0);
      });

      test('registers once on attach and removes the same listener on detach', async () => {
        const host = await fixture(html`
          <nuxeo-i18n-behavior-host></nuxeo-i18n-behavior-host>
        `);
        expect(countCalls(addSpy)).to.equal(1);
        const added = addSpy.getCalls().find((c) => c.args[0] === 'i18n-locale-loaded').args[1];
        host.parentNode.removeChild(host);
        expect(countCalls(removeSpy)).to.equal(1);
        expect(removeSpy.getCalls().find((c) => c.args[0] === 'i18n-locale-loaded').args[1]).to.equal(added);
      });

      test('does not accumulate listeners over repeated attach / detach cycles', async () => {
        const host = document.createElement('nuxeo-i18n-behavior-host');
        for (let i = 0; i < 10; i++) {
          document.body.appendChild(host);
          document.body.removeChild(host);
        }
        expect(countCalls(addSpy)).to.equal(10);
        expect(countCalls(removeSpy)).to.equal(10);
      });

      test('a detached element no longer reacts to the i18n-locale-loaded event', async () => {
        const host = await fixture(html`
          <nuxeo-i18n-behavior-host></nuxeo-i18n-behavior-host>
        `);
        const initial = host.i18n;
        host.parentNode.removeChild(host);
        window.nuxeo.I18n.translate = (key) => `XX:${key}`;
        document.dispatchEvent(new Event('i18n-locale-loaded'));
        // observe the effect rather than a spy: created() already bound the original refreshI18n into the listener,
        // so a spy installed afterwards would be bypassed even by a leaked listener
        expect(host.i18n).to.equal(initial);
        expect(host.i18n).to.not.equal(window.nuxeo.I18n.translate);
      });

      test('a re-attached element picks up a locale change that happened while it was detached', async () => {
        const host = await fixture(html`
          <nuxeo-i18n-behavior-host></nuxeo-i18n-behavior-host>
        `);
        const parent = host.parentNode;
        parent.removeChild(host);
        const newTranslate = (key) => `FR:${key}`;
        window.nuxeo.I18n.translate = newTranslate;
        document.dispatchEvent(new Event('i18n-locale-loaded'));
        parent.appendChild(host);
        expect(host.i18n).to.equal(newTranslate);
        // ...and it follows later changes again
        const later = (key) => `DE:${key}`;
        window.nuxeo.I18n.translate = later;
        document.dispatchEvent(new Event('i18n-locale-loaded'));
        expect(host.i18n).to.equal(later);
      });
    });
  });

  suite('setI18n', () => {
    test('merges values into window.nuxeo.I18n and dispatches the loaded event', () => {
      const spy = sinon.spy();
      document.addEventListener('i18n-locale-loaded', spy);
      setI18n({ language: 'fr', fr: { hello: 'Bonjour' } });
      try {
        expect(window.nuxeo.I18n.language).to.equal('fr');
        expect(window.nuxeo.I18n.fr.hello).to.equal('Bonjour');
        expect(spy.calledOnce).to.be.true;
      } finally {
        document.removeEventListener('i18n-locale-loaded', spy);
      }
    });
  });

  suite('XHRLocaleResolver', () => {
    let server;

    setup(() => {
      server = sinon.fakeServer.create();
      server.respondImmediately = true;
    });

    teardown(() => {
      server.restore();
    });

    test('loads the requested locale file', async () => {
      window.nuxeo.I18n.language = 'fr';
      const dict = { hello: 'Bonjour' };
      server.respondWith('GET', '/i18n/messages-fr.json', [
        200,
        { 'Content-Type': 'application/json' },
        JSON.stringify(dict),
      ]);
      const resolver = XHRLocaleResolver('/i18n');
      await resolver();
      expect(window.nuxeo.I18n.fr).to.deep.equal(dict);
      expect(window.nuxeo.I18n.language).to.equal('fr');
    });

    test('uses the reference messages.json for english', async () => {
      window.nuxeo.I18n.language = 'en';
      const dict = { hello: 'Hello' };
      server.respondWith('GET', '/i18n/messages.json', [
        200,
        { 'Content-Type': 'application/json' },
        JSON.stringify(dict),
      ]);
      const resolver = XHRLocaleResolver('/i18n');
      await resolver();
      expect(window.nuxeo.I18n.en).to.deep.equal(dict);
    });

    test('strips regional prefix when language starts with "en-"', async () => {
      window.nuxeo.I18n.language = 'en-US';
      server.respondWith('GET', '/i18n/messages.json', [
        200,
        { 'Content-Type': 'application/json' },
        JSON.stringify({ key: 'val' }),
      ]);
      const resolver = XHRLocaleResolver('/i18n');
      await resolver();
      expect(window.nuxeo.I18n.language).to.equal('en');
    });

    test('falls back to the english reference file on 404', async () => {
      window.nuxeo.I18n.language = 'xx';
      server.respondWith('GET', '/i18n/messages-xx.json', [404, {}, 'not found']);
      server.respondWith('GET', '/i18n/messages.json', [
        200,
        { 'Content-Type': 'application/json' },
        JSON.stringify({ hello: 'Hello' }),
      ]);
      const resolver = XHRLocaleResolver('/i18n');
      await resolver();
      expect(window.nuxeo.I18n.language).to.equal('en');
      expect(window.nuxeo.I18n.en).to.deep.equal({ hello: 'Hello' });
    });
  });

  suite('loadLocale', () => {
    test('returns a never-resolving promise when no resolver is configured', () => {
      window.nuxeo.I18n.localeResolver = null;
      const result = window.nuxeo.I18n.loadLocale();
      expect(result).to.be.an.instanceof(Promise);
    });

    test('runs the resolver and dispatches i18n-locale-loaded', async () => {
      const spy = sinon.spy();
      document.addEventListener('i18n-locale-loaded', spy);
      try {
        window.nuxeo.I18n.localeResolver = () => Promise.resolve();
        await window.nuxeo.I18n.loadLocale();
        expect(spy.calledOnce).to.be.true;
      } finally {
        document.removeEventListener('i18n-locale-loaded', spy);
      }
    });
  });
});

suite('Nuxeo.I18nBehavior extras', () => {
  let origLang;
  let origTranslate;
  let origLocaleResolver;

  setup(() => {
    origLang = window.nuxeo.I18n.language;
    origTranslate = window.nuxeo.I18n.translate;
    origLocaleResolver = window.nuxeo.I18n.localeResolver;
  });

  teardown(() => {
    window.nuxeo.I18n.language = origLang;
    window.nuxeo.I18n.translate = origTranslate;
    window.nuxeo.I18n.localeResolver = origLocaleResolver;
  });

  suite('translate', () => {
    test('returns key when no translation exists', () => {
      const result = window.nuxeo.I18n.translate('some.missing.key');
      expect(result).to.equal('some.missing.key');
    });

    test('returns translated value for current language', () => {
      window.nuxeo.I18n.language = 'en';
      window.nuxeo.I18n.en = window.nuxeo.I18n.en || {};
      window.nuxeo.I18n.en['test.key'] = 'Hello';
      expect(window.nuxeo.I18n.translate('test.key')).to.equal('Hello');
      delete window.nuxeo.I18n.en['test.key'];
    });

    test('substitutes numbered parameters', () => {
      window.nuxeo.I18n.language = 'en';
      window.nuxeo.I18n.en = window.nuxeo.I18n.en || {};
      window.nuxeo.I18n.en['test.param'] = 'Hi {0} from {1}';
      const result = window.nuxeo.I18n.translate('test.param', 'Alice', 'Bob');
      expect(result).to.equal('Hi Alice from Bob');
      delete window.nuxeo.I18n.en['test.param'];
    });

    test('defaults to "en" when language is null', () => {
      window.nuxeo.I18n.language = null;
      window.nuxeo.I18n.en = window.nuxeo.I18n.en || {};
      window.nuxeo.I18n.en['fallback.key'] = 'Fallback';
      expect(window.nuxeo.I18n.translate('fallback.key')).to.equal('Fallback');
      delete window.nuxeo.I18n.en['fallback.key'];
    });

    test('returns key when language has no translations', () => {
      window.nuxeo.I18n.language = 'zz';
      const result = window.nuxeo.I18n.translate('unknown.key');
      expect(result).to.equal('unknown.key');
    });
  });

  suite('loadLocale', () => {
    test('returns pending promise when no localeResolver', () => {
      window.nuxeo.I18n.localeResolver = null;
      const result = window.nuxeo.I18n.loadLocale();
      expect(result).to.be.a('promise');
    });

    test('dispatches i18n-locale-loaded on resolve', (done) => {
      const handler = () => {
        document.removeEventListener('i18n-locale-loaded', handler);
        done();
      };
      document.addEventListener('i18n-locale-loaded', handler);
      window.nuxeo.I18n.localeResolver = () => Promise.resolve();
      window.nuxeo.I18n.loadLocale();
    });
  });
});
