export interface Track {
    name: string;
    artist: string;
    album: string;
    image: string | null;
    url?: string;
    nowplaying?: boolean;
}
