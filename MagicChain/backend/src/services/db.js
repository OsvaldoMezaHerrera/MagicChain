import Database from 'better-sqlite3';

let dbInstance = null;

export function initDatabase(dbPath) {
	if (dbInstance) return dbInstance;
	dbInstance = new Database(dbPath);
	// Tablas
	dbInstance.exec(`
		CREATE TABLE IF NOT EXISTS sites (
			id TEXT PRIMARY KEY,
			name TEXT NOT NULL,
			city TEXT,
			lat REAL NOT NULL,
			lng REAL NOT NULL,
			radius_m INTEGER NOT NULL,
			certified INTEGER NOT NULL DEFAULT 0,
			certificate_id TEXT
		);
		CREATE TABLE IF NOT EXISTS visits (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			user_wallet TEXT NOT NULL,
			site_id TEXT NOT NULL,
			timestamp INTEGER NOT NULL,
			FOREIGN KEY(site_id) REFERENCES sites(id)
		);
	`);
	return dbInstance;
}

export function getDb() {
	if (!dbInstance) throw new Error('DB no inicializada');
	return dbInstance;
}
