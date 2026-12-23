// Reddit refuses its pages in many mobile browsers ("blocked by network security"). A video it
// hosts plays from its HLS playlist; a tapped link to the post opens in the Reddit app.
export const hostedOnReddit = (url: string) => /^(v\.redd\.it|(www\.)?reddit\.com)$/.test(new URL(url).hostname);

export const redditPlaylist = (url: string): string | null => {
    const {hostname, pathname} = new URL(url);
    const id = pathname.split("/")[1];
    return hostname === "v.redd.it" && id ? `https://v.redd.it/${id}/HLSPlaylist.m3u8` : null;
};
