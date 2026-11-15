import type { PageServerLoad } from './$types';
import type { Track } from '$lib/types';

const USERNAME = 'jessehoekema';
const userId = '1263110378666065944';
const TIMEOUT_MS = 3000;

// Each source is fetched independently: a slow or failing one yields null
// instead of stalling or discarding the others.
async function getJson(fetchFn: typeof fetch, url: string) {
    try {
        const res = await fetchFn(url, { signal: AbortSignal.timeout(TIMEOUT_MS) });
        return res.ok ? await res.json() : null;
    } catch (err) {
        console.error(`Error loading ${url}:`, err);
        return null;
    }
}

export const load: PageServerLoad = async ({ fetch }) => {
    const [lastfm, wakatime, discord] = await Promise.all([
        getJson(fetch, `https://lastfm.jessehoekema.com/api/${USERNAME}`),
        getJson(fetch, '/api/wakatime'),
        getJson(fetch, `https://api.lanyard.rest/v1/users/${userId}`)
    ]);

    const track: Track | null = lastfm?.success ? lastfm.data : null;

    const codingSession =
        wakatime && (wakatime.hours || wakatime.minutes)
            ? `${wakatime.hours} Hours & ${wakatime.minutes} Minutes`
            : 'Not coded today';

    const status: string = discord?.data?.discord_status || 'offline';
    const usernameText: string = discord
        ? discord.data?.discord_user?.display_name || 'Unknown User'
        : 'Jessi Flessi';

    return { track, codingSession, status, usernameText };
};
