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
import { fixture, html, timePasses } from '@nuxeo/testing-helpers';
import { dom } from '@polymer/polymer/lib/legacy/polymer.dom.js';
import '../widgets/nuxeo-user-suggestion.js';

suite('nuxeo-user-suggestion', () => {
  test('prefixed mode intialization', async () => {
    // REST user / group entities (e.g. a resolved document property): with the user/group external id enabled
    // (NXP-33313) their `id` is a generated UID, while the selected value must be the username / group name
    const value = [
      {
        'entity-type': 'user',
        extendedGroups: [
          {
            label: 'My awesome group',
            name: 'awesome',
            url: 'group/awesome',
          },
        ],
        id: '01a230da-1637-759d-a8ae-685d80d3efb0',
        name: 'jdoe',
        isAdministrator: false,
        isAnonymous: false,
        properties: {
          company: 'nuxeo',
          email: 'jdoe@nuxeo.com',
          firstName: 'John',
          groups: ['awesome'],
          lastName: 'Doe',
          tenantId: null,
          username: 'jdoe',
        },
      },
      {
        company: 'Nux',
        displayIcon: true,
        displayLabel: 'Bob Jones',
        email: 'bob@jones.com',
        'entity-type': 'user',
        firstName: 'Bob',
        groups: [],
        id: 'bjones',
        lastName: 'Jones',
        prefixed_id: 'user:bjones',
        tenantId: null,
        type: 'USER_TYPE',
        username: 'bjones',
      },
      {
        'entity-type': 'group',
        grouplabel: 'Awesome group',
        groupname: 'awesome',
        id: '01a230d9-a5d4-723f-8016-493bb450b836',
        name: 'awesome',
        properties: {
          description: 'Group of awesome users',
          grouplabel: 'Awesome group',
          groupname: 'awesome',
          tenantId: null,
        },
      },
    ];
    const prefixedWidget = await fixture(html`
      <nuxeo-user-suggestion multiple prefixed .value="${value}"></nuxeo-user-suggestion>
    `);
    await timePasses(100);

    const s2 = dom(prefixedWidget.root).querySelector('#s2');
    const items = dom(s2.root).querySelectorAll('.selectivity-multiple-selected-item');

    expect(items.length).to.be.equal(3);
    expect(items[0].textContent).to.be.equal('John Doe');
    expect(items[1].textContent).to.be.equal('Bob Jones');
    expect(items[2].textContent).to.be.equal('Awesome group');
    // the ids that are submitted once the selection changes
    expect(s2._selectivity.getValue()).to.deep.equal(['user:jdoe', 'user:bjones', 'group:awesome']);
  });
});

