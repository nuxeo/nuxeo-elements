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
import { fixture, flush, html, login, waitForEvent } from '@nuxeo/testing-helpers';
import '@nuxeo/nuxeo-elements/nuxeo-page-provider.js';
import '../nuxeo-data-table/iron-data-table.js';

const docs = [
  {
    changeToken: '1459425935768',
    contextParameters: {
      thumbnail: {
        url: 'http://webui.demo.nuxeo.com/nuxeo/api/v1/id/03820fea-d913-4505-87a5-92002fe8a19e/@rendition/thumbnail',
      },
    },
    'entity-type': 'document',
    facets: [
      'Versionable',
      'Publishable',
      'CollectionMember',
      'Commentable',
      'HasRelatedText',
      'Thumbnail',
      'Downloadable',
    ],
    isCheckedOut: true,
    lastModified: '2016-03-31T12:05:35.76Z',
    parentRef: '7dcccc54-023a-44ab-8cb6-a0f4835e70ca',
    path: '/default-domain/workspaces/Media/Rice Paddy.jpg',
    properties: {
      'collectionMember:collectionIds': ['9d1f90f4-54ee-4028-9e56-c63953fb8fe7'],
      'common:icon': '/icons/image.gif',
      'common:icon-expanded': null,
      'common:size': 22455727,
      'dc:contributors': ['Administrator'],
      'dc:coverage': null,
      'dc:created': '2016-03-31T12:05:35.76Z',
      'dc:creator': 'Administrator',
      'dc:description': null,
      'dc:expired': null,
      'dc:format': null,
      'dc:issued': null,
      'dc:language': null,
      'dc:lastContributor': 'Administrator',
      'dc:modified': '2016-03-31T12:05:35.76Z',
      'dc:nature': null,
      'dc:publisher': null,
      'dc:rights': null,
      'dc:source': null,
      'dc:subjects': [],
      'dc:title': 'Rice Paddy.jpg',
      'dc:valid': null,
      'file:content': {
        data:
          'http://webui.demo.nuxeo.com/nuxeo/nxfile/default/03820fea-d913-4505-87a5-92002fe8a19e/file:content/Rice%20Paddy.jpg',
        digest: '613a93967e8e92ce8e6c171b1c9e75ef',
        digestAlgorithm: 'MD5',
        encoding: null,
        length: '22455727',
        'mime-type': 'image/jpeg',
        name: 'Rice Paddy.jpg',
      },
      'file:filename': 'Rice Paddy.jpg',
      'files:files': [],
      'relatedtext:relatedtextresources': [],
      'thumb:thumbnail': {
        data:
          'http://webui.demo.nuxeo.com/nuxeo/nxfile/default/03820fea-d913-4505-87a5-92002fe8a19e/thumb:thumbnail/Rice%20Paddy.png',
        digest: 'ea8567272d77fa1bf903cc1299390732',
        digestAlgorithm: 'MD5',
        encoding: null,
        length: '164021',
        'mime-type': 'image/png',
        name: 'Rice Paddy.png',
      },
      'uid:major_version': 0,
      'uid:minor_version': 0,
      'uid:uid': null,
    },
    repository: 'default',
    state: 'project',
    title: 'Rice Paddy.jpg',
    type: 'File',
    uid: '03820fea-d913-4505-87a5-92002fe8a19e',
  },
  {
    changeToken: '1459425934764',
    contextParameters: {
      thumbnail: {
        url: 'http://webui.demo.nuxeo.com/nuxeo/api/v1/id/0ce60453-2668-482b-b113-f66a4848dae9/@rendition/thumbnail',
      },
    },
    'entity-type': 'document',
    facets: [
      'Versionable',
      'Publishable',
      'CollectionMember',
      'Commentable',
      'HasRelatedText',
      'Thumbnail',
      'Downloadable',
    ],
    isCheckedOut: true,
    lastModified: '2016-03-31T12:05:34.76Z',
    parentRef: '7dcccc54-023a-44ab-8cb6-a0f4835e70ca',
    path: '/default-domain/workspaces/Media/Mt. Fuji.jpg',
    properties: {
      'collectionMember:collectionIds': [],
      'common:icon': '/icons/image.gif',
      'common:icon-expanded': null,
      'common:size': 6858014,
      'dc:contributors': ['Administrator'],
      'dc:coverage': null,
      'dc:created': '2016-03-31T12:05:34.76Z',
      'dc:creator': 'Administrator',
      'dc:description': null,
      'dc:expired': null,
      'dc:format': null,
      'dc:issued': null,
      'dc:language': null,
      'dc:lastContributor': 'Administrator',
      'dc:modified': '2016-03-31T12:05:34.76Z',
      'dc:nature': null,
      'dc:publisher': null,
      'dc:rights': null,
      'dc:source': null,
      'dc:subjects': [],
      'dc:title': 'Mt. Fuji.jpg',
      'dc:valid': null,
      'file:content': {
        data:
          'http://webui.demo.nuxeo.com/nuxeo/nxfile/default/0ce60453-2668-482b-b113-f66a4848dae9/file:content/Mt.%20Fuji.jpg',
        digest: 'ed047d54bbd43bfe83c65f3954fa6e41',
        digestAlgorithm: 'MD5',
        encoding: null,
        length: '6858014',
        'mime-type': 'image/jpeg',
        name: 'Mt. Fuji.jpg',
      },
      'file:filename': 'Mt. Fuji.jpg',
      'files:files': [],
      'relatedtext:relatedtextresources': [],
      'thumb:thumbnail': {
        data:
          'http://webui.demo.nuxeo.com/nuxeo/nxfile/default/0ce60453-2668-482b-b113-f66a4848dae9/thumb:thumbnail/Mt.%20Fuji.png',
        digest: '718ffc4d240f8e8f6658b30aa3746e86',
        digestAlgorithm: 'MD5',
        encoding: null,
        length: '63546',
        'mime-type': 'image/png',
        name: 'Mt. Fuji.png',
      },
      'uid:major_version': 0,
      'uid:minor_version': 0,
      'uid:uid': null,
    },
    repository: 'default',
    state: 'project',
    title: 'Mt. Fuji.jpg',
    type: 'File',
    uid: '0ce60453-2668-482b-b113-f66a4848dae9',
  },
  {
    changeToken: '1468054472921',
    contextParameters: {
      thumbnail: {
        url: 'http://webui.demo.nuxeo.com/nuxeo/api/v1/id/146896f4-e005-4bc6-a940-54177fcee985/@rendition/thumbnail',
      },
    },
    'entity-type': 'document',
    facets: [
      'Versionable',
      'Publishable',
      'CollectionMember',
      'Commentable',
      'HasRelatedText',
      'Thumbnail',
      'Downloadable',
    ],
    isCheckedOut: true,
    lastModified: '2016-07-09T08:54:32.92Z',
    parentRef: '693c70b3-2bb5-456f-9611-884cc8e6c7a9',
    path: '/default-domain/workspaces/Test_Clipboard/Icon/512/enterprise-12-69854.png.1459504410133',
    properties: {
      'collectionMember:collectionIds': [
        '50110ba5-b129-40b2-9880-3d9783710404',
        'b8ffde44-afd3-45c1-98b1-424a3f90215e',
      ],
      'common:icon': '/icons/image.gif',
      'common:icon-expanded': null,
      'common:size': 11178,
      'dc:contributors': ['Administrator'],
      'dc:coverage': null,
      'dc:created': '2016-04-01T09:53:30.13Z',
      'dc:creator': 'Administrator',
      'dc:description': null,
      'dc:expired': null,
      'dc:format': null,
      'dc:issued': null,
      'dc:language': null,
      'dc:lastContributor': 'Administrator',
      'dc:modified': '2016-07-09T08:54:32.92Z',
      'dc:nature': null,
      'dc:publisher': null,
      'dc:rights': null,
      'dc:source': null,
      'dc:subjects': [],
      'dc:title': 'test ok',
      'dc:valid': null,
      'file:content': {
        data:
          'http://webui.demo.nuxeo.com/nuxeo/nxfile/default/146896f4-e005-4bc6-a940-54177fcee985/file:content/enterprise-12-69854.png',
        digest: 'da2af3cb560a610008040431dbab5272',
        digestAlgorithm: 'MD5',
        encoding: null,
        length: '11178',
        'mime-type': 'image/png',
        name: 'enterprise-12-69854.png',
      },
      'file:filename': 'enterprise-12-69854.png',
      'files:files': [],
      'relatedtext:relatedtextresources': [],
      'thumb:thumbnail': {
        data:
          'http://webui.demo.nuxeo.com/nuxeo/nxfile/default/146896f4-e005-4bc6-a940-54177fcee985/thumb:thumbnail/52e2b176a33d877795d6cc032e5b9e71',
        digest: '52e2b176a33d877795d6cc032e5b9e71',
        digestAlgorithm: 'MD5',
        encoding: null,
        length: '11993',
        'mime-type': 'image/png',
        name: '52e2b176a33d877795d6cc032e5b9e71',
      },
      'uid:major_version': 0,
      'uid:minor_version': 2,
      'uid:uid': null,
    },
    repository: 'default',
    state: 'project',
    title: 'test ok',
    type: 'File',
    uid: '146896f4-e005-4bc6-a940-54177fcee985',
  },
  {
    changeToken: '1465832239112',
    contextParameters: {
      thumbnail: {
        url: 'http://webui.demo.nuxeo.com/nuxeo/api/v1/id/1877604c-32b9-4126-a7bc-26f533e18cd8/@rendition/thumbnail',
      },
    },
    'entity-type': 'document',
    facets: [
      'Versionable',
      'Publishable',
      'CollectionMember',
      'Commentable',
      'HasRelatedText',
      'Thumbnail',
      'Downloadable',
    ],
    isCheckedOut: true,
    lastModified: '2016-06-13T15:37:19.11Z',
    parentRef: '7dcccc54-023a-44ab-8cb6-a0f4835e70ca',
    path: '/default-domain/workspaces/Media/Brushes.jpg',
    properties: {
      'collectionMember:collectionIds': ['9d1f90f4-54ee-4028-9e56-c63953fb8fe7'],
      'common:icon': '/icons/image.gif',
      'common:icon-expanded': null,
      'common:size': 14520231,
      'dc:contributors': ['Administrator'],
      'dc:coverage': null,
      'dc:created': '2016-03-31T12:05:32.82Z',
      'dc:creator': 'Administrator',
      'dc:description': null,
      'dc:expired': null,
      'dc:format': null,
      'dc:issued': null,
      'dc:language': null,
      'dc:lastContributor': 'Administrator',
      'dc:modified': '2016-06-13T15:37:19.11Z',
      'dc:nature': null,
      'dc:publisher': null,
      'dc:rights': null,
      'dc:source': null,
      'dc:subjects': [],
      'dc:title': 'Brushes.jpg',
      'dc:valid': null,
      'file:content': {
        data:
          'http://webui.demo.nuxeo.com/nuxeo/nxfile/default/1877604c-32b9-4126-a7bc-26f533e18cd8/file:content/Brushes.jpg',
        digest: '7738eafef3c6a5ba3d3cb6cde95ecdb3',
        digestAlgorithm: 'MD5',
        encoding: null,
        length: '14520231',
        'mime-type': 'image/jpeg',
        name: 'Brushes.jpg',
      },
      'file:filename': 'Brushes.jpg',
      'files:files': [],
      'relatedtext:relatedtextresources': [],
      'thumb:thumbnail': {
        data:
          'http://webui.demo.nuxeo.com/nuxeo/nxfile/default/1877604c-32b9-4126-a7bc-26f533e18cd8/thumb:thumbnail/Brushes.png',
        digest: '10be132c8f4c30b6f0560f2fb2ea5c45',
        digestAlgorithm: 'MD5',
        encoding: null,
        length: '141993',
        'mime-type': 'image/png',
        name: 'Brushes.png',
      },
      'uid:major_version': 0,
      'uid:minor_version': 0,
      'uid:uid': null,
    },
    repository: 'default',
    state: 'project',
    title: 'Brushes.jpg',
    type: 'File',
    uid: '1877604c-32b9-4126-a7bc-26f533e18cd8',
  },
];

