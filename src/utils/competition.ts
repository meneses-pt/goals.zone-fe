import type {Competition} from "../types";

// ISO 3166 codes of the API's country names; a regional indicator pair renders as the flag.
const ISO: Record<string, string> = {
    Albania: "AL", Algeria: "DZ", Argentina: "AR", Armenia: "AM", Australia: "AU", Austria: "AT", Azerbaijan: "AZ",
    Belarus: "BY", Belgium: "BE", Bolivia: "BO", "Bosnia & Herzegovina": "BA", Brazil: "BR", Bulgaria: "BG",
    Canada: "CA", Chile: "CL", China: "CN", Colombia: "CO", "Costa Rica": "CR", Croatia: "HR", Cyprus: "CY",
    Czechia: "CZ", "Czech Republic": "CZ", Denmark: "DK", Ecuador: "EC", Egypt: "EG", Estonia: "EE",
    Finland: "FI", France: "FR", Georgia: "GE", Germany: "DE", Ghana: "GH", Greece: "GR", Guatemala: "GT",
    Honduras: "HN", Hungary: "HU", Iceland: "IS", India: "IN", Indonesia: "ID", Iran: "IR", Iraq: "IQ",
    Ireland: "IE", Israel: "IL", Italy: "IT", Japan: "JP", Kazakhstan: "KZ", Latvia: "LV", Lithuania: "LT",
    Luxembourg: "LU", Malaysia: "MY", Malta: "MT", Mexico: "MX", Moldova: "MD", Montenegro: "ME", Morocco: "MA",
    Netherlands: "NL", "New Zealand": "NZ", Nigeria: "NG", "North Macedonia": "MK", Norway: "NO",
    Paraguay: "PY", Peru: "PE", Poland: "PL", Portugal: "PT", Qatar: "QA", Romania: "RO", Russia: "RU",
    "Saudi Arabia": "SA", Serbia: "RS", Singapore: "SG", Slovakia: "SK", Slovenia: "SI", "South Africa": "ZA",
    "South Korea": "KR", Spain: "ES", Sweden: "SE", Switzerland: "CH", Thailand: "TH", Tunisia: "TN",
    Turkey: "TR", "Türkiye": "TR", Ukraine: "UA", "United Arab Emirates": "AE", Uruguay: "UY", USA: "US",
    Uzbekistan: "UZ", Venezuela: "VE", Vietnam: "VN",
};

const tagFlag = (region: string) => String.fromCodePoint(
    0x1F3F4, ...Array.from(region, c => 0xE0000 + c.charCodeAt(0)), 0xE007F);

const OTHER: Record<string, string> = {
    England: tagFlag("gbeng"), Scotland: tagFlag("gbsct"), Wales: tagFlag("gbwls"),
    Europe: "🇪🇺", World: "🌍", Africa: "🌍", Asia: "🌏", Oceania: "🌏",
    "South America": "🌎", "North & Central America": "🌎",
};

export const flagFor = (country: string | null): string => {
    if (!country) return "";
    const iso = ISO[country];
    if (iso) return String.fromCodePoint(...Array.from(iso, c => 0x1F1A5 + c.charCodeAt(0)));
    return OTHER[country] ?? "";
};

export const competitionKey = (c: Competition | null | undefined): string =>
    c ? `${c.country ?? ""}|${c.name}` : "";
