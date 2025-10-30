import { Router } from 'express';
import { verifyAttendanceAndReward } from '../services/attend.js';

const router = Router();

// Verifica ubicación y otorga recompensa
router.post('/', async (req, res) => {
	try {
		const { wallet, siteId, lat, lng } = req.body || {};
		if (!wallet || !siteId || typeof lat !== 'number' || typeof lng !== 'number') {
			return res.status(400).json({ error: 'Campos requeridos: wallet, siteId, lat, lng' });
		}
		const result = await verifyAttendanceAndReward({ wallet, siteId, userLat: lat, userLng: lng });
		res.json(result);
	} catch (err) {
		res.status(500).json({ error: 'Error verificando asistencia', details: err.message });
	}
});

export default router;