const tableRespTemplate = {
  currentPageIndex: 0,
  currentPageSize: 40,
  'entity-type': 'documents',
  entries: [],
  errorMessage: null,
  hasError: false,
  isLastPageAvailable: true,
  isNextPageAvailable: true,
  isPaginable: true,
  isPreviousPageAvailable: false,
  isSortable: true,
  maxPageSize: 1000,
  numberOfPages: 1,
  pageCount: 1,
  pageIndex: 0,
  pageSize: 0,
  resultsCount: 0,
};

function buildTableData(size) {
  const entries = [];
  for (let index = 0; index < size; index++) {
    entries.push(docs[Math.floor(Math.random() * docs.length)]);
  }
  return entries;
}

async function tableFixture(canSelectAll = false) {
  const table = (
    await fixture(
      html`
        <div>
          <nuxeo-page-provider
            id="cvProvider"
            provider="default_search"
            page-size="40"
            aggregations="{{aggregations}}"
            enrichers="thumbnail"
            params='{"ecm_path": ["/default-domain/workspaces"]}'
          >
          </nuxeo-page-provider>

          <nuxeo-data-table
            nx-provider="cvProvider"
            selection-enabled
            multi-selection
            ?select-all-enabled=${canSelectAll}
          >
            <nuxeo-data-table-column name="Title" field="dc:title" flex="100" filter-by="dc:title" sort-by="dc:title">
              <template>
                <a class="title ellipsis">[[item.title]]</a>
              </template>
            </nuxeo-data-table-column>
          </nuxeo-data-table>
        </div>
      `,
      true,
    )
  ).querySelector('nuxeo-data-table');
  return table;
}

