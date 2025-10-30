import { getDistance } from 'geolib';
import { getSiteById, recordVisit } from './sites.js';
import { awardTokens } from './blockchain.js';

export async function verifyAttendanceAndReward({ wallet, siteId, userLat, userLng }) {
	const site = getSiteById(siteId);
	if (!site) {
		throw new Error('Sitio no encontrado');
	}
	const distance = getDistance(
		{ latitude: userLat, longitude: userLng },
		{ latitude: site.lat, longitude: site.lng }
	);
	if (distance > site.radius_m) {
		return { ok: false, withinRadius: false, distance, radius_m: site.radius_m, message: 'Fuera del área permitida' };
	}
	// Registrar visita
	recordVisit({ wallet, siteId });
	// Otorgar recompensa via Soroban
	const onchain = await awardTokens({ wallet, siteId });
	return { ok: true, withinRadius: true, distance, radius_m: site.radius_m, onchain };
}
