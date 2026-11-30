import test from 'node:test';
import assert from 'node:assert/strict';
import { formatBookmark, normalizeUrl, readBookmarks } from '../src/utils/bookmarks.js';

test('normalizes web addresses with and without https to the same value', () => {
  assert.equal(normalizeUrl('https://www.example.com'), normalizeUrl('www.example.com'));
  assert.equal(normalizeUrl('www.example.com'), 'https://www.example.com/');
});

test('recovers from empty, corrupted, legacy, and non-array storage values', () => {
  for (const value of ['', null, '{broken', '"legacy value"', '{"url":"https://example.com"}']) {
    assert.doesNotThrow(() => readBookmarks(value));
    assert.deepEqual(readBookmarks(value), []);
  }
  assert.deepEqual(
    readBookmarks('[{"url":"https://example.com/","slug":"mona-7fk2"},{"url":"www.example.org","slug":"mona-8gL3"},{"url":4,"slug":"bad"}]'),
    [
      { url: 'https://example.com/', slug: 'mona-7fk2' },
      { url: 'https://www.example.org/', slug: 'mona-8gL3' },
    ],
  );
});

test('formats a bookmark with the exact visible separator', () => {
  assert.equal(
    formatBookmark('https://www.example.com', 'mona-7fk2'),
    'https://www.example.com :: mona-7fk2',
  );
});