async function autoTableFixture() {
  const table = (
    await fixture(
      html`
        <div>
          <nuxeo-page-provider
            id="cvProvider"
            auto
            auto-delay="0"
            offset="0"
            provider="default_search"
            page-size="40"
            params='{"ecm_path": ["/default-domain/workspaces"]}'
          >
          </nuxeo-page-provider>

          <nuxeo-data-table nx-provider="cvProvider">
            <nuxeo-data-table-column name="Title" field="dc:title" flex="100" sort-by="dc:title">
              <template>
                <a class="title ellipsis">[[item.title]]</a>
              </template>
            </nuxeo-data-table-column>
          </nuxeo-data-table>
        </div>
      `,
      true,
    )
  ).querySelector('nuxeo-data-table');
  return table;
}

// Tracks the last fake server created via login() so the outer suite teardown can restore it.
// Without this, sinon.fakeServer.create() (called inside login()) leaks the global XHR fake
// after this file's last test, which silently kills every suite registered after it.
let _activeFakeServer = null;

async function setupServer(numberPages, pageSize) {
  const server = await login();
  _activeFakeServer = server;
  for (let page = 0; page < numberPages; page++) {
    const tableResp = Object.assign({}, tableRespTemplate);
    tableResp.entries = buildTableData(pageSize);
    tableResp.numberOfPages = numberPages;
    tableResp.pageCount = numberPages;
    tableResp.pageIndex = page * pageSize;
    tableResp.pageSize = pageSize;
    tableResp.resultsCount = numberPages * pageSize;
    server.respondWith(
      'GET',
      `/api/v1/search/pp/default_search/execute?currentPageIndex=0&offset=${page *
        pageSize}&pageSize=40&ecm_path=%5B%22%2Fdefault-domain%2Fworkspaces%22%5D`,
      [200, { 'Content-Type': 'application/json' }, JSON.stringify(tableResp)],
    );
    // scroll changed specific response
    server.respondWith(
      'GET',
      `/api/v1/search/pp/default_search/execute?currentPageIndex=0&offset=${page *
        pageSize}&pageSize=15&ecm_path=%5B%22%2Fdefault-domain%2Fworkspaces%22%5D`,
      [200, { 'Content-Type': 'application/json' }, JSON.stringify(tableResp)],
    );
  }

  return server;
}

