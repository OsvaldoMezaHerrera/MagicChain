import { getDb } from './db.js';

export function listCertifiedSites() {
	const db = getDb();
	const stmt = db.prepare('SELECT id, name, city, lat, lng, radius_m, certified, certificate_id FROM sites WHERE certified = 1');
	return stmt.all();
}

export function addSite(site) {
	const db = getDb();
	const stmt = db.prepare(`INSERT INTO sites (id, name, city, lat, lng, radius_m, certified, certificate_id)
		VALUES (@id, @name, @city, @lat, @lng, @radius_m, @certified, @certificate_id)`);
	stmt.run(site);
	return site;
}

export function getSiteById(siteId) {
	const db = getDb();
	const stmt = db.prepare('SELECT * FROM sites WHERE id = ?');
	return stmt.get(siteId);
}

export function recordVisit({ wallet, siteId }) {
	const db = getDb();
	const stmt = db.prepare('INSERT INTO visits (user_wallet, site_id, timestamp) VALUES (?, ?, ?)');
	stmt.run(wallet, siteId, Date.now());
}
