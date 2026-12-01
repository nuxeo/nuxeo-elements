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
});