suite('nuxeo-data-table', () => {
  teardown(() => {
    if (_activeFakeServer && typeof _activeFakeServer.restore === 'function') {
      _activeFakeServer.restore();
      _activeFakeServer = null;
    }
  });

  suite('table results', () => {
    setup(async () => setupServer(1, 4));

    test('simpleTable', async () => {
      const table = await tableFixture();
      table.fetch();

      await waitForEvent(table, 'nuxeo-page-loaded', 1);
      await flush();
      assert.equal(table.$.list.items.length, 4);
    });
  });

  // WEBUI-2121: a data table bound to a page provider with `auto` must render the results of the
  // provider's own initial fetch, without requiring an explicit table.fetch() or user interaction.
  suite('auto page provider', () => {
    setup(async () => setupServer(1, 4));

    test('populates the table on the provider auto-fetch', async () => {
      const table = await autoTableFixture();
      // Intentionally do NOT call table.fetch(): the provider `auto` drives the initial fetch.
      await waitForEvent(table, 'nuxeo-page-loaded', 1);
      await flush();
      assert.equal(table.items.length, 4);
      assert.isFalse(table._isEmpty);
    });
  });

  suite('table selection', () => {
    setup(async () => setupServer(1, 4));

    test('single selection', async () => {
      const table = await tableFixture();
      // set multiSelection to false (only works if set on code)
      table.multiSelection = false;
      table.fetch();

      await waitForEvent(table, 'nuxeo-page-loaded', 1);
      await flush();
      assert.equal(table.$.list.items.length, 4);

      const checkboxes = Array.from(
        table.querySelectorAll('nuxeo-data-table-checkbox:not([style*="visibility: hidden;"])'),
      );
      expect(checkboxes).to.have.length(4);

      // select one item
      checkboxes[0].click();
      // check the item is selected and selectedItem equals to selectedItems
      expect(table.selectedItem).to.be.not.null;
      expect(table.selectedItem).to.be.equal(table.items[0]);
      expect(table.selectedItem).to.be.equal(table.selectedItems);

      // select second item and confirm this is the selected one
      checkboxes[1].click();
      expect(table.selectedItem).to.be.not.null;
      expect(table.selectedItem).to.be.equal(table.items[1]);
      expect(table.selectedItem).to.be.equal(table.selectedItems);

      // clear selection
      checkboxes[1].click();
      expect(table.selectedItem).to.be.null;
    });

    test('multiple selection', async () => {
      const table = await tableFixture();
      table.fetch();

      await waitForEvent(table, 'nuxeo-page-loaded', 1);
      await flush();
      assert.equal(table.$.list.items.length, 4);

      // select 2 out of 4 items
      const checkboxes = Array.from(
        table.querySelectorAll('nuxeo-data-table-checkbox:not([style*="visibility: hidden;"])'),
      );
      checkboxes[0].click();
      checkboxes[2].click();
      // check the model is selected
      expect(table.selectedItems).to.have.lengthOf(2);
      expect(table.items[0]).to.be.equal(table.selectedItems[0]);
      expect(table.items[2]).to.be.equal(table.selectedItems[1]);

      // check the ui is correctly updated to reflect the selected items
      const rows = Array.from(table.querySelectorAll('nuxeo-data-table-row:not([header])'));
      expect(rows[0].selected).to.be.true;
      expect(rows[2].selected).to.be.true;
    });

    test('single selection helpers', async () => {
      const table = await tableFixture();
      // set multiSelection to false (only works if set on code)
      table.multiSelection = false;
      table.fetch();

      await waitForEvent(table, 'nuxeo-page-loaded', 1);
      await flush();
      assert.equal(table.$.list.items.length, 4);

      const checkboxes = Array.from(
        table.querySelectorAll('nuxeo-data-table-checkbox:not([style*="visibility: hidden;"])'),
      );
      expect(checkboxes).to.have.length(4);

      // select one item
      checkboxes[0].click();
      // check the item model is selected
      expect(table._isSelected(table.items[0])).to.be.true;
      expect(table._isIndexSelected(0)).to.be.true;
      // select second item and confirm this is the selected one
      checkboxes[1].click();
      // check the item model is selected and previous one is not
      expect(table._isSelected(table.items[1])).to.be.true;
      expect(table._isIndexSelected(1)).to.be.true;
      expect(table._isSelected(table.items[0])).to.be.false;
      expect(table._isIndexSelected(0)).to.be.false;

      // clear selection
      checkboxes[1].click();
      expect(table._isSelected(table.items[0])).to.be.false;
      expect(table._isSelected(table.items[1])).to.be.false;
      expect(table._isIndexSelected(0)).to.be.false;
      expect(table._isIndexSelected(1)).to.be.false;
    });

    test('multiple selection helpers', async () => {
      const table = await tableFixture();
      table.fetch();

      await waitForEvent(table, 'nuxeo-page-loaded', 1);
      await flush();
      assert.equal(table.$.list.items.length, 4);

      const checkboxes = Array.from(
        table.querySelectorAll('nuxeo-data-table-checkbox:not([style*="visibility: hidden;"])'),
      );
      expect(checkboxes).to.have.length(4);

      // select one item
      checkboxes[0].click();
      // check the item model is selected
      expect(table._isSelected(table.items[0])).to.be.true;
      expect(table._isIndexSelected(0)).to.be.true;
      expect(table._isSelected(table.items[1])).to.be.false;
      expect(table._isIndexSelected(1)).to.be.false;

      // select another item and confirm the previous one is still selected
      checkboxes[1].click();
      expect(table._isSelected(table.items[1])).to.be.true;
      expect(table._isIndexSelected(1)).to.be.true;
      expect(table._isSelected(table.items[0])).to.be.true;
      expect(table._isIndexSelected(0)).to.be.true;

      // clear selection
      checkboxes[0].click();
      checkboxes[1].click();
      expect(table._isSelected(table.items[0])).to.be.false;
      expect(table._isSelected(table.items[1])).to.be.false;
      expect(table._isIndexSelected(0)).to.be.false;
      expect(table._isIndexSelected(1)).to.be.false;
    });
  });

  suite('select all', () => {
    let table;
    setup(async () => {
      await setupServer(1, 4);
      table = await tableFixture(true);
      table.items = docs;
      await flush();
    });

    test('select all items', async () => {
      table.selectAll();
      assert.equal(table.selectAllActive, true);
      assert.equal(table.selectedItems.length, 4);
      assert.deepEqual(table.items, table.selectedItems);
    });

    test('select all disabled', async () => {
      // setup a table with select all disabled
      table = await tableFixture();
      table.items = docs;
      await flush();

      table.selectAll();
      assert.equal(table.selectAllActive, false);
      assert.equal(table.selectedItems.length, 0);
    });

    test('select all clear after sorting', async () => {
      // assert the sort
      table.selectAll();
      assert.equal(table.selectAllActive, true);
      assert.equal(table.selectedItems.length, 4);

      table.querySelector('nuxeo-data-table-column-sort')._sort();
      assert.equal(table.selectAllActive, false);
      assert.equal(table.selectedItems.length, 0);
    });

    test('select all clear after filtering', async () => {
      // assert the filtering
      table.selectAll();
      assert.equal(table.selectAllActive, true);
      assert.equal(table.selectedItems.length, 4);

      table.querySelector('nuxeo-data-table-column').filterValue = 'test';
      assert.equal(table.selectAllActive, false);
      assert.equal(table.selectedItems.length, 0);
    });

    test('unselect an item after selecting all', async () => {
      table.selectAll();
      assert.equal(table.selectAllActive, true);
      assert.equal(table.selectedItems.length, 4);
      assert.deepEqual(table.items, table.selectedItems);
      const checkboxes = Array.from(
        table.querySelectorAll('nuxeo-data-table-checkbox:not([style*="visibility: hidden;"])'),
      );
      expect(checkboxes).to.have.length(5);
      checkboxes[1].click();
      assert.equal(table.selectedItems.length, 3);
      checkboxes[2].click();
      assert.equal(table.selectedItems.length, 2);
      checkboxes[3].click();
      assert.equal(table.selectedItems.length, 1);
    });
  });

  suite('paginated select all', () => {
    let table;
    setup(async () => {
      await setupServer(3, 40);

      table = await tableFixture(true);
      table.fetch();
      await waitForEvent(table, 'nuxeo-page-loaded', 1);
      await flush();
    });

    test('scroll to item', async () => {
      assert.equal(table.items.length, 120);

      // listener for select all active changed
      const selectAllActiveChanged = new Promise((resolve) =>
        table.addEventListener('select-all-active-changed', (e) => resolve(e)),
      );

      // select all items
      table.selectAll();
      const event = await selectAllActiveChanged;
      expect(event.target).to.equal(table);

      // scroll to item and assert it is selected
      table.scrollToIndex(80);
      await waitForEvent(table, 'nuxeo-page-loaded', 1);
      assert.equal(table.selectAllActive, true);
      assert.equal(table._isSelected(table.items[80]), true);
      assert.equal(table.selectedItems.length, 120);
      assert.deepEqual(table.items, table.selectedItems);
    });
  });

  suite('required indicator on multivalued layouts (ELEMENTS-1891)', () => {
    // mirrors the create/edit layout generated for a multivalued property flagged as required:
    // only the entry widget carries `required`, neither the table nor the column does
    async function multivaluedFixture(columns, formWidgets) {
      const table = await fixture(html`
        <nuxeo-data-table editable items='["alpha"]'>
          ${columns}
          <nuxeo-data-table-form>
            <template>
              ${formWidgets}
            </template>
          </nuxeo-data-table-form>
        </nuxeo-data-table>
      `);
      await flush();
      return table;
    }

    test('flags the single column of a scalar multivalued property', async () => {
      const table = await multivaluedFixture(
        html`
          <nuxeo-data-table-column name="Stringlist"><template>[[item]]</template></nuxeo-data-table-column>
        `,
        html`
          <input name="stringlist" required />
        `,
      );
      expect(table.columns.map((c) => c.required)).to.deep.equal([true]);
    });

    test('flags only the columns whose name matches a required entry widget', async () => {
      const table = await multivaluedFixture(
        html`
          <nuxeo-data-table-column name="Firstname"><template>[[item.firstname]]</template></nuxeo-data-table-column>
          <nuxeo-data-table-column name="Lastname"><template>[[item.lastname]]</template></nuxeo-data-table-column>
        `,
        html`
          <input name="firstname" required />
          <input name="lastname" />
        `,
      );
      expect(table.columns.map((c) => c.required)).to.deep.equal([true, false]);
    });

    test('leaves columns untouched when no entry widget is required', async () => {
      const table = await multivaluedFixture(
        html`
          <nuxeo-data-table-column name="Stringlist"><template>[[item]]</template></nuxeo-data-table-column>
        `,
        html`
          <input name="stringlist" />
        `,
      );
      expect(table.columns.map((c) => c.required)).to.deep.equal([false]);
    });

    test('leaves result tables without an entry form untouched', async () => {
      await setupServer(1, 4);
      const table = await tableFixture();
      table.fetch();
      await waitForEvent(table, 'nuxeo-page-loaded', 1);
      await flush();
      expect(table.columns.some((c) => c.required)).to.be.false;
    });

    test('renders the indicator in the header cell only when the column is required', async () => {
      const table = await multivaluedFixture(
        html`
          <nuxeo-data-table-column name="Stringlist"><template>[[item]]</template></nuxeo-data-table-column>
        `,
        html`
          <input name="stringlist" required />
        `,
      );
      await flush();
      const headerCell = table.querySelector('nuxeo-data-table-cell[header]');
      const indicator = headerCell.querySelector('.required-indicator');
      expect(indicator).to.not.be.null;
      expect(indicator.hasAttribute('hidden')).to.be.false;

      table.columns[0].required = false;
      await flush();
      expect(indicator.hasAttribute('hidden')).to.be.true;
    });

    test('renders the indicator next to the filter input when the column is filterable', async () => {
      const table = await multivaluedFixture(
        html`
          <nuxeo-data-table-column name="Stringlist" filter-by="stringlist">
            <template>[[item]]</template>
          </nuxeo-data-table-column>
        `,
        html`
          <input name="stringlist" required />
        `,
      );
      await flush();
      const filter = table
        .querySelector('nuxeo-data-table-cell[header]')
        .querySelector('nuxeo-data-table-column-filter');
      expect(filter.required).to.be.true;
      const indicator = filter.shadowRoot.querySelector('.required-indicator');
      expect(indicator).to.not.be.null;
      expect(indicator.hasAttribute('hidden')).to.be.false;
    });

    test('clears a derived required flag once the form no longer requires the column', async () => {
      const table = await multivaluedFixture(
        html`
          <nuxeo-data-table-column name="Firstname"><template>[[item.firstname]]</template></nuxeo-data-table-column>
          <nuxeo-data-table-column name="Lastname"><template>[[item.lastname]]</template></nuxeo-data-table-column>
        `,
        html`
          <input name="firstname" required />
          <input name="lastname" />
        `,
      );
      expect(table.columns.map((c) => c.required)).to.deep.equal([true, false]);

      const form = table.getContentChildren('#form')[0];
      (form.shadowRoot || form).querySelector('[name="firstname"]').removeAttribute('required');
      (form.shadowRoot || form).querySelector('[name="lastname"]').setAttribute('required', '');
      table._updateRequiredColumns();
      await flush();
      expect(table.columns.map((c) => c.required)).to.deep.equal([false, true]);
    });

    test('never clears a required flag that was set explicitly on the column', async () => {
      const table = await multivaluedFixture(
        html`
          <nuxeo-data-table-column name="Firstname" required>
            <template>[[item.firstname]]</template>
          </nuxeo-data-table-column>
          <nuxeo-data-table-column name="Lastname"><template>[[item.lastname]]</template></nuxeo-data-table-column>
        `,
        html`
          <input name="lastname" required />
        `,
      );
      expect(table.columns.map((c) => c.required)).to.deep.equal([true, true]);

      const form = table.getContentChildren('#form')[0];
      (form.shadowRoot || form).querySelector('[name="lastname"]').removeAttribute('required');
      table._updateRequiredColumns();
      await flush();
      expect(table.columns.map((c) => c.required)).to.deep.equal([true, false]);
    });

    test('never clears an explicitly required column that the form also required', async () => {
      // the column is required in markup *and* matched by a required entry widget, so the
      // derivation must not claim ownership of it and clear it once the form stops requiring it
      const table = await multivaluedFixture(
        html`
          <nuxeo-data-table-column name="Firstname" required>
            <template>[[item.firstname]]</template>
          </nuxeo-data-table-column>
          <nuxeo-data-table-column name="Lastname"><template>[[item.lastname]]</template></nuxeo-data-table-column>
        `,
        html`
          <input name="firstname" required />
          <input name="lastname" required />
        `,
      );
      expect(table.columns.map((c) => c.required)).to.deep.equal([true, true]);

      const form = table.getContentChildren('#form')[0];
      (form.shadowRoot || form).querySelector('[name="firstname"]').removeAttribute('required');
      (form.shadowRoot || form).querySelector('[name="lastname"]').removeAttribute('required');
      table._updateRequiredColumns();
      await flush();
      // Firstname keeps the markup value; Lastname was derived here, so it is cleared
      expect(table.columns.map((c) => c.required)).to.deep.equal([true, false]);
    });
  });

  suite('required multivalued property reports why it failed (WEBUI-180 / WEBUI-482)', () => {
    // A generated multivalued layout flags the entry widget of the row form, never the table, so an
    // empty required property used to pass client validation and the save was refused with no reason.
    async function multivaluedFixture(items, columns, formWidgets) {
      const table = await fixture(html`
        <nuxeo-data-table editable .items="${items}">
          ${columns}
          <nuxeo-data-table-form>
            <template>
              ${formWidgets}
            </template>
          </nuxeo-data-table-form>
        </nuxeo-data-table>
      `);
      await flush();
      return table;
    }

    const scalarColumn = html`
      <nuxeo-data-table-column name="Multi String"><template>[[item]]</template></nuxeo-data-table-column>
    `;

    test('fails validation when the row form requires an entry and there is no row', async () => {
      const table = await multivaluedFixture(
        [],
        scalarColumn,
        html`
          <input name="stringlist" required />
        `,
      );
      expect(table.required).to.be.false;
      expect(table._isWidgetRequired()).to.be.true;
      expect(table.validate()).to.be.false;
    });

    test('passes once an entry has been added', async () => {
      const table = await multivaluedFixture(
        ['alpha'],
        scalarColumn,
        html`
          <input name="stringlist" required />
        `,
      );
      expect(table.validate()).to.be.true;
    });

    test('stays valid when no entry widget is required', async () => {
      const table = await multivaluedFixture(
        [],
        scalarColumn,
        html`
          <input name="stringlist" />
        `,
      );
      expect(table._isWidgetRequired()).to.be.false;
      expect(table.validate()).to.be.true;
    });

    test('conveys the failure as text and as state on the table', async () => {
      const table = await multivaluedFixture(
        [],
        scalarColumn,
        html`
          <input name="stringlist" required />
        `,
      );

      expect(table.validate()).to.be.false;
      await new Promise((resolve) => setTimeout(resolve, 20));

      const error = table.shadowRoot.querySelector('.error');
      expect(table.errorMessage).to.be.ok;
      expect(error.hasAttribute('hidden')).to.be.false;
      expect(error.textContent.trim()).to.equal(table.errorMessage);
      expect(table.$.table.getAttribute('aria-required')).to.equal('true');
      expect(table.$.table.getAttribute('aria-invalid')).to.equal('true');
      expect(table.$.table.getAttribute('aria-describedby')).to.equal(error.id);
    });

    test('names itself from its required column so a layout can name the failing field', async () => {
      const table = await multivaluedFixture(
        [],
        scalarColumn,
        html`
          <input name="stringlist" required />
        `,
      );
      expect(table._validationLabel()).to.equal('Multi String');

      table.label = 'Subjects';
      expect(table._validationLabel()).to.equal('Subjects');
    });

    test('leaves a table with no row form valid', async () => {
      const table = await fixture(html`
        <nuxeo-data-table .items="${[]}">
          <nuxeo-data-table-column name="Title"><template>[[item.title]]</template></nuxeo-data-table-column>
        </nuxeo-data-table>
      `);
      await flush();
      expect(table._isWidgetRequired()).to.be.false;
      expect(table.validate()).to.be.true;
    });

    test('still requires a scalar list whose entry widget binds the whole item', async () => {
      const table = await multivaluedFixture(
        [],
        scalarColumn,
        html`
          <input name="stringlist" value="{{item::input}}" required />
        `,
      );
      expect(table._isWidgetRequired()).to.be.true;
      expect(table.validate()).to.be.false;
    });
  });

  suite('required field in the row form of a complex list (ELEMENTS-2143)', () => {
    // A required sub-field constrains each row, not the number of rows: an optional list of complex
    // entries must stay valid when empty. A list the schema declares required is enforced by the server.
    async function complexFixture(columns, formWidgets, required = false) {
      const table = await fixture(html`
        <nuxeo-data-table editable .items="${[]}" ?required="${required}">
          ${columns}
          <nuxeo-data-table-form>
            <template>
              ${formWidgets}
            </template>
          </nuxeo-data-table-form>
        </nuxeo-data-table>
      `);
      await flush();
      return table;
    }

    // Mirrors the customer layout: one column with no `field`, the row form binding `item.question`.
    const questionColumn = html`
      <nuxeo-data-table-column name="Question"><template>[[item.question]]</template></nuxeo-data-table-column>
    `;
    const requiredQuestion = html`
      <input name="question" value="{{item.question::input}}" required />
    `;

    test('allows an empty one-column complex list whose row form has a required field', async () => {
      const table = await complexFixture(questionColumn, requiredQuestion);
      expect(table._isWidgetRequired()).to.be.false;
      expect(table.validate()).to.be.true;
      await new Promise((resolve) => setTimeout(resolve, 20));
      expect(table.errorMessage).to.not.be.ok;
      expect(table.$.table.hasAttribute('aria-required')).to.be.false;
      expect(table.$.table.getAttribute('aria-invalid')).to.equal('false');
    });

    test('refreshes the required state when a scalar row form is replaced by a complex one', async () => {
      const table = await complexFixture(
        questionColumn,
        html`
          <input name="stringlist" value="{{item::input}}" required />
        `,
      );
      await new Promise((resolve) => setTimeout(resolve, 20));
      expect(table._isWidgetRequired()).to.be.true;
      expect(table.$.table.getAttribute('aria-required')).to.equal('true');

      // same `_formRequired`, but the new form binds a sub-field of complex entries
      const form = document.createElement('nuxeo-data-table-form');
      form.innerHTML = '<template><input name="question" value="{{item.question::input}}" required /></template>';
      table.replaceChild(form, table.querySelector('nuxeo-data-table-form'));
      await flush();
      await new Promise((resolve) => setTimeout(resolve, 50));

      expect(table._formRequired).to.be.true;
      expect(table._isWidgetRequired()).to.be.false;
      expect(table.$.table.hasAttribute('aria-required')).to.be.false;
    });

    test('keeps the required indicator on the column of the required field', async () => {
      const table = await complexFixture(questionColumn, requiredQuestion);
      expect(table.columns.map((column) => column.required)).to.deep.equal([true]);
    });

    test('allows an empty multi-column complex list whose row form has a required field', async () => {
      const table = await complexFixture(
        html`
          <nuxeo-data-table-column name="Question" field="question">
            <template>[[item.question]]</template>
          </nuxeo-data-table-column>
          <nuxeo-data-table-column name="Answer" field="answer">
            <template>[[item.answer]]</template>
          </nuxeo-data-table-column>
        `,
        html`
          ${requiredQuestion}
          <input name="answer" value="{{item.answer::input}}" />
        `,
      );
      expect(table.columns.map((column) => column.required)).to.deep.equal([true, false]);
      expect(table.validate()).to.be.true;
    });

    test('still fails an empty complex list when the table itself is required', async () => {
      const table = await complexFixture(questionColumn, requiredQuestion, true);
      expect(table.validate()).to.be.false;
      await new Promise((resolve) => setTimeout(resolve, 20));
      expect(table.errorMessage).to.be.ok;
      expect(table.$.table.getAttribute('aria-required')).to.equal('true');
      expect(table.$.table.getAttribute('aria-invalid')).to.equal('true');
    });

    test('still requires the row field when adding and editing an entry', async () => {
      const table = await complexFixture(questionColumn, requiredQuestion);
      const form = table.querySelector('nuxeo-data-table-form');
      table._createEntry();
      await flush();
      table._validateEntry();
      expect(table.items).to.deep.equal([]);
      expect(form.validateItem()).to.be.false;

      const input = form.shadowRoot.querySelector('input');
      input.value = 'What is Nuxeo?';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      table._validateEntry();
      await flush();
      expect(table.items).to.deep.equal([{ question: 'What is Nuxeo?' }]);
      expect(table.validate()).to.be.true;

      table._editEntry(new CustomEvent('edit-entry', { detail: { index: 0 } }));
      await flush();
      input.value = '';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      table._validateEntry();
      expect(form.validateItem()).to.be.false;
      expect(table.items).to.deep.equal([{ question: 'What is Nuxeo?' }]);
      table.$.dialog.close();
    });
  });

  suite('Accessibility', () => {
    let table;
    setup(async () => {
      await setupServer(3, 40);

      table = await tableFixture(true);
      table.fetch();
      await waitForEvent(table, 'nuxeo-page-loaded', 1);
      await flush();
    });

    test('select all clear after sorting', async () => {
      const columnSort = table.querySelector('nuxeo-data-table-column-sort');
      const sortIconButton = columnSort.shadowRoot.getElementById('sortIcon');
      assert.equal(sortIconButton.getAttribute('aria-label'), null);
      sortIconButton.click();
      assert.equal(sortIconButton.getAttribute('aria-label'), 'command.sort.ascend');
      sortIconButton.click();
      assert.equal(sortIconButton.getAttribute('aria-label'), 'command.sort.descend');
    });

    // ELEMENTS-2005
    test('every header cell is exposed as a column header', () => {
      const headerCells = Array.from(table.querySelectorAll('nuxeo-data-table-cell[header]'));
      expect(headerCells).to.have.length.above(0);
      headerCells.forEach((cell) => {
        expect(cell.getAttribute('role')).to.equal('columnheader');
        expect(cell.hasAttribute('scope')).to.be.false;
      });
    });

    // ELEMENTS-2005
    test('every direct header-row child has table-header semantics', () => {
      const headerRow = table.querySelector('nuxeo-data-table-row[header]');
      const headerChildren = Array.from(headerRow.children);
      expect(headerChildren).to.have.length.above(0);
      headerChildren.forEach((child) => {
        expect(['columnheader', 'presentation']).to.include(child.getAttribute('role'));
      });
      expect(headerRow.querySelector('nuxeo-data-table-checkbox').getAttribute('role')).to.equal('columnheader');
      expect(headerRow.querySelector('nuxeo-data-table-settings').getAttribute('role')).to.equal('columnheader');
    });

    // WEBUI-1380
    test('passes the column settings scope to the settings dialog and back', async () => {
      const settings = table.querySelector('nuxeo-data-table-settings');
      expect(table.settingsScopeEnabled).to.be.false;
      expect(settings.scopeEnabled).to.be.false;
      expect(table.settingsScope).to.equal('document');
      expect(settings.scope).to.equal('document');

      table.settingsScopeEnabled = true;
      table.settingsScope = 'all';
      await flush();
      expect(settings.scopeEnabled).to.be.true;
      expect(settings.scope).to.equal('all');

      settings.scope = 'document';
      expect(table.settingsScope).to.equal('document');
    });

    // ELEMENTS-2005
    test('body cells stay exposed as cells', () => {
      const bodyCells = Array.from(table.querySelectorAll('nuxeo-data-table-row:not([header]) nuxeo-data-table-cell'));
      expect(bodyCells).to.have.length.above(0);
      bodyCells.forEach((cell) => expect(cell.getAttribute('role')).to.equal('cell'));
      const bodyCheckboxes = Array.from(
        table.querySelectorAll('nuxeo-data-table-row:not([header]) nuxeo-data-table-checkbox'),
      );
      expect(bodyCheckboxes).to.have.length.above(0);
      bodyCheckboxes.forEach((checkbox) => expect(checkbox.getAttribute('role')).to.equal('cell'));
    });

    // ELEMENTS-2005: rows must be owned by a row group and every intermediate wrapper must be
    // presentational, otherwise the browser cannot build the table model and the column headers
    // are never associated with the body cells.
    test('rows are grouped and intermediate wrappers are presentational', () => {
      const { shadowRoot } = table;
      const semanticTable = shadowRoot.querySelector('#table');
      expect(table.hasAttribute('role')).to.be.false;
      expect(semanticTable.getAttribute('role')).to.equal('table');
      expect(semanticTable.getAttribute('aria-multiselectable')).to.equal('true');
      expect(semanticTable.contains(shadowRoot.querySelector('#header'))).to.be.true;
      expect(semanticTable.contains(shadowRoot.querySelector('#list'))).to.be.true;
      expect(semanticTable.contains(shadowRoot.querySelector('label'))).to.be.false;
      expect(shadowRoot.querySelector('#header').getAttribute('role')).to.equal('rowgroup');
      expect(shadowRoot.querySelector('#list').getAttribute('role')).to.equal('rowgroup');
      expect(
        shadowRoot
          .querySelector('#list')
          .shadowRoot.querySelector('#items')
          .getAttribute('role'),
      ).to.equal('presentation');
      shadowRoot.querySelectorAll('#list .item').forEach((item) => {
        expect(item.getAttribute('role')).to.equal('presentation');
      });
    });

    // ELEMENTS-2005: exactly one column header per column — no nested duplicate from the header template.
    test('does not expose nested duplicate column headers', () => {
      const columnHeaders = Array.from(table.querySelectorAll('[role="columnheader"]'));
      expect(columnHeaders).to.have.length.above(0);
      columnHeaders.forEach((header) => {
        expect(header.querySelector('[role="columnheader"]')).to.be.null;
      });
      expect(columnHeaders.some((header) => header.tagName.toLowerCase() === 'nuxeo-data-table-cell')).to.be.true;
      expect(columnHeaders.some((header) => header.tagName.toLowerCase() === 'nuxeo-data-table-checkbox')).to.be.true;
    });

    // ELEMENTS-2005: a row group must own at least one row, so an empty list has to stay out of the
    // accessibility tree instead of advertising itself as an empty row group. The Home page cards
    // render empty tables, and axe reports the empty row group as an incomplete table structure.
    test('does not expose an empty list as a row group', async () => {
      const list = table.shadowRoot.querySelector('#list');
      expect(list.getAttribute('role')).to.equal('rowgroup');
      expect(table._computeListRole(undefined)).to.equal('presentation');
      table.items = [];
      await flush();
      expect(list.getAttribute('role')).to.equal('presentation');
      expect(table.shadowRoot.querySelector('#header').getAttribute('role')).to.equal('rowgroup');
      const emptyResult = table.shadowRoot.querySelector('.emptyResult');
      expect(emptyResult.getAttribute('role')).to.equal('presentation');
      expect(emptyResult.querySelector('[role="row"]')).to.be.null;
      expect(emptyResult.querySelector('[aria-live="polite"]')).to.not.be.null;
    });

    // ELEMENTS-2005: the list wrapper lives in `iron-list`'s shadow root, so it may not be reachable yet.
    test('leaves the list wrapper alone when it cannot be reached', () => {
      const list = table.$.list;
      try {
        table.$.list = document.createElement('div');
        expect(() => table._hideListItemsWrapperFromA11yTree()).to.not.throw();
        table.$.list = document.createElement('div');
        table.$.list.attachShadow({ mode: 'open' });
        expect(() => table._hideListItemsWrapperFromA11yTree()).to.not.throw();
      } finally {
        table.$.list = list;
      }
    });

    // ELEMENTS-2005: `wrapper-height` (used by the Home page tables) injects a scroll wrapper between
    // the table and its row group, which must not appear in the accessibility tree.
    test('the wrapper-height scroll wrapper is presentational', () => {
      table._wrapperHeight = '350px';
      table._onWrapperHeightChanged();
      const wrapper = table.shadowRoot.querySelector('.table-wrapper');
      expect(wrapper).to.not.be.null;
      expect(wrapper.getAttribute('role')).to.equal('presentation');
    });
  });
});
