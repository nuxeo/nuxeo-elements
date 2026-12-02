/**
@license
©2026 Hyland Software, Inc. and its affiliates. All rights reserved.

Licensed under the Apache License, Version 2.0 (the "License");
you may not use this file except in compliance with the License.
You may obtain a copy of the License at

    http://www.apache.org/licenses/LICENSE-2.0
*/
import { fixture, html } from '@nuxeo/testing-helpers';
import '../nuxeo-document-permissions/nuxeo-popup-permission.js';

suite('nuxeo-popup-permission', () => {
  let el;

  setup(async () => {
    el = await fixture(html`
      <nuxeo-popup-permission></nuxeo-popup-permission>
    `);
  });

  test('returns a local permission label by default', () => {
    expect(el._computeNewPermissionLabel(false)).to.equal(el.i18n('popupPermission.newLocalPermission'));
  });

  test('returns an external permission label when sharing externally', () => {
    expect(el._computeNewPermissionLabel(true)).to.equal(el.i18n('popupPermission.newExternalPermission'));
  });

  suite('updating an ACE', () => {
    // with `fetch-acls=username` the ACE username is an entity; with the user/group external id enabled
    // (NXP-33313) its `id` is a generated UID, while the permission must be granted to the username / group name
    const ace = (username) => {
      return {
        id: 'jdoe:Read:true:Administrator::',
        username,
        permission: 'Read',
        notify: false,
        comment: '',
        begin: null,
        end: null,
      };
    };

    test('sends the username of a user entity whose id is a generated UID', () => {
      el.ace = ace({
        'entity-type': 'user',
        id: '01a230da-1637-759d-a8ae-685d80d3efb0',
        name: 'jdoe',
        properties: { username: 'jdoe' },
      });
      expect(el.params.id).to.equal('jdoe:Read:true:Administrator::');
      expect(el.params.username).to.equal('jdoe');
    });

    test('falls back to properties.username, then id, for a user entity', () => {
      el.ace = ace({
        'entity-type': 'user',
        id: '01a230da-1637-759d-a8ae-685d80d3efb0',
        properties: { username: 'jdoe' },
      });
      expect(el.params.username).to.equal('jdoe');
      el.ace = ace({ 'entity-type': 'user', id: 'jdoe', properties: {} });
      expect(el.params.username).to.equal('jdoe');
    });

    test('sends the group name of a group entity whose id is a generated UID', () => {
      el.ace = ace({
        'entity-type': 'group',
        id: '01a230d9-a5d4-723f-8016-493bb450b836',
        name: 'members',
        groupname: 'members',
        properties: { groupname: 'members' },
      });
      expect(el.params.username).to.equal('members');
      el.ace = ace({
        'entity-type': 'group',
        id: '01a230d9-a5d4-723f-8016-493bb450b836',
        properties: { groupname: 'members' },
      });
      expect(el.params.username).to.equal('members');
    });

    test('keeps a plain string username', () => {
      el.ace = ace('jdoe');
      expect(el.params.username).to.equal('jdoe');
    });
  });
});
