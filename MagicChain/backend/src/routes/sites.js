import { Router } from 'express';
import { listCertifiedSites, addSite } from '../services/sites.js';

const router = Router();

// Lista sitios certificados (certified=1)
router.get('/', (req, res) => {
	try {
		const sites = listCertifiedSites();
		res.json({ sites });
	} catch (err) {
		res.status(500).json({ error: 'Error listando sitios', details: err.message });
	}
});

// Alta de sitio (admin/testing)
router.post('/', (req, res) => {
	try {
		const { id, name, city, lat, lng, radius_m, certified, certificate_id } = req.body || {};
		if (!id || !name || typeof lat !== 'number' || typeof lng !== 'number' || typeof radius_m !== 'number') {
			return res.status(400).json({ error: 'Campos requeridos: id, name, lat, lng, radius_m' });
		}
		const created = addSite({ id, name, city: city || '', lat, lng, radius_m, certified: certified ? 1 : 0, certificate_id: certificate_id || null });
		res.status(201).json({ site: created });
	} catch (err) {
		res.status(500).json({ error: 'Error creando sitio', details: err.message });
	}
});

export default router;
