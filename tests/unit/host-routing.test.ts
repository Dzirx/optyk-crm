import { test } from 'node:test';
import assert from 'node:assert/strict';
import { crossHostRedirect, hostKind } from '../../lib/host-routing';

test('hostKind rozpoznaje domeny', () => {
  assert.equal(hostKind('optykcrm.pl'), 'site');
  assert.equal(hostKind('www.optykcrm.pl'), 'site');
  assert.equal(hostKind('OptykCRM.pl:443'), 'site');
  assert.equal(hostKind('app.optykcrm.pl'), 'app');
  assert.equal(hostKind('app.optykcrm.pl, optykcrm.pl'), 'app');
  assert.equal(hostKind('localhost:3000'), 'other');
  assert.equal(hostKind('127.0.0.1:3000'), 'other');
  assert.equal(hostKind('evil-optykcrm.pl'), 'other');
  assert.equal(hostKind('optykcrm.pl.evil.com'), 'other');
  assert.equal(hostKind(null), 'other');
});

test('domena główna: panel i logowanie idą na subdomenę, z zachowaniem ścieżki i zapytania', () => {
  assert.equal(crossHostRedirect('site', '/dashboard', '', false), 'https://app.optykcrm.pl/dashboard');
  assert.equal(crossHostRedirect('site', '/login', '?registered=true', false), 'https://app.optykcrm.pl/login?registered=true');
  assert.equal(crossHostRedirect('site', '/register', '', false), 'https://app.optykcrm.pl/register');
  assert.equal(crossHostRedirect('site', '/work-orders/abc/print', '', true), 'https://app.optykcrm.pl/work-orders/abc/print');
  assert.equal(crossHostRedirect('site', '/admin/businesses', '', true), 'https://app.optykcrm.pl/admin/businesses');
});

test('domena główna: strona informacyjna zostaje', () => {
  for (const p of ['/', '/funkcje', '/jak-to-dziala', '/kontakt', '/polityka-prywatnosci', '/cookies', '/robots.txt', '/sitemap.xml', '/llms.txt']) {
    assert.equal(crossHostRedirect('site', p, '', false), null, p);
  }
  // Prefiks nie może łapać innych ścieżek.
  assert.equal(crossHostRedirect('site', '/dashboardx', '', false), null);
  assert.equal(crossHostRedirect('site', '/loginfoo', '', false), null);
});

test('subdomena panelu: „/” prowadzi do panelu albo logowania', () => {
  assert.equal(crossHostRedirect('app', '/', '', true), 'https://app.optykcrm.pl/dashboard');
  assert.equal(crossHostRedirect('app', '/', '', false), 'https://app.optykcrm.pl/login');
});

test('subdomena panelu: strona informacyjna idzie na domenę główną', () => {
  assert.equal(crossHostRedirect('app', '/funkcje', '', false), 'https://optykcrm.pl/funkcje');
  assert.equal(crossHostRedirect('app', '/polityka-prywatnosci', '', true), 'https://optykcrm.pl/polityka-prywatnosci');
  assert.equal(crossHostRedirect('app', '/cookies', '', false), 'https://optykcrm.pl/cookies');
  assert.equal(crossHostRedirect('app', '/kontakt', '', false), 'https://optykcrm.pl/kontakt');
});

test('subdomena panelu: panel i rejestracja zostają', () => {
  for (const p of ['/login', '/register', '/dashboard', '/customers', '/work-orders/1/print', '/settings']) {
    assert.equal(crossHostRedirect('app', p, '', true), null, p);
  }
});

test('inne domeny (localhost, Windows) nie są przekierowywane', () => {
  for (const p of ['/', '/dashboard', '/login', '/funkcje', '/register']) {
    assert.equal(crossHostRedirect('other', p, '', false), null, p);
  }
});