suite('nuxeo-user-suggestion extras', () => {
  let el;

  setup(async () => {
    el = await fixture(
      html`
        <nuxeo-user-suggestion></nuxeo-user-suggestion>
      `,
    );
  });

  suite('_selectionFormatter', () => {
    test('returns firstName + lastName for user entity with both', () => {
      const item = {
        'entity-type': 'user',
        properties: { firstName: 'John', lastName: 'Doe' },
      };
      const result = el._selectionFormatter(item);
      expect(result).to.include('John Doe');
    });

    test('returns grouplabel for group entity with grouplabel', () => {
      const item = { 'entity-type': 'group', grouplabel: 'Admins' };
      const result = el._selectionFormatter(item);
      expect(result).to.include('Admins');
    });

    test('returns groupname when grouplabel is missing', () => {
      const item = { 'entity-type': 'group', grouplabel: '', groupname: 'admins' };
      const result = el._selectionFormatter(item);
      expect(result).to.include('admins');
    });

    test('returns displayLabel when entity-type is neither user nor group', () => {
      const item = { 'entity-type': 'other', displayLabel: 'Custom Label' };
      const result = el._selectionFormatter(item);
      expect(result).to.include('Custom Label');
    });

    test('returns id when no displayLabel', () => {
      const item = { id: 'user1' };
      const result = el._selectionFormatter(item);
      expect(result).to.include('user1');
    });

    test('returns the username of a REST user entity without first and last name', () => {
      const item = {
        'entity-type': 'user',
        id: '01a230da-1637-759d-a8ae-685d80d3efb0',
        name: 'jdoe',
        properties: { firstName: '', lastName: '', username: 'jdoe' },
      };
      const result = el._selectionFormatter(item);
      expect(result).to.include('jdoe');
      expect(result).to.not.include(item.id);
    });

    test('returns item itself when no id', () => {
      const result = el._selectionFormatter('plain-string');
      expect(result).to.include('plain-string');
    });

    test('returns empty-ish span for null item', () => {
      const result = el._selectionFormatter(null);
      expect(result).to.be.a('string');
    });

    test('handles user entity missing firstName', () => {
      const item = {
        'entity-type': 'user',
        properties: { firstName: '', lastName: 'Doe' },
      };
      const result = el._selectionFormatter(item);
      expect(result).to.be.a('string');
    });

    test('handles user entity missing properties', () => {
      const item = { 'entity-type': 'user', displayLabel: 'Fallback' };
      const result = el._selectionFormatter(item);
      expect(result).to.include('Fallback');
    });
  });

  suite('_resultFormatter', () => {
    test('returns user-group-formatter for USER_TYPE', () => {
      const item = { type: 'USER_TYPE', id: 'jdoe' };
      const result = el._resultFormatter(item);
      expect(result).to.include('nuxeo-user-group-formatter');
    });

    test('returns user-group-formatter for GROUP_TYPE', () => {
      const item = { type: 'GROUP_TYPE', id: 'admins' };
      const result = el._resultFormatter(item);
      expect(result).to.include('nuxeo-user-group-formatter');
    });

    test('returns displayLabel fallback when type is missing', () => {
      const item = { displayLabel: 'Some Label' };
      const result = el._resultFormatter(item);
      expect(result).to.include('Some Label');
    });

    test('returns title fallback when displayLabel is missing', () => {
      const item = { title: 'Fallback Title' };
      const result = el._resultFormatter(item);
      expect(result).to.include('Fallback Title');
    });

    test('returns displayLabel when type is not USER_TYPE or GROUP_TYPE', () => {
      const item = { type: 'OTHER', displayLabel: 'Other' };
      const result = el._resultFormatter(item);
      expect(result).to.include('Other');
    });
  });

  suite('_resolveEntry', () => {
    test('returns the item as-is when it has entity-type', () => {
      const item = { 'entity-type': 'user', id: 'jdoe' };
      expect(el._resolveEntry(item)).to.equal(item);
    });

    test('returns id/displayLabel object when item is a string', () => {
      const result = el._resolveEntry('jdoe');
      expect(result.id).to.equal('jdoe');
      expect(result.displayLabel).to.equal('jdoe');
    });

    test('includes prefixed_id when prefixed is true', () => {
      el.prefixed = true;
      const result = el._resolveEntry('jdoe');
      expect(result.prefixed_id).to.equal('jdoe');
    });

    test('wraps null into id/displayLabel object', () => {
      const result = el._resolveEntry(null);
      expect(result).to.have.property('id', null);
      expect(result).to.have.property('displayLabel', null);
    });

    test('wraps undefined into id/displayLabel object', () => {
      const result = el._resolveEntry(undefined);
      expect(result).to.have.property('id', undefined);
      expect(result).to.have.property('displayLabel', undefined);
    });
  });

  suite('_idFunction', () => {
    test('returns item.id when not prefixed', () => {
      el.prefixed = false;
      expect(el._idFunction({ id: 'jdoe' })).to.equal('jdoe');
    });

    test('returns prefixed_id when prefixed and available', () => {
      el.prefixed = true;
      expect(el._idFunction({ prefixed_id: 'user:jdoe', 'entity-type': 'user', id: 'jdoe' })).to.equal('user:jdoe');
    });

    test('constructs prefixed id when prefixed but no prefixed_id', () => {
      el.prefixed = true;
      expect(el._idFunction({ 'entity-type': 'user', id: 'jdoe' })).to.equal('user:jdoe');
    });

    test('constructs group prefixed id', () => {
      el.prefixed = true;
      expect(el._idFunction({ 'entity-type': 'group', id: 'admins' })).to.equal('group:admins');
    });

    suite('REST entities whose id is a generated UID', () => {
      const user = {
        'entity-type': 'user',
        id: '01a230da-1637-759d-a8ae-685d80d3efb0',
        name: 'jdoe',
        properties: { username: 'jdoe' },
      };
      const group = {
        'entity-type': 'group',
        id: '01a230d9-a5d4-723f-8016-493bb450b836',
        name: 'admins',
        groupname: 'admins',
        properties: { groupname: 'admins' },
      };

      test('returns the username / group name when not prefixed', () => {
        el.prefixed = false;
        expect(el._idFunction(user)).to.equal('jdoe');
        expect(el._idFunction(group)).to.equal('admins');
      });

      test('prefixes the username / group name when prefixed', () => {
        el.prefixed = true;
        expect(el._idFunction(user)).to.equal('user:jdoe');
        expect(el._idFunction(group)).to.equal('group:admins');
      });

      test('falls back to properties.username / properties.groupname', () => {
        el.prefixed = false;
        expect(el._idFunction({ 'entity-type': 'user', id: user.id, properties: { username: 'jdoe' } })).to.equal(
          'jdoe',
        );
        expect(el._idFunction({ 'entity-type': 'group', id: group.id, properties: { groupname: 'admins' } })).to.equal(
          'admins',
        );
      });

      test('keeps the id of suggestion entries', () => {
        el.prefixed = false;
        // UserGroup.Suggestion entries are flat (no `properties`) and their `id` is already the name
        expect(el._idFunction({ 'entity-type': 'user', id: 'jdoe', username: 'jdoe', name: 'custom' })).to.equal(
          'jdoe',
        );
        expect(el._idFunction({ 'entity-type': 'group', id: 'admins', groupname: 'admins' })).to.equal('admins');
      });
    });
  });

  suite('_computeParams', () => {
    test('includes searchType and groupRestriction', () => {
      el.searchType = 'USER_TYPE';
      el.groupRestriction = 'myGroup';
      const result = el._computeParams();
      expect(result.searchType).to.equal('USER_TYPE');
      expect(result.groupRestriction).to.equal('myGroup');
    });

    test('merges custom params over defaults', () => {
      el.params = { customKey: 'val' };
      const result = el._computeParams();
      expect(result.customKey).to.equal('val');
    });
  });
  suite('bare id label resolution', () => {
    const jdoe = { 'entity-type': 'user', id: 'jdoe', properties: { firstName: 'John', lastName: 'Doe' } };
    const bmartin = { 'entity-type': 'user', id: 'bmartin', properties: { firstName: 'Bob', lastName: 'Martin' } };
    const labels = (widget) =>
      Array.from(dom(widget.$.s2.root).querySelectorAll('.preserve-white-space'))
        .map((n) => n.textContent.trim())
        .filter(Boolean);

    // Mimics nuxeo-resource: the path is read asynchronously, a new request aborts the previous one and errors
    // carry the HTTP status. `entities` maps an id to its entity, or to a number for an error status.
    const stubGet = (widget, entities) => {
      const resource = widget.$.entityResource;
      let current = 0;
      return sinon.stub(resource, 'get').callsFake(() => {
        current += 1;
        const request = current;
        return new Promise((resolve, reject) => {
          setTimeout(() => {
            const [type, encoded] = resource.path.split('/');
            const id = decodeURIComponent(encoded);
            const entity = Object.prototype.hasOwnProperty.call(entities, id) ? entities[id] : 404;
            if (request !== current) {
              reject(new Error('aborted'));
            } else if (typeof entity === 'number') {
              reject({ status: entity, message: 'error' });
            } else if (entity instanceof Error) {
              reject(entity);
            } else if (entity && entity['entity-type'] && entity['entity-type'] !== type) {
              reject({ status: 404, message: 'not found' });
            } else {
              resolve(entity);
            }
          }, 5);
        });
      });
    };

    test('multiple: resolves ids into full names without firing a change', async () => {
      const widget = await fixture(
        html`
          <nuxeo-user-suggestion multiple search-type="USER_TYPE"></nuxeo-user-suggestion>
        `,
      );
      const get = stubGet(widget, { jdoe, bmartin });
      widget.value = ['jdoe', 'bmartin'];
      const onChange = sinon.spy();
      widget.addEventListener('value-changed', onChange);
      await timePasses(200);
      expect(labels(widget)).to.deep.equal(['John Doe', 'Bob Martin']);
      expect(get.callCount).to.equal(2);
      expect(widget.value).to.deep.equal(['jdoe', 'bmartin']);
      expect(onChange.callCount).to.equal(0);
    });

    test('single: resolves the id into a full name', async () => {
      const widget = await fixture(
        html`
          <nuxeo-user-suggestion search-type="USER_TYPE"></nuxeo-user-suggestion>
        `,
      );
      stubGet(widget, { bmartin });
      widget.value = 'bmartin';
      await timePasses(200);
      expect(labels(widget)).to.deep.equal(['Bob Martin']);
      expect(widget.value).to.equal('bmartin');
    });

    test('unknown ids fall back to the id and do not throw', async () => {
      const widget = await fixture(
        html`
          <nuxeo-user-suggestion multiple search-type="USER_TYPE"></nuxeo-user-suggestion>
        `,
      );
      stubGet(widget, { jdoe });
      widget.value = ['jdoe', 'deleted'];
      await timePasses(200);
      expect(labels(widget)).to.deep.equal(['John Doe', 'deleted']);
    });

    test('ids named like Object.prototype members are looked up', async () => {
      const widget = await fixture(
        html`
          <nuxeo-user-suggestion search-type="USER_TYPE"></nuxeo-user-suggestion>
        `,
      );
      const odd = { 'entity-type': 'user', id: 'constructor', properties: { firstName: 'Odd', lastName: 'Name' } };
      const get = stubGet(widget, { constructor: odd });
      widget.value = 'constructor';
      await timePasses(200);
      expect(get.callCount).to.equal(1);
      expect(labels(widget)).to.deep.equal(['Odd Name']);
    });

    test('replacing the value while a lookup is pending still resolves the selection', async () => {
      const widget = await fixture(
        html`
          <nuxeo-user-suggestion multiple search-type="USER_TYPE"></nuxeo-user-suggestion>
        `,
      );
      stubGet(widget, { jdoe, bmartin });
      widget.value = ['jdoe'];
      await timePasses(1);
      widget.value = ['jdoe', 'bmartin'];
      await timePasses(200);
      expect(labels(widget)).to.deep.equal(['John Doe', 'Bob Martin']);
      widget.value = ['bmartin'];
      await timePasses(50);
      expect(labels(widget)).to.deep.equal(['Bob Martin']);
    });

    test('prefixed ids look up the matching user or group', async () => {
      const widget = await fixture(
        html`
          <nuxeo-user-suggestion multiple prefixed></nuxeo-user-suggestion>
        `,
      );
      const group = { 'entity-type': 'group', id: 'admins', grouplabel: 'Administrators' };
      const get = stubGet(widget, { jdoe, admins: group });
      widget.value = ['user:jdoe', 'group:admins'];
      await timePasses(200);
      expect(labels(widget)).to.deep.equal(['John Doe', 'Administrators']);
      expect(get.callCount).to.equal(2);
      expect(widget.value).to.deep.equal(['user:jdoe', 'group:admins']);
    });
    test('honours params.searchType when looking entities up', async () => {
      const widget = await fixture(
        html`
          <nuxeo-user-suggestion multiple></nuxeo-user-suggestion>
        `,
      );
      widget.params = { searchType: 'GROUP_TYPE' };
      const get = stubGet(widget, { admins: { 'entity-type': 'group', groupname: 'admins', grouplabel: 'Admins' } });
      widget.value = ['admins'];
      await timePasses(200);
      expect(get.callCount).to.equal(1);
      expect(widget.$.entityResource.path).to.equal('group/admins');
      expect(labels(widget)).to.deep.equal(['Admins']);
    });

    test('non-prefixed group entities without id are hydrated with the requested id', async () => {
      const widget = await fixture(
        html`
          <nuxeo-user-suggestion multiple search-type="GROUP_TYPE"></nuxeo-user-suggestion>
        `,
      );
      stubGet(widget, {
        admins: { 'entity-type': 'group', groupname: 'admins', grouplabel: 'Administrators' },
        devs: { 'entity-type': 'group', groupname: 'devs', grouplabel: 'Developers' },
      });
      widget.value = ['admins', 'devs'];
      await timePasses(200);
      expect(labels(widget)).to.deep.equal(['Administrators', 'Developers']);
      expect(widget.$.s2._selectivity.getValue()).to.deep.equal(['admins', 'devs']);
    });

    test('transient failures are not cached and are retried later', async () => {
      const widget = await fixture(
        html`
          <nuxeo-user-suggestion multiple search-type="USER_TYPE"></nuxeo-user-suggestion>
        `,
      );
      const entities = { jdoe: 503 };
      const get = stubGet(widget, entities);
      widget.value = ['jdoe'];
      await timePasses(200);
      expect(labels(widget)).to.deep.equal(['jdoe']);
      entities.jdoe = jdoe;
      widget.value = [];
      widget.value = ['jdoe'];
      await timePasses(200);
      expect(get.callCount).to.equal(2);
      expect(labels(widget)).to.deep.equal(['John Doe']);
    });

    test('confirmed missing ids are not looked up again', async () => {
      const widget = await fixture(
        html`
          <nuxeo-user-suggestion multiple search-type="USER_TYPE"></nuxeo-user-suggestion>
        `,
      );
      const get = stubGet(widget, {});
      widget.value = ['deleted'];
      await timePasses(200);
      widget.value = [];
      widget.value = ['deleted'];
      await timePasses(200);
      expect(get.callCount).to.equal(1);
      expect(labels(widget)).to.deep.equal(['deleted']);
    });
    test('a transient failure next to a resolved id does not loop', async () => {
      const widget = await fixture(
        html`
          <nuxeo-user-suggestion multiple search-type="USER_TYPE"></nuxeo-user-suggestion>
        `,
      );
      const get = stubGet(widget, { jdoe, unavailable: 503 });
      widget.value = ['jdoe', 'unavailable'];
      await timePasses(300);
      expect(get.callCount).to.equal(2);
      expect(labels(widget)).to.deep.equal(['John Doe', 'unavailable']);
      await timePasses(200);
      expect(get.callCount).to.equal(2);
    });
    test('an entry picked from the dropdown during a pending lookup keeps its full name', async () => {
      const widget = await fixture(
        html`
          <nuxeo-user-suggestion multiple search-type="USER_TYPE"></nuxeo-user-suggestion>
        `,
      );
      const get = stubGet(widget, { jdoe });
      widget.value = ['jdoe'];
      await timePasses(1);
      // a UserGroup.Suggestion result, wrapped by selectivity's dropdown as { id, text, item }
      const result = { ...bmartin, type: 'USER_TYPE', displayLabel: 'Bob Martin' };
      widget.$.s2._selectivity.add({ id: 'bmartin', text: 'Bob Martin', item: result });
      expect(widget.value).to.deep.equal(['jdoe', 'bmartin']);
      await timePasses(200);
      expect(get.callCount).to.equal(1);
      expect(labels(widget)).to.deep.equal(['John Doe', 'Bob Martin']);
    });
    test('a type-only suggestion picked during a pending lookup keeps its label', async () => {
      const widget = await fixture(
        html`
          <nuxeo-user-suggestion multiple search-type="USER_TYPE"></nuxeo-user-suggestion>
        `,
      );
      stubGet(widget, { jdoe });
      widget.value = ['jdoe'];
      await timePasses(1);
      const result = { id: 'bmartin', type: 'USER_TYPE', displayLabel: 'Bob Martin' };
      widget.$.s2._selectivity.add({ id: 'bmartin', text: 'Bob Martin', item: result });
      await timePasses(200);
      expect(labels(widget)).to.deep.equal(['John Doe', 'Bob Martin']);
    });
    test('a group picked during a pending lookup wins over a cached user with the same id', async () => {
      const widget = await fixture(
        html`
          <nuxeo-user-suggestion multiple></nuxeo-user-suggestion>
        `,
      );
      const user = { ...jdoe, id: 'support' };
      const group = { 'entity-type': 'group', id: 'support', groupname: 'support', grouplabel: 'Support team' };
      let finishSlow;
      sinon.stub(widget.$.entityResource, 'get').callsFake(() => {
        const { path } = widget.$.entityResource;
        if (path === 'user/slow') {
          return new Promise((resolve) => {
            finishSlow = () => resolve({ ...bmartin, id: 'slow' });
          });
        }
        return Promise.resolve(user);
      });
      widget.value = ['support'];
      await timePasses(100);
      expect(labels(widget)).to.deep.equal(['John Doe']);
      widget.value = ['slow'];
      await timePasses(10);
      widget.$.s2._selectivity.add({ id: 'support', text: 'Support team', item: group });
      finishSlow();
      await timePasses(100);
      expect(labels(widget)).to.deep.equal(['Bob Martin', 'Support team']);
    });
    test('changing search-type does not reuse an entity of the other type', async () => {
      const widget = await fixture(
        html`
          <nuxeo-user-suggestion search-type="USER_TYPE"></nuxeo-user-suggestion>
        `,
      );
      const user = { 'entity-type': 'user', id: 'support', properties: { firstName: 'Sam', lastName: 'Port' } };
      const group = { 'entity-type': 'group', id: 'support', grouplabel: 'Support team' };
      const entities = { support: user };
      stubGet(widget, entities);
      widget.value = 'support';
      await timePasses(200);
      expect(labels(widget)).to.deep.equal(['Sam Port']);
      entities.support = group;
      widget.searchType = 'GROUP_TYPE';
      widget.value = '';
      widget.value = 'support';
      await timePasses(200);
      expect(widget.$.entityResource.path).to.equal('group/support');
      expect(labels(widget)).to.deep.equal(['Support team']);
    });
    ['searchType', 'params.searchType'].forEach((property) => {
      test(`queued lookups keep their original ${property}`, async () => {
        const widget = await fixture(
          html`
            <nuxeo-user-suggestion multiple search-type="USER_TYPE"></nuxeo-user-suggestion>
          `,
        );
        const user = { ...jdoe, id: 'support' };
        const group = { 'entity-type': 'group', id: 'support', grouplabel: 'Support team' };
        widget.params = {};
        const paths = [];
        let finishFirst;
        const get = sinon.stub(widget.$.entityResource, 'get').callsFake(() => {
          const { path } = widget.$.entityResource;
          paths.push(path);
          if (path === 'user/jdoe') {
            return new Promise((resolve) => {
              finishFirst = () => resolve(jdoe);
            });
          }
          return Promise.resolve(path === 'user/support' ? user : group);
        });
        widget.value = ['jdoe', 'support'];
        await timePasses(0);
        expect(finishFirst).to.be.a('function');
        widget.set(property, 'GROUP_TYPE');
        widget.value = ['support'];
        await timePasses(0);
        finishFirst();
        await timePasses(100);
        expect(paths).to.deep.equal(['user/jdoe', 'user/support', 'group/support']);
        expect(labels(widget)).to.deep.equal(['Support team']);
        widget.set(property, 'USER_TYPE');
        widget.value = [];
        widget.value = ['support'];
        await timePasses(50);
        expect(labels(widget)).to.deep.equal(['John Doe']);
        expect(get.callCount).to.equal(3);
        expect(widget._pendingIds.size).to.equal(0);
      });
    });

    test('an in-flight response keeps its original prefixed normalization', async () => {
      const widget = await fixture(
        html`
          <nuxeo-user-suggestion multiple prefixed search-type="GROUP_TYPE"></nuxeo-user-suggestion>
        `,
      );
      let finish;
      sinon.stub(widget.$.entityResource, 'get').callsFake(
        () =>
          new Promise((resolve) => {
            finish = () => resolve({ 'entity-type': 'group', grouplabel: 'Support team' });
          }),
      );
      widget.value = ['group:support'];
      await timePasses(0);
      const key = widget._cacheKey('group:support');
      widget.prefixed = false;
      widget.value = [];
      finish();
      await timePasses(50);
      expect(widget._entityCache.get(key)).to.include({ id: 'support', prefixed_id: 'group:support' });
      widget.prefixed = true;
      widget.value = ['group:support'];
      await timePasses(50);
      expect(labels(widget)).to.deep.equal(['Support team']);
      expect(widget._pendingIds.size).to.equal(0);
    });

    [401, 403, 500, new Error('network failure'), new Error('aborted'), null, undefined].forEach((failure) => {
      test(`lookup failure ${String(failure)} remains retryable and does not block the queue`, async () => {
        const widget = await fixture(
          html`
            <nuxeo-user-suggestion multiple search-type="USER_TYPE"></nuxeo-user-suggestion>
          `,
        );
        const entities = { jdoe: failure, bmartin };
        const get = stubGet(widget, entities);
        widget.value = ['jdoe', 'bmartin'];
        await timePasses(100);
        expect(labels(widget)).to.deep.equal(['jdoe', 'Bob Martin']);
        expect(widget._entityCache.has(widget._cacheKey('jdoe'))).to.be.false;
        expect(widget._pendingIds.size).to.equal(0);
        expect(get.callCount).to.equal(2);
        entities.jdoe = jdoe;
        widget.value = [];
        widget.value = ['jdoe', 'bmartin'];
        await timePasses(100);
        expect(labels(widget)).to.deep.equal(['John Doe', 'Bob Martin']);
        expect(get.callCount).to.equal(3);
      });
    });

    [503, null, new Error('network failure')].forEach((failure) => {
      test(`a transient user failure (${String(
        failure,
      )}) does not fall through to a group of the same id`, async () => {
        const widget = await fixture(
          html`
            <nuxeo-user-suggestion></nuxeo-user-suggestion>
          `,
        );
        const group = { 'entity-type': 'group', id: 'support', grouplabel: 'Support team' };
        const paths = [];
        let userAvailable = false;
        sinon.stub(widget.$.entityResource, 'get').callsFake(() => {
          const { path } = widget.$.entityResource;
          paths.push(path);
          if (path === 'user/support') {
            if (userAvailable) {
              return Promise.resolve({ ...jdoe, id: 'support' });
            }
            if (failure === null) {
              return Promise.resolve(null);
            }
            return Promise.reject(typeof failure === 'number' ? { status: failure } : failure);
          }
          return Promise.resolve(group);
        });
        widget.value = 'support';
        await timePasses(100);
        expect(paths).to.deep.equal(['user/support']);
        expect(labels(widget)).to.deep.equal(['support']);
        expect(widget._entityCache.has(widget._cacheKey('support'))).to.be.false;
        userAvailable = true;
        widget.value = '';
        widget.value = 'support';
        await timePasses(100);
        expect(labels(widget)).to.deep.equal(['John Doe']);
      });
    });

    test('a 404 followed by a transient failure is not cached as missing', async () => {
      const widget = await fixture(
        html`
          <nuxeo-user-suggestion></nuxeo-user-suggestion>
        `,
      );
      const get = sinon.stub(widget.$.entityResource, 'get');
      get.onCall(0).rejects({ status: 404 });
      get.onCall(1).rejects({ status: 503 });
      get.onCall(2).resolves(jdoe);
      widget.value = 'jdoe';
      await timePasses(100);
      expect(labels(widget)).to.deep.equal(['jdoe']);
      expect(widget._entityCache.has(widget._cacheKey('jdoe'))).to.be.false;
      expect(widget._pendingIds.size).to.equal(0);
      widget.value = '';
      widget.value = 'jdoe';
      await timePasses(100);
      expect(labels(widget)).to.deep.equal(['John Doe']);
      expect(get.callCount).to.equal(3);
    });

    test('prefixed mixed entity and id values resolve the id', async () => {
      const widget = await fixture(
        html`
          <nuxeo-user-suggestion multiple prefixed></nuxeo-user-suggestion>
        `,
      );
      stubGet(widget, { jdoe });
      widget.value = [{ ...bmartin, prefixed_id: 'user:bmartin' }, 'user:jdoe'];
      await timePasses(200);
      expect(labels(widget)).to.deep.equal(['Bob Martin', 'John Doe']);
    });
  });
});
