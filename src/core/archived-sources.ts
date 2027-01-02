/** The reading copies under `assets/sources/` and how a puzzle finds the ones its record cites. */

import type { Puzzle } from "./puzzle.ts";
import type { AnyCollection } from "./registry.ts";

/**
 * One archived source per entry. A tweet gives its ID and the handle, and the URL, the publication
 * date and the Wayback URL all follow from those. Anything else gives its own URL and, when a
 * capture exists, that capture's URL, because no other page's archive address is derivable.
 * `test/unit/source-archives.test.ts` checks every entry against its file.
 */
export const archivedSources = [
  {
    file: "ballet/bobbyclee-2020-07-31",
    tweet: "1289004702122643456",
    author: "bobbyclee",
    date: "2020-07-31",
    archive: { date: "2020-07-31T01:33:27Z", content: "confirmed" },
  },
  {
    file: "bitimage/aantonop-2015-05-27",
    tweet: "603701870482300928",
    author: "aantonop",
    date: "2015-05-27",
    archive: { date: "2017-09-28T12:09:11Z", content: "confirmed" },
  },
  {
    file: "zden/zd3n-2018-02-21",
    tweet: "966275899757879298",
    author: "Zd3N",
    date: "2018-02-21",
  },
  {
    file: "zden/zd3n-2018-12-24",
    tweet: "1077146640090316800",
    author: "Zd3N",
    date: "2018-12-24",
    archive: { date: "2022-01-29T18:39:39Z", content: "confirmed" },
  },
  {
    file: "genesis/caesrcd-2026-08-22",
    tweet: "2090997418800095526",
    author: "caesrcd",
    date: "2026-08-22",
    archive: { date: "2026-08-22T03:00:08Z", content: "confirmed" },
  },
  {
    file: "genesis/caesrcd-2026-09-05",
    tweet: "2096052655449657713",
    author: "caesrcd",
    date: "2026-09-05",
    archive: { date: "2026-09-05T01:47:50Z", content: "confirmed" },
  },
  {
    file: "genesis/caesrcd-2026-09-10",
    tweet: "2098071674205712636",
    author: "caesrcd",
    date: "2026-09-10",
    archive: { date: "2026-09-10T15:30:42Z", content: "confirmed" },
  },
  {
    file: "genesis/caesrcd-2026-09-18",
    tweet: "2100944026774151611",
    author: "caesrcd",
    date: "2026-09-18",
    archive: { date: "2026-09-18T13:44:24Z", content: "confirmed" },
  },
  {
    file: "genesis/caesrcd-2026-09-24",
    tweet: "2103192783779750018",
    author: "caesrcd",
    date: "2026-09-24",
    archive: { date: "2026-09-24T18:40:09Z", content: "confirmed" },
  },
  {
    file: "genesis/caesrcd-2026-10-06",
    tweet: "2107565388527456292",
    author: "caesrcd",
    date: "2026-10-06",
  },
  {
    file: "genesis/caesrcd-2026-10-17",
    tweet: "2111512567294333206",
    author: "caesrcd",
    date: "2026-10-17",
  },
  {
    file: "movie-enigma/cryptop1r4t3-2022-03-21",
    tweet: "1505915271118262286",
    author: "cryptop1r4t3",
    date: "2022-03-21",
  },
  {
    file: "weave/arpoxy-2019-11-10",
    tweet: "1193546824289832960",
    author: "Arpoxy",
    date: "2019-11-10",
  },
  {
    file: "weave/pogob-2019-05-23",
    tweet: "1131654631250178049",
    author: "PogoB",
    date: "2019-05-23",
  },
  {
    file: "weave/arweavep-2019-06-05",
    tweet: "1136338881593450497",
    author: "ArweaveP",
    date: "2019-06-05",
  },
  {
    file: "weave/arweavep-2019-07-01",
    tweet: "1145585725968125953",
    author: "ArweaveP",
    date: "2019-07-01",
  },
  {
    file: "weave/arweavep-2020-05-22-1263709853660446726",
    tweet: "1263709853660446726",
    author: "ArweaveP",
    date: "2020-05-22",
    archive: { date: "2020-05-22T06:45:27Z", content: "confirmed" },
  },
  {
    file: "weave/arweavep-2020-05-22-1263838484244180992",
    tweet: "1263838484244180992",
    author: "ArweaveP",
    date: "2020-05-22",
  },
  {
    file: "weave/lefevre-2020-05-23",
    tweet: "1264014671046234119",
    author: "_LeFevre_",
    date: "2020-05-23",
    archive: { date: "2020-05-23T02:38:33Z", content: "confirmed" },
  },
  {
    file: "dug/0xflorent-2026-05-31",
    tweet: "2061070356564091258",
    author: "0xFlorent_",
    date: "2026-05-31",
  },
  {
    file: "teikhos/0xflorent-2026-06-21",
    tweet: "2068735759889145906",
    author: "0xFlorent_",
    date: "2026-06-21",
  },
  {
    file: "proof-of-writing/caincurrency-2026-04-14",
    tweet: "2043911484040740939",
    author: "caincurrency",
    date: "2026-04-14",
    archive: { date: "2026-04-14T04:37:26Z", content: "confirmed" },
  },
  {
    file: "proof-of-writing/oritwoen-2026-08-27-2092957918186316275",
    tweet: "2092957918186316275",
    author: "oritwoen",
    date: "2026-08-27",
    archive: { date: "2026-08-27T12:50:27Z", content: "confirmed" },
  },
  {
    file: "proof-of-writing/oritwoen-2026-08-27-2093029042454671607",
    tweet: "2093029042454671607",
    author: "oritwoen",
    date: "2026-08-27",
    archive: { date: "2026-08-27T17:33:04Z", content: "confirmed" },
  },
  {
    file: "school-of-bitcoin/schoolofbitcoin-2024-11-23",
    tweet: "1860193190491619457",
    author: "schoolofbitcoin",
    date: "2024-11-23",
    archive: { date: "2024-11-23T05:26:31Z", content: "confirmed" },
  },
  {
    file: "school-of-bitcoin/schoolofbitcoin-2025-03-07",
    tweet: "1897907304072171821",
    author: "schoolofbitcoin",
    date: "2025-03-07",
    archive: { date: "2025-03-07T07:08:57Z", content: "confirmed" },
  },
  {
    file: "hunting-time/veteranhodl-2026-06-15",
    tweet: "2066614083105738752",
    author: "VeteranHODL",
    date: "2026-06-15",
    archive: { date: "2026-06-15T20:09:27Z", content: "confirmed" },
  },
  {
    file: "hunting-time/veteranhodl-2026-06-29",
    tweet: "2071632285951226106",
    author: "VeteranHODL",
    date: "2026-06-29",
    archive: { date: "2026-06-29T16:30:00Z", content: "confirmed" },
  },
  {
    file: "hunting-time/veteranhodl-2026-07-06",
    tweet: "2074168998938210563",
    author: "VeteranHODL",
    date: "2026-07-06",
    archive: { date: "2026-07-06T16:30:00Z", content: "confirmed" },
  },
  {
    file: "hunting-time/veteranhodl-2026-07-13",
    tweet: "2076705716501610744",
    author: "VeteranHODL",
    date: "2026-07-13",
    archive: { date: "2026-07-13T16:30:00Z", content: "confirmed" },
  },
  {
    file: "hunting-time/veteranhodl-2026-07-20",
    tweet: "2079242430499487893",
    author: "VeteranHODL",
    date: "2026-07-20",
    archive: { date: "2026-07-20T16:30:00Z", content: "confirmed" },
  },
  {
    file: "hunting-time/veteranhodl-2026-07-27",
    tweet: "2081779146196439527",
    author: "VeteranHODL",
    date: "2026-07-27",
    archive: { date: "2026-07-27T16:30:00Z", content: "confirmed" },
  },
  {
    file: "hunting-time/veteranhodl-2026-07-29",
    tweet: "2082504700125966650",
    author: "VeteranHODL",
    date: "2026-07-29",
    archive: { date: "2026-07-29T16:33:06Z", content: "confirmed" },
  },
  {
    file: "hunting-time/veteranhodl-2026-08-01-2083486983142142452",
    tweet: "2083486983142142452",
    author: "VeteranHODL",
    date: "2026-08-01",
    archive: { date: "2026-08-01T09:36:20Z", content: "confirmed" },
  },
  {
    file: "hunting-time/veteranhodl-2026-08-01-2083592109647401333",
    tweet: "2083592109647401333",
    author: "VeteranHODL",
    date: "2026-08-01",
    archive: { date: "2026-08-01T16:34:04Z", content: "confirmed" },
  },
  {
    file: "hunting-time/veteranhodl-2026-08-03",
    tweet: "2084315859770872026",
    author: "VeteranHODL",
    date: "2026-08-03",
    archive: { date: "2026-08-03T16:30:00Z", content: "confirmed" },
  },
  {
    file: "hunting-time/veteranhodl-2026-08-06",
    tweet: "2085434753092653555",
    author: "VeteranHODL",
    date: "2026-08-06",
    archive: { date: "2026-08-06T18:36:05Z", content: "confirmed" },
  },
  {
    file: "hunting-time/veteranhodl-2026-08-09",
    tweet: "2086490186888986672",
    author: "VeteranHODL",
    date: "2026-08-09",
    archive: { date: "2026-08-09T16:30:00Z", content: "confirmed" },
  },
  {
    file: "hunting-time/veteranhodl-2026-08-11",
    tweet: "2087297821921640942",
    author: "VeteranHODL",
    date: "2026-08-11",
    archive: { date: "2026-08-11T21:59:15Z", content: "confirmed" },
  },
  {
    file: "hunting-time/veteranhodl-2026-08-13",
    tweet: "2087893684633141356",
    author: "VeteranHODL",
    date: "2026-08-13",
    archive: { date: "2026-08-13T13:27:00Z", content: "confirmed" },
  },
  {
    file: "hunting-time/veteranhodl-2026-08-15",
    tweet: "2088547059452235917",
    author: "VeteranHODL",
    date: "2026-08-15",
    archive: { date: "2026-08-15T08:43:16Z", content: "confirmed" },
  },
  {
    file: "hunting-time/veteranhodl-2026-08-18",
    tweet: "2089798740978577809",
    author: "VeteranHODL",
    date: "2026-08-18",
    archive: { date: "2026-08-18T19:37:01Z", content: "confirmed" },
  },
  {
    file: "hunting-time/veteranhodl-2026-08-20",
    tweet: "2090400955707830480",
    author: "VeteranHODL",
    date: "2026-08-20",
    archive: { date: "2026-08-20T11:30:00Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2024-12-21",
    tweet: "1870319691295764655",
    author: "GemfinderOfX",
    date: "2024-12-21",
  },
  {
    file: "9vw04/gemfinderofx-2024-12-22",
    tweet: "1870866790752141328",
    author: "GemfinderOfX",
    date: "2024-12-22",
  },
  {
    file: "9vw04/gemfinderofx-2025-01-01",
    tweet: "1874575103230652759",
    author: "GemfinderOfX",
    date: "2025-01-01",
    archive: { date: "2025-01-01T21:55:07Z", content: "confirmed", handle: "IrrationalLibs" },
  },
  {
    file: "9vw04/gemfinderofx-2025-01-02",
    tweet: "1874632897459871930",
    author: "GemfinderOfX",
    date: "2025-01-02",
    archive: { date: "2025-01-02T01:44:46Z", content: "confirmed", handle: "IrrationalLibs" },
  },
  {
    file: "9vw04/gemfinderofx-2025-01-04-1875410257754882121",
    tweet: "1875410257754882121",
    author: "GemfinderOfX",
    date: "2025-01-04",
    archive: { date: "2025-01-04T05:13:43Z", content: "confirmed", handle: "IrrationalLibs" },
  },
  {
    file: "9vw04/gemfinderofx-2025-01-04-1875574373853360303",
    tweet: "1875574373853360303",
    author: "GemfinderOfX",
    date: "2025-01-04",
    archive: { date: "2025-01-04T16:05:51Z", content: "confirmed", handle: "IrrationalLibs" },
  },
  {
    file: "9vw04/gemfinderofx-2025-01-05-1875737695177339343",
    tweet: "1875737695177339343",
    author: "GemfinderOfX",
    date: "2025-01-05",
    archive: { date: "2025-01-05T02:54:50Z", content: "confirmed", handle: "IrrationalLibs" },
  },
  {
    file: "9vw04/gemfinderofx-2025-01-05-1875982446598181044",
    tweet: "1875982446598181044",
    author: "GemfinderOfX",
    date: "2025-01-05",
    archive: { date: "2025-01-05T19:07:23Z", content: "confirmed", handle: "IrrationalLibs" },
  },
  {
    file: "9vw04/gemfinderofx-2025-01-06",
    tweet: "1876302447796486163",
    author: "GemfinderOfX",
    date: "2025-01-06",
    archive: { date: "2025-01-06T16:18:58Z", content: "confirmed", handle: "IrrationalLibs" },
  },
  {
    file: "9vw04/gemfinderofx-2025-01-09",
    tweet: "1877378647050338548",
    author: "GemfinderOfX",
    date: "2025-01-09",
  },
  {
    file: "9vw04/gemfinderofx-2025-01-13-1878634169410203733",
    tweet: "1878634169410203733",
    author: "GemfinderOfX",
    date: "2025-01-13",
    archive: { date: "2025-01-13T02:44:23Z", content: "confirmed", handle: "IrrationalLibs" },
  },
  {
    file: "9vw04/gemfinderofx-2025-01-13-1878635172754788512",
    tweet: "1878635172754788512",
    author: "GemfinderOfX",
    date: "2025-01-13",
    archive: { date: "2025-01-13T02:48:23Z", content: "confirmed", handle: "IrrationalLibs" },
  },
  {
    file: "9vw04/gemfinderofx-2026-02-13",
    tweet: "2022387091565613567",
    author: "GemfinderOfX",
    date: "2026-02-13",
    archive: { date: "2026-02-13T19:07:11Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-03-01",
    tweet: "2027938957112279215",
    author: "GemfinderOfX",
    date: "2026-03-01",
    archive: { date: "2026-03-01T02:48:19Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-11-16-2122181658984284485",
    tweet: "2122181658984284485",
    author: "GemfinderOfX",
    date: "2026-11-16",
  },
  {
    file: "9vw04/gemfinderofx-2026-11-16-2122360200921550936",
    tweet: "2122360200921550936",
    author: "GemfinderOfX",
    date: "2026-11-16",
  },
  {
    file: "9vw04/gemfinderofx-2026-11-16-2122436606015713739",
    tweet: "2122436606015713739",
    author: "GemfinderOfX",
    date: "2026-11-16",
    archive: { date: "2026-11-16T21:08:14Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-11-21",
    tweet: "2124012727668748461",
    author: "GemfinderOfX",
    date: "2026-11-21",
    archive: { date: "2026-11-21T05:31:11Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-11-24-2125092863038124541",
    tweet: "2125092863038124541",
    author: "GemfinderOfX",
    date: "2026-11-24",
    archive: { date: "2026-11-24T05:03:15Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-11-24-2125356189613781186",
    tweet: "2125356189613781186",
    author: "GemfinderOfX",
    date: "2026-11-24",
    archive: { date: "2026-11-24T22:29:37Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-11-27",
    tweet: "2126384850781475133",
    author: "GemfinderOfX",
    date: "2026-11-27",
    archive: { date: "2026-11-27T18:37:09Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-08-2130391382930112544",
    tweet: "2130391382930112544",
    author: "GemfinderOfX",
    date: "2026-12-08",
    archive: { date: "2026-12-08T19:57:41Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-08-2130427801325154716",
    tweet: "2130427801325154716",
    author: "GemfinderOfX",
    date: "2026-12-08",
    archive: { date: "2026-12-08T22:22:23Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-08-2130433759522791891",
    tweet: "2130433759522791891",
    author: "GemfinderOfX",
    date: "2026-12-08",
    archive: { date: "2026-12-08T22:46:04Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-09-2130463673206616566",
    tweet: "2130463673206616566",
    author: "GemfinderOfX",
    date: "2026-12-09",
    archive: { date: "2026-12-09T00:44:56Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-09-2130716105316642937",
    tweet: "2130716105316642937",
    author: "GemfinderOfX",
    date: "2026-12-09",
    archive: { date: "2026-12-09T17:28:00Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-11-2131391353125028187",
    tweet: "2131391353125028187",
    author: "GemfinderOfX",
    date: "2026-12-11",
    archive: { date: "2026-12-11T14:11:12Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-11-2131392651085906022",
    tweet: "2131392651085906022",
    author: "GemfinderOfX",
    date: "2026-12-11",
    archive: { date: "2026-12-11T14:16:22Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-11-2131496096644104326",
    tweet: "2131496096644104326",
    author: "GemfinderOfX",
    date: "2026-12-11",
    archive: { date: "2026-12-11T21:07:25Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-12-2131559163004350926",
    tweet: "2131559163004350926",
    author: "GemfinderOfX",
    date: "2026-12-12",
    archive: { date: "2026-12-12T01:18:01Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-12-2131625975339438263",
    tweet: "2131625975339438263",
    author: "GemfinderOfX",
    date: "2026-12-12",
    archive: { date: "2026-12-12T05:43:30Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-12-2131878249080951135",
    tweet: "2131878249080951135",
    author: "GemfinderOfX",
    date: "2026-12-12",
    archive: { date: "2026-12-12T22:25:57Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-14",
    tweet: "2132360735246409792",
    author: "GemfinderOfX",
    date: "2026-12-14",
    archive: { date: "2026-12-14T06:23:11Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-15",
    tweet: "2132902986234179741",
    author: "GemfinderOfX",
    date: "2026-12-15",
    archive: { date: "2026-12-15T18:17:53Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-17-2133434747569504307",
    tweet: "2133434747569504307",
    author: "GemfinderOfX",
    date: "2026-12-17",
    archive: { date: "2026-12-17T05:30:55Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-17-2133435811232448699",
    tweet: "2133435811232448699",
    author: "GemfinderOfX",
    date: "2026-12-17",
    archive: { date: "2026-12-17T05:35:09Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-17-2133451812653183155",
    tweet: "2133451812653183155",
    author: "GemfinderOfX",
    date: "2026-12-17",
    archive: { date: "2026-12-17T06:38:44Z", content: "confirmed" },
  },
  {
    file: "9vw04/kashifl03677670-2026-12-17",
    tweet: "2133647087770423746",
    author: "Kashifl03677670",
    date: "2026-12-17",
    archive: { date: "2026-12-17T19:34:41Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-17-2133648275425370377",
    tweet: "2133648275425370377",
    author: "GemfinderOfX",
    date: "2026-12-17",
    archive: { date: "2026-12-17T19:39:24Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-18-2133769936602534093",
    tweet: "2133769936602534093",
    author: "GemfinderOfX",
    date: "2026-12-18",
    archive: { date: "2026-12-18T03:42:51Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-18-2133771161414848744",
    tweet: "2133771161414848744",
    author: "GemfinderOfX",
    date: "2026-12-18",
    archive: { date: "2026-12-18T03:47:43Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-18-2133783117966286992",
    tweet: "2133783117966286992",
    author: "GemfinderOfX",
    date: "2026-12-18",
    archive: { date: "2026-12-18T04:35:13Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-19-2134152339368157472",
    tweet: "2134152339368157472",
    author: "GemfinderOfX",
    date: "2026-12-19",
    archive: { date: "2026-12-19T05:02:22Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-19-2134161834106310905",
    tweet: "2134161834106310905",
    author: "GemfinderOfX",
    date: "2026-12-19",
    archive: { date: "2026-12-19T05:40:06Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-19-2134199363799068845",
    tweet: "2134199363799068845",
    author: "GemfinderOfX",
    date: "2026-12-19",
    archive: { date: "2026-12-19T08:09:14Z", content: "confirmed" },
  },
  {
    file: "9vw04/solver1998-2026-12-19",
    tweet: "2134216092134334854",
    author: "solver1998",
    date: "2026-12-19",
    archive: { date: "2026-12-19T09:15:42Z", content: "confirmed" },
  },
  {
    file: "9vw04/kashifl03677670-2026-12-19",
    tweet: "2134310134260314552",
    author: "Kashifl03677670",
    date: "2026-12-19",
    archive: { date: "2026-12-19T15:29:24Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-19-2134312692450205998",
    tweet: "2134312692450205998",
    author: "GemfinderOfX",
    date: "2026-12-19",
    archive: { date: "2026-12-19T15:39:34Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-19-2134312717796397404",
    tweet: "2134312717796397404",
    author: "GemfinderOfX",
    date: "2026-12-19",
    archive: { date: "2026-12-19T15:39:40Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-19-2134378289288593558",
    tweet: "2134378289288593558",
    author: "GemfinderOfX",
    date: "2026-12-19",
    archive: { date: "2026-12-19T20:00:13Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-19-2134396455779766739",
    tweet: "2134396455779766739",
    author: "GemfinderOfX",
    date: "2026-12-19",
    archive: { date: "2026-12-19T21:12:24Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-19-2134400436551762381",
    tweet: "2134400436551762381",
    author: "GemfinderOfX",
    date: "2026-12-19",
    archive: { date: "2026-12-19T21:28:13Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-19-2134415444220223695",
    tweet: "2134415444220223695",
    author: "GemfinderOfX",
    date: "2026-12-19",
    archive: { date: "2026-12-19T22:27:52Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-19-2134431419707650310",
    tweet: "2134431419707650310",
    author: "GemfinderOfX",
    date: "2026-12-19",
    archive: { date: "2026-12-19T23:31:20Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-19-2134432043266363788",
    tweet: "2134432043266363788",
    author: "GemfinderOfX",
    date: "2026-12-19",
    archive: { date: "2026-12-19T23:33:49Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-19-2134437605089644598",
    tweet: "2134437605089644598",
    author: "GemfinderOfX",
    date: "2026-12-19",
    archive: { date: "2026-12-19T23:55:55Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-20-2134446406723318184",
    tweet: "2134446406723318184",
    author: "GemfinderOfX",
    date: "2026-12-20",
    archive: { date: "2026-12-20T00:30:54Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-20-2134463332396699992",
    tweet: "2134463332396699992",
    author: "GemfinderOfX",
    date: "2026-12-20",
    archive: { date: "2026-12-20T01:38:09Z", content: "confirmed" },
  },
  {
    file: "9vw04/coolguy67cl-2026-12-20",
    tweet: "2134474514029580406",
    author: "CoolGuy67cl",
    date: "2026-12-20",
  },
  {
    file: "9vw04/gemfinderofx-2026-12-20-2134475389154324487",
    tweet: "2134475389154324487",
    author: "GemfinderOfX",
    date: "2026-12-20",
    archive: { date: "2026-12-20T02:26:04Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-20-2134516649151836363",
    tweet: "2134516649151836363",
    author: "GemfinderOfX",
    date: "2026-12-20",
    archive: { date: "2026-12-20T05:10:01Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-20-2134519763112177901",
    tweet: "2134519763112177901",
    author: "GemfinderOfX",
    date: "2026-12-20",
    archive: { date: "2026-12-20T05:22:23Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-20-2134718027451236387",
    tweet: "2134718027451236387",
    author: "GemfinderOfX",
    date: "2026-12-20",
    archive: { date: "2026-12-20T18:30:13Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-20-2134724561489084845",
    tweet: "2134724561489084845",
    author: "GemfinderOfX",
    date: "2026-12-20",
    archive: { date: "2026-12-20T18:56:11Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-20-2134761429404356674",
    tweet: "2134761429404356674",
    author: "GemfinderOfX",
    date: "2026-12-20",
    archive: { date: "2026-12-20T21:22:41Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-21-2134845980608733481",
    tweet: "2134845980608733481",
    author: "GemfinderOfX",
    date: "2026-12-21",
    archive: { date: "2026-12-21T02:58:39Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-21-2134858841213014394",
    tweet: "2134858841213014394",
    author: "GemfinderOfX",
    date: "2026-12-21",
    archive: { date: "2026-12-21T03:49:46Z", content: "confirmed" },
  },
  {
    file: "9vw04/archeremon-2026-12-20",
    tweet: "2134448733026738593",
    author: "Archeremon",
    date: "2026-12-20",
    archive: { date: "2026-12-20T00:40:08Z", content: "confirmed" },
  },
  {
    file: "9vw04/chrisi84cr-2026-12-20",
    tweet: "2134606011432337573",
    author: "ChrisI84cr",
    date: "2026-12-20",
    archive: { date: "2026-12-20T11:05:06Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-22",
    tweet: "2135201964829122841",
    author: "GemfinderOfX",
    date: "2026-12-22",
    archive: { date: "2026-12-22T02:33:13Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-26-2136627030250934361",
    tweet: "2136627030250934361",
    author: "GemfinderOfX",
    date: "2026-12-26",
  },
  {
    file: "9vw04/gemfinderofx-2026-12-26-2136634606644601145",
    tweet: "2136634606644601145",
    author: "GemfinderOfX",
    date: "2026-12-26",
  },
  {
    file: "9vw04/gemfinderofx-2026-12-26-2136642513872294035",
    tweet: "2136642513872294035",
    author: "GemfinderOfX",
    date: "2026-12-26",
  },
  {
    file: "9vw04/gemfinderofx-2026-12-26-2136653581478768887",
    tweet: "2136653581478768887",
    author: "GemfinderOfX",
    date: "2026-12-26",
  },
  {
    file: "9vw04/gemfinderofx-2026-12-26-2136657429551349906",
    tweet: "2136657429551349906",
    author: "GemfinderOfX",
    date: "2026-12-26",
  },
  {
    file: "9vw04/gemfinderofx-2026-12-26-2136659860045582771",
    tweet: "2136659860045582771",
    author: "GemfinderOfX",
    date: "2026-12-26",
  },
  {
    file: "9vw04/gemfinderofx-2026-12-26-2136692827384062024",
    tweet: "2136692827384062024",
    author: "GemfinderOfX",
    date: "2026-12-26",
  },
  {
    file: "9vw04/gemfinderofx-2026-12-26-2136856393642827847",
    tweet: "2136856393642827847",
    author: "GemfinderOfX",
    date: "2026-12-26",
  },
  {
    file: "9vw04/gemfinderofx-2026-12-26-2136858792881262971",
    tweet: "2136858792881262971",
    author: "GemfinderOfX",
    date: "2026-12-26",
  },
  {
    file: "9vw04/gemfinderofx-2026-12-21-2135148720564142585",
    tweet: "2135148720564142585",
    author: "GemfinderOfX",
    date: "2026-12-21",
    archive: { date: "2026-12-21T23:01:38Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-22-2135461777278456093",
    tweet: "2135461777278456093",
    author: "GemfinderOfX",
    date: "2026-12-22",
    archive: { date: "2026-12-22T19:45:37Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-22-2135517991186141399",
    tweet: "2135517991186141399",
    author: "GemfinderOfX",
    date: "2026-12-22",
    archive: { date: "2026-12-22T23:28:59Z", content: "confirmed" },
  },
  {
    file: "9vw04/gemfinderofx-2026-12-24-2136187565569102010",
    tweet: "2136187565569102010",
    author: "GemfinderOfX",
    date: "2026-12-24",
  },
  {
    file: "9vw04/gemfinderofx-2026-12-24-2136188702225576250",
    tweet: "2136188702225576250",
    author: "GemfinderOfX",
    date: "2026-12-24",
  },
  {
    file: "9vw04/gemfinderofx-2026-12-27-2137240704573493644",
    tweet: "2137240704573493644",
    author: "GemfinderOfX",
    date: "2026-12-27",
  },
  {
    file: "9vw04/gemfinderofx-2026-12-27-2137241576267284504",
    tweet: "2137241576267284504",
    author: "GemfinderOfX",
    date: "2026-12-27",
  },
  {
    file: "9vw04/gemfinderofx-2026-12-27-2137301529187188781",
    tweet: "2137301529187188781",
    author: "GemfinderOfX",
    date: "2026-12-27",
  },
  {
    file: "9vw04/gemfinderofx-2026-12-27-2137307707371860480",
    tweet: "2137307707371860480",
    author: "GemfinderOfX",
    date: "2026-12-27",
  },
  {
    file: "9vw04/gemfinderofx-2026-12-27-2137313898093334884",
    tweet: "2137313898093334884",
    author: "GemfinderOfX",
    date: "2026-12-27",
  },
  {
    file: "3point5/gemfinderofx-2027-01-01-2139063726028497004",
    tweet: "2139063726028497004",
    author: "GemfinderOfX",
    date: "2027-01-01",
  },
  {
    file: "3point5/gemfinderofx-2027-01-01-2139074216544911758",
    tweet: "2139074216544911758",
    author: "GemfinderOfX",
    date: "2027-01-01",
  },
  {
    file: "3point5/gemfinderofx-2027-01-01-2139083861342699617",
    tweet: "2139083861342699617",
    author: "GemfinderOfX",
    date: "2027-01-01",
  },
  {
    file: "3point5/gemfinderofx-2027-01-01-2139099820954661141",
    tweet: "2139099820954661141",
    author: "GemfinderOfX",
    date: "2027-01-01",
  },
  {
    file: "3point5/gemfinderofx-2027-01-02-2139163405265334427",
    tweet: "2139163405265334427",
    author: "GemfinderOfX",
    date: "2027-01-02",
  },
  {
    file: "3point5/ctrl_overr1de-2027-01-02-2139172099260326235",
    tweet: "2139172099260326235",
    author: "ctrl_OVERR1DE",
    date: "2027-01-02",
  },
  {
    file: "3point5/gemfinderofx-2027-01-02-2139173522295701870",
    tweet: "2139173522295701870",
    author: "GemfinderOfX",
    date: "2027-01-02",
  },
  {
    file: "3point5/ctrl_overr1de-2027-01-02-2139181503410053285",
    tweet: "2139181503410053285",
    author: "ctrl_OVERR1DE",
    date: "2027-01-02",
  },
  {
    file: "bitaddress/q-2023-10-06",
    url: "https://stacker.news/items/275973",
    author: "q",
    date: "2023-10-06",
    archive: {
      url: "https://web.archive.org/web/20260211205609/https://stacker.news/items/275973",
      date: "2026-02-11T20:56:09Z",
      content: "confirmed",
    },
  },
  {
    file: "liberte-guidant-le-peuple/pascalboyart-2019-01-07",
    url: "https://www.reddit.com/r/Bitcoin/comments/adc601/street_art_treasure_hunt_with_a_bitcoin_puzzle/",
    author: "u/Pascalboyart",
    date: "2019-01-07",
    archive: {
      url: "https://web.archive.org/web/20230610212737/https://old.reddit.com/r/Bitcoin/comments/adc601/street_art_treasure_hunt_with_a_bitcoin_puzzle/",
      date: "2023-06-10T21:27:37Z",
      content: "confirmed",
    },
  },
  {
    file: "pep-puzzles/due-bug2274-2025-03-08",
    url: "https://www.reddit.com/r/pepecoin/comments/1iw94ma/pepecoin_puzzle_solve_it_to_unlock_%E1%B5%BD1000000/mgqejaz/",
    author: "u/Due_Bug2274",
    date: "2025-03-08",
  },
  {
    file: "pep-puzzles/aggressiverip2915-2025-02-24",
    url: "https://www.reddit.com/r/pepecoin/comments/1ix62uk/writeup_%E1%B5%BDep_puzzle_2_by_deminimis0_spoilers/",
    author: "u/AggressiveRip2915",
    date: "2025-02-24",
    archive: {
      url: "https://web.archive.org/web/20250301122211/https://www.reddit.com/r/pepecoin/comments/1ix62uk/writeup_%E1%B5%BDep_puzzle_2_by_deminimis0_spoilers/",
      date: "2025-03-01T12:22:11Z",
      content: "unverified",
    },
  },
  {
    file: "pep-puzzles/ensinus-2025-02-28",
    url: "https://www.reddit.com/r/pepecoin/comments/1j0kq8t/writeup_%E1%B5%BDep_puzzle_3_by_deminimis0_spoilers/",
    author: "u/ensinus",
    date: "2025-02-28",
  },
  {
    file: "pep-puzzles/kevler0x-2026-08-21",
    url: "https://www.reddit.com/r/pepecoin/comments/1vuinfp/%E1%B5%BDep_puzzles_9_and_11_by_deminimis0_solved/",
    author: "u/kevler0x",
    date: "2026-08-21",
  },
  {
    file: "doges-gambit/cryptopuzzlers-2020-12-11",
    url: "https://www.reddit.com/r/dogecoin/comments/kbcptp/10000_doge_reward_new_cryptocurrency_video_puzzle/",
    author: "u/CryptoPuzzlers",
    date: "2020-12-11",
    archive: {
      url: "https://web.archive.org/web/20230621100631/https://old.reddit.com/r/dogecoin/comments/kbcptp/10000_doge_reward_new_cryptocurrency_video_puzzle/",
      date: "2023-06-21T10:06:31Z",
      content: "confirmed",
    },
  },
  {
    file: "doges-gambit/cryptopuzzlers-2021-01-29",
    url: "https://www.reddit.com/r/dogecoin/comments/l7foig/400_unsolved_dogecoin_video_puzzle_10000_doge/",
    author: "u/CryptoPuzzlers",
    date: "2021-01-29",
    archive: {
      url: "https://web.archive.org/web/20260929192844/https://www.reddit.com/r/dogecoin/comments/l7foig/400_unsolved_dogecoin_video_puzzle_10000_doge/",
      date: "2026-09-29T19:28:44Z",
      content: "confirmed",
    },
  },
  {
    file: "powerful-moss/logicbeach-2025-01-17-page",
    url: "https://logicbeach.xyz/powerfulmoss",
    author: "LogicBeach",
    date: "2025-01-17",
    archive: {
      url: "https://web.archive.org/web/20250303003748/https://logicbeach.xyz/powerfulmoss",
      date: "2025-03-03T00:37:48Z",
      content: "confirmed",
    },
  },
  {
    file: "powerful-moss/logicbeach-2024-03-26",
    url: "https://farcaster.xyz/logic-beach/0x79eeff14",
    author: "logic-beach",
    date: "2024-03-26",
  },
  {
    file: "powerful-moss/logicbeach-2024-04-14-0x0a3431a4",
    url: "https://farcaster.xyz/logic-beach/0x0a3431a4",
    author: "logic-beach",
    date: "2024-04-14",
  },
  {
    file: "powerful-moss/logicbeach-2024-04-14-0x7e781ad1",
    url: "https://farcaster.xyz/logic-beach/0x7e781ad1",
    author: "logic-beach",
    date: "2024-04-14",
  },
  {
    file: "powerful-moss/logicbeach-2024-09-02",
    url: "https://farcaster.xyz/logic-beach/0x6ac613af",
    author: "logic-beach",
    date: "2024-09-02",
  },
  {
    file: "powerful-moss/logicbeach-2025-01-17-0x57ab427d",
    url: "https://farcaster.xyz/logic-beach/0x57ab427d",
    author: "logic-beach",
    date: "2025-01-17",
  },
  {
    file: "powerful-moss/logicbeach-2025-01-24",
    url: "https://farcaster.xyz/logic-beach/0x6179943b",
    author: "logic-beach",
    date: "2025-01-24",
  },
  {
    file: "trivia-brainwallet/kierkegaard-soren-2017-10-19",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/77g5h7/meta_new_puzzle_in_development_005_btc_eta_is/",
    author: "u/Kierkegaard_Soren",
    date: "2017-10-19",
    archive: {
      url: "https://web.archive.org/web/20230612132032/https://old.reddit.com/r/bitcoinpuzzles/comments/77g5h7/meta_new_puzzle_in_development_005_btc_eta_is/",
      date: "2023-06-12T13:20:32Z",
      content: "confirmed",
    },
  },
  {
    file: "trivia-brainwallet/kierkegaard-soren-2017-11-04",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/7asy51/brainwallet_puzzle_004_btc_reward/",
    author: "u/Kierkegaard_Soren",
    date: "2017-11-04",
    archive: {
      url: "https://web.archive.org/web/20230610055046/https://old.reddit.com/r/bitcoinpuzzles/comments/7asy51/brainwallet_puzzle_004_btc_reward/",
      date: "2023-06-10T05:50:46Z",
      content: "confirmed",
    },
  },
  {
    file: "book-quiz/aoinakamoto-2019-04-06",
    url: "https://www.reddit.com/r/YangForPresidentHQ/comments/b9zg9p/7_million_book_quiz_challenge_to_this_subreddit/",
    author: "u/AoiNakamoto",
    date: "2019-04-06",
    archive: {
      url: "https://web.archive.org/web/20230611183532/https://old.reddit.com/r/YangForPresidentHQ/comments/b9zg9p/7_million_book_quiz_challenge_to_this_subreddit/",
      date: "2023-06-11T18:35:32Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-07",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bacd6l/easy_7_mbtc_quizchain_experiment/",
    author: "u/AoiNakamoto",
    date: "2019-04-07",
    archive: {
      url: "https://web.archive.org/web/20230611083439/https://old.reddit.com/r/bitcoinpuzzles/comments/bacd6l/easy_7_mbtc_quizchain_experiment/",
      date: "2023-06-11T08:34:39Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-07-badtpz",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/badtpz/easy_7_mbtc_quizchain_block_2/",
    author: "u/AoiNakamoto",
    date: "2019-04-07",
    archive: {
      url: "https://web.archive.org/web/20230611110306/https://old.reddit.com/r/bitcoinpuzzles/comments/badtpz/easy_7_mbtc_quizchain_block_2/",
      date: "2023-06-11T11:03:06Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-07-bae43s",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bae43s/easy_7_mbtc_quizchain_block_3/",
    author: "u/AoiNakamoto",
    date: "2019-04-07",
    archive: {
      url: "https://web.archive.org/web/20230611090018/https://old.reddit.com/r/bitcoinpuzzles/comments/bae43s/easy_7_mbtc_quizchain_block_3/",
      date: "2023-06-11T09:00:18Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-07-baejeg",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/baejeg/medium_7_mbtc_quizchain_block_4/",
    author: "u/AoiNakamoto",
    date: "2019-04-07",
    archive: {
      url: "https://web.archive.org/web/20230611095721/https://old.reddit.com/r/bitcoinpuzzles/comments/baejeg/medium_7_mbtc_quizchain_block_4/",
      date: "2023-06-11T09:57:21Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-07-baf89m",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/baf89m/easy_7_mbtc_quizchain_block_5/",
    author: "u/AoiNakamoto",
    date: "2019-04-07",
    archive: {
      url: "https://web.archive.org/web/20230611162510/https://old.reddit.com/r/bitcoinpuzzles/comments/baf89m/easy_7_mbtc_quizchain_block_5/",
      date: "2023-06-11T16:25:10Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-07-bafyoo",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bafyoo/hard_7_mbtc_quizchain_block_6/",
    author: "u/AoiNakamoto",
    date: "2019-04-07",
    archive: {
      url: "https://web.archive.org/web/20230610213329/https://old.reddit.com/r/bitcoinpuzzles/comments/bafyoo/hard_7_mbtc_quizchain_block_6/",
      date: "2023-06-10T21:33:29Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-08-baok2v",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/baok2v/medium_77_mbtc_quizchain_block_lucky_7/",
    author: "u/AoiNakamoto",
    date: "2019-04-08",
    archive: {
      url: "https://web.archive.org/web/20230612105659/https://old.reddit.com/r/bitcoinpuzzles/comments/baok2v/medium_77_mbtc_quizchain_block_lucky_7/",
      date: "2023-06-12T10:56:59Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-08-bar0ty",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bar0ty/very_easy_7_mbtc_quizchain_block_8/",
    author: "u/AoiNakamoto",
    date: "2019-04-08",
    archive: {
      url: "https://web.archive.org/web/20230616152136/https://old.reddit.com/r/bitcoinpuzzles/comments/bar0ty/very_easy_7_mbtc_quizchain_block_8/",
      date: "2023-06-16T15:21:36Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-08-baswxz",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/baswxz/easy_7_mbtc_quizchain_block_9/",
    author: "u/AoiNakamoto",
    date: "2019-04-08",
    archive: {
      url: "https://web.archive.org/web/20230611152622/https://old.reddit.com/r/bitcoinpuzzles/comments/baswxz/easy_7_mbtc_quizchain_block_9/",
      date: "2023-06-11T15:26:22Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-09-bb1ajr",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bb1ajr/easy_7_mbtc_quizchain_block_10/",
    author: "u/AoiNakamoto",
    date: "2019-04-09",
  },
  {
    file: "quizchain/aoinakamoto-2019-04-09-bb2vwf",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bb2vwf/expert_7_mbtc_quizchain_block_11/",
    author: "u/AoiNakamoto",
    date: "2019-04-09",
    archive: {
      url: "https://web.archive.org/web/20230611182209/https://old.reddit.com/r/bitcoinpuzzles/comments/bb2vwf/expert_7_mbtc_quizchain_block_11/",
      date: "2023-06-11T18:22:09Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-09-bb3n8i",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bb3n8i/easy_7_mbtc_quizchain_block_12/",
    author: "u/AoiNakamoto",
    date: "2019-04-09",
    archive: {
      url: "https://web.archive.org/web/20230611074439/https://old.reddit.com/r/bitcoinpuzzles/comments/bb3n8i/easy_7_mbtc_quizchain_block_12/",
      date: "2023-06-11T07:44:39Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-09-bb4c7q",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bb4c7q/impossible_for_now_7mbtc_quizchain_unlucky_block/",
    author: "u/AoiNakamoto",
    date: "2019-04-09",
    archive: {
      url: "https://web.archive.org/web/20230611110221/https://old.reddit.com/r/bitcoinpuzzles/comments/bb4c7q/impossible_for_now_7mbtc_quizchain_unlucky_block/",
      date: "2023-06-11T11:02:21Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-09-bb4ifd",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bb4ifd/easy_7_mbtc_quizchain_block_14/",
    author: "u/AoiNakamoto",
    date: "2019-04-09",
    archive: {
      url: "https://web.archive.org/web/20230611112909/https://old.reddit.com/r/bitcoinpuzzles/comments/bb4ifd/easy_7_mbtc_quizchain_block_14/",
      date: "2023-06-11T11:29:09Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-09-bb7q8r",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bb7q8r/easy_7_mbtc_quizchain_block_15/",
    author: "u/AoiNakamoto",
    date: "2019-04-09",
    archive: {
      url: "https://web.archive.org/web/20230611171702/https://old.reddit.com/r/bitcoinpuzzles/comments/bb7q8r/easy_7_mbtc_quizchain_block_15/",
      date: "2023-06-11T17:17:02Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-09-bbeuye",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bbeuye/medium_7_mbtc_quizchain_block_16/",
    author: "u/AoiNakamoto",
    date: "2019-04-09",
    archive: {
      url: "https://web.archive.org/web/20230611122311/https://old.reddit.com/r/bitcoinpuzzles/comments/bbeuye/medium_7_mbtc_quizchain_block_16/",
      date: "2023-06-11T12:23:11Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-09-bbf7cl",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bbf7cl/expert_8_mbtc_quizchain_block_17/",
    author: "u/AoiNakamoto",
    date: "2019-04-09",
    archive: {
      url: "https://web.archive.org/web/20230611080338/https://old.reddit.com/r/bitcoinpuzzles/comments/bbf7cl/expert_8_mbtc_quizchain_block_17/",
      date: "2023-06-11T08:03:38Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-10-bbij0e",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bbij0e/meidum_7_mbtc_quizchain_block_18/",
    author: "u/AoiNakamoto",
    date: "2019-04-10",
    archive: {
      url: "https://web.archive.org/web/20230611165401/https://old.reddit.com/r/bitcoinpuzzles/comments/bbij0e/meidum_7_mbtc_quizchain_block_18/",
      date: "2023-06-11T16:54:01Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-10-bbkh2q",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bbkh2q/exceedingly_easy_7_mbtc_quizchain_block_19/",
    author: "u/AoiNakamoto",
    date: "2019-04-10",
    archive: {
      url: "https://web.archive.org/web/20230611164727/https://old.reddit.com/r/bitcoinpuzzles/comments/bbkh2q/exceedingly_easy_7_mbtc_quizchain_block_19/",
      date: "2023-06-11T16:47:27Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-10-bbl653",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bbl653/medium_7_mbtc_quizchain_block_20/",
    author: "u/AoiNakamoto",
    date: "2019-04-10",
    archive: {
      url: "https://web.archive.org/web/20230611190051/https://old.reddit.com/r/bitcoinpuzzles/comments/bbl653/medium_7_mbtc_quizchain_block_20/",
      date: "2023-06-11T19:00:51Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-10-bbsqhh",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bbsqhh/hard_7_mbtc_quizchain_block_21/",
    author: "u/AoiNakamoto",
    date: "2019-04-10",
    archive: {
      url: "https://web.archive.org/web/20230611155211/https://old.reddit.com/r/bitcoinpuzzles/comments/bbsqhh/hard_7_mbtc_quizchain_block_21/",
      date: "2023-06-11T15:52:11Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-11-bbukyu",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bbukyu/easy_7_mbtc_quizchain_block_22/",
    author: "u/AoiNakamoto",
    date: "2019-04-11",
    archive: {
      url: "https://web.archive.org/web/20230611173058/https://old.reddit.com/r/bitcoinpuzzles/comments/bbukyu/easy_7_mbtc_quizchain_block_22/",
      date: "2023-06-11T17:30:58Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-11-bbv6er",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bbv6er/impossible_now_easy_later_7_mbtc_quizchain_block/",
    author: "u/AoiNakamoto",
    date: "2019-04-11",
    archive: {
      url: "https://web.archive.org/web/20230611172247/https://old.reddit.com/r/bitcoinpuzzles/comments/bbv6er/impossible_now_easy_later_7_mbtc_quizchain_block/",
      date: "2023-06-11T17:22:47Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-11-bbw9s3",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bbw9s3/easy_7_mbtc_quizchain_block_24/",
    author: "u/AoiNakamoto",
    date: "2019-04-11",
    archive: {
      url: "https://web.archive.org/web/20230611161057/https://old.reddit.com/r/bitcoinpuzzles/comments/bbw9s3/easy_7_mbtc_quizchain_block_24/",
      date: "2023-06-11T16:10:57Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-11-bbwl11",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bbwl11/easy_7_mbtc_quizchain_block_25/",
    author: "u/AoiNakamoto",
    date: "2019-04-11",
    archive: {
      url: "https://web.archive.org/web/20230610220730/https://old.reddit.com/r/bitcoinpuzzles/comments/bbwl11/easy_7_mbtc_quizchain_block_25/",
      date: "2023-06-10T22:07:30Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-11-bbwswp",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bbwswp/solved_before_posting_7_mbtc_quizchain_block_26/",
    author: "u/AoiNakamoto",
    date: "2019-04-11",
    archive: {
      url: "https://web.archive.org/web/20230611082916/https://old.reddit.com/r/bitcoinpuzzles/comments/bbwswp/solved_before_posting_7_mbtc_quizchain_block_26/",
      date: "2023-06-11T08:29:16Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-11-bbyxd4",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bbyxd4/medium_9_mbtc_quizchain_block_27/",
    author: "u/AoiNakamoto",
    date: "2019-04-11",
    archive: {
      url: "https://web.archive.org/web/20230611084219/https://old.reddit.com/r/bitcoinpuzzles/comments/bbyxd4/medium_9_mbtc_quizchain_block_27/",
      date: "2023-06-11T08:42:19Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-11-bc3l0m",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bc3l0m/hard_7mbtc_quizchain_block_28/",
    author: "u/AoiNakamoto",
    date: "2019-04-11",
    archive: {
      url: "https://web.archive.org/web/20230612111412/https://old.reddit.com/r/bitcoinpuzzles/comments/bc3l0m/hard_7mbtc_quizchain_block_28/",
      date: "2023-06-12T11:14:12Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-11-bc6rkn",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bc6rkn/easy_7_mbtc_quizchain_block_29/",
    author: "u/AoiNakamoto",
    date: "2019-04-11",
    archive: {
      url: "https://web.archive.org/web/20230611185506/https://old.reddit.com/r/bitcoinpuzzles/comments/bc6rkn/easy_7_mbtc_quizchain_block_29/",
      date: "2023-06-11T18:55:06Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-12-bcbxb2",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bcbxb2/hard_7_mbtc_quizchain_block_30/",
    author: "u/AoiNakamoto",
    date: "2019-04-12",
    archive: {
      url: "https://web.archive.org/web/20230611124159/https://old.reddit.com/r/bitcoinpuzzles/comments/bcbxb2/hard_7_mbtc_quizchain_block_30/",
      date: "2023-06-11T12:41:59Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-13-bckvv9",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bckvv9/easy_7_mbtc_quizchain_block_31/",
    author: "u/AoiNakamoto",
    date: "2019-04-13",
    archive: {
      url: "https://web.archive.org/web/20230611171015/https://old.reddit.com/r/bitcoinpuzzles/comments/bckvv9/easy_7_mbtc_quizchain_block_31/",
      date: "2023-06-11T17:10:15Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-13-bclsnu",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bclsnu/medium_7_mbtc_quizchain_block_32/",
    author: "u/AoiNakamoto",
    date: "2019-04-13",
    archive: {
      url: "https://web.archive.org/web/20230611082156/https://old.reddit.com/r/bitcoinpuzzles/comments/bclsnu/medium_7_mbtc_quizchain_block_32/",
      date: "2023-06-11T08:21:56Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-13-bcmgqi",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bcmgqi/medium_7_mbtc_quizchain_block_33/",
    author: "u/AoiNakamoto",
    date: "2019-04-13",
    archive: {
      url: "https://web.archive.org/web/20230611095851/https://old.reddit.com/r/bitcoinpuzzles/comments/bcmgqi/medium_7_mbtc_quizchain_block_33/",
      date: "2023-06-11T09:58:51Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-24-bgttca",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bgttca/repost_of_quizchain_block_34/",
    author: "u/AoiNakamoto",
    date: "2019-04-24",
    archive: {
      url: "https://web.archive.org/web/20230611091152/https://old.reddit.com/r/bitcoinpuzzles/comments/bgttca/repost_of_quizchain_block_34/",
      date: "2023-06-11T09:11:52Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-13-bcouou",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bcouou/easy_7_mbtc_quizchain_block_35/",
    author: "u/AoiNakamoto",
    date: "2019-04-13",
    archive: {
      url: "https://web.archive.org/web/20230611075121/https://old.reddit.com/r/bitcoinpuzzles/comments/bcouou/easy_7_mbtc_quizchain_block_35/",
      date: "2023-06-11T07:51:21Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-14-bcx8ju",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bcx8ju/easy_7_mbtc_quizchain_block_36/",
    author: "u/AoiNakamoto",
    date: "2019-04-14",
    archive: {
      url: "https://web.archive.org/web/20230611170029/https://old.reddit.com/r/bitcoinpuzzles/comments/bcx8ju/easy_7_mbtc_quizchain_block_36/",
      date: "2023-06-11T17:00:29Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-14-bcykn2",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bcykn2/easy_7_mbtc_quizchain_block_37/",
    author: "u/AoiNakamoto",
    date: "2019-04-14",
    archive: {
      url: "https://web.archive.org/web/20230611103607/https://old.reddit.com/r/bitcoinpuzzles/comments/bcykn2/easy_7_mbtc_quizchain_block_37/",
      date: "2023-06-11T10:36:07Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-14-bd0hhv",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bd0hhv/easy_7_mbtc_quizchain_block_38/",
    author: "u/AoiNakamoto",
    date: "2019-04-14",
    archive: {
      url: "https://web.archive.org/web/20230611111753/https://old.reddit.com/r/bitcoinpuzzles/comments/bd0hhv/easy_7_mbtc_quizchain_block_38/",
      date: "2023-06-11T11:17:53Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-14-bd2p5c",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bd2p5c/7_mbtc_quizchain_block_39/",
    author: "u/AoiNakamoto",
    date: "2019-04-14",
    archive: {
      url: "https://web.archive.org/web/20230611092038/https://old.reddit.com/r/bitcoinpuzzles/comments/bd2p5c/7_mbtc_quizchain_block_39/",
      date: "2023-06-11T09:20:38Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-14-bd2ug5",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bd2ug5/7_mbtc_quizchain_block_40/",
    author: "u/AoiNakamoto",
    date: "2019-04-14",
    archive: {
      url: "https://web.archive.org/web/20230611163539/https://old.reddit.com/r/bitcoinpuzzles/comments/bd2ug5/7_mbtc_quizchain_block_40/",
      date: "2023-06-11T16:35:39Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-14-bd31hw",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bd31hw/7_mbtc_quizchain_block_41/",
    author: "u/AoiNakamoto",
    date: "2019-04-14",
    archive: {
      url: "https://web.archive.org/web/20230612123208/https://old.reddit.com/r/bitcoinpuzzles/comments/bd31hw/7_mbtc_quizchain_block_41/",
      date: "2023-06-12T12:32:08Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-15-bddbd5",
    url: "https://www.reddit.com/r/u_AoiNakamoto/comments/bddbd5/7_mbtc_quizchain_block_42/",
    author: "u/AoiNakamoto",
    date: "2019-04-15",
  },
  {
    file: "quizchain/aoinakamoto-2019-04-15-bddijl",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bddijl/7_mbtc_quizchain_block_43/",
    author: "u/AoiNakamoto",
    date: "2019-04-15",
    archive: {
      url: "https://web.archive.org/web/20230611154826/https://old.reddit.com/r/bitcoinpuzzles/comments/bddijl/7_mbtc_quizchain_block_43/",
      date: "2023-06-11T15:48:26Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-15-bddkxb",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bddkxb/7_mbtc_quizchain_block_44/",
    author: "u/AoiNakamoto",
    date: "2019-04-15",
    archive: {
      url: "https://web.archive.org/web/20230611125222/https://old.reddit.com/r/bitcoinpuzzles/comments/bddkxb/7_mbtc_quizchain_block_44/",
      date: "2023-06-11T12:52:22Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-16-bdrcj7",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bdrcj7/7_mbtc_7_mbtc_11_mbtc_quizchain_blocks_45_to_47/",
    author: "u/AoiNakamoto",
    date: "2019-04-16",
    archive: {
      url: "https://web.archive.org/web/20230611183838/https://old.reddit.com/r/bitcoinpuzzles/comments/bdrcj7/7_mbtc_7_mbtc_11_mbtc_quizchain_blocks_45_to_47/",
      date: "2023-06-11T18:38:38Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-18-bel75n",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bel75n/7_mbtc_7_mbtc_7_mbtc_quizchain_blocks_48_to_50/",
    author: "u/AoiNakamoto",
    date: "2019-04-18",
    archive: {
      url: "https://web.archive.org/web/20230611180656/https://old.reddit.com/r/bitcoinpuzzles/comments/bel75n/7_mbtc_7_mbtc_7_mbtc_quizchain_blocks_48_to_50/",
      date: "2023-06-11T18:06:56Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-19-bexc8c",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bexc8c/7_mbtc_quizchain_block_51/",
    author: "u/AoiNakamoto",
    date: "2019-04-19",
    archive: {
      url: "https://web.archive.org/web/20230611164614/https://old.reddit.com/r/bitcoinpuzzles/comments/bexc8c/7_mbtc_quizchain_block_51/",
      date: "2023-06-11T16:46:14Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-19-bexpni",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bexpni/7_mbtc_quizchain_block_52/",
    author: "u/AoiNakamoto",
    date: "2019-04-19",
    archive: {
      url: "https://web.archive.org/web/20230611101838/https://old.reddit.com/r/bitcoinpuzzles/comments/bexpni/7_mbtc_quizchain_block_52/",
      date: "2023-06-11T10:18:38Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-20-bf6fya",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bf6fya/7_mbtc_quizchain_block_53/",
    author: "u/AoiNakamoto",
    date: "2019-04-20",
    archive: {
      url: "https://web.archive.org/web/20230610215605/https://old.reddit.com/r/bitcoinpuzzles/comments/bf6fya/7_mbtc_quizchain_block_53/",
      date: "2023-06-10T21:56:05Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-20-bfckvs",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bfckvs/7_mbtc_quizchain_block_54_1_of_3/",
    author: "u/AoiNakamoto",
    date: "2019-04-20",
    archive: {
      url: "https://web.archive.org/web/20230611192202/https://old.reddit.com/r/bitcoinpuzzles/comments/bfckvs/7_mbtc_quizchain_block_54_1_of_3/",
      date: "2023-06-11T19:22:02Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-20-bfinky",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bfinky/7_mbtc_quizchain_block_55_2_of_3/",
    author: "u/AoiNakamoto",
    date: "2019-04-20",
    archive: {
      url: "https://web.archive.org/web/20230616161036/https://old.reddit.com/r/bitcoinpuzzles/comments/bfinky/7_mbtc_quizchain_block_55_2_of_3/",
      date: "2023-06-16T16:10:36Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-21-bfiy4t",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bfiy4t/7_mbtc_quizchain_block_56_3_of_3/",
    author: "u/AoiNakamoto",
    date: "2019-04-21",
    archive: {
      url: "https://web.archive.org/web/20230611100725/https://old.reddit.com/r/bitcoinpuzzles/comments/bfiy4t/7_mbtc_quizchain_block_56_3_of_3/",
      date: "2023-06-11T10:07:25Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-21-bfkdut",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bfkdut/extremely_hard_7mbtc_quizchain_block_57/",
    author: "u/AoiNakamoto",
    date: "2019-04-21",
    archive: {
      url: "https://web.archive.org/web/20230611103540/https://old.reddit.com/r/bitcoinpuzzles/comments/bfkdut/extremely_hard_7mbtc_quizchain_block_57/",
      date: "2023-06-11T10:35:40Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-22-bfz0oy",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bfz0oy/7_mbtc_quizchain_block_58/",
    author: "u/AoiNakamoto",
    date: "2019-04-22",
    archive: {
      url: "https://web.archive.org/web/20230611164054/https://old.reddit.com/r/bitcoinpuzzles/comments/bfz0oy/7_mbtc_quizchain_block_58/",
      date: "2023-06-11T16:40:54Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-22-bg96js",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bg96js/7_mbtc_quizchain_block_59/",
    author: "u/AoiNakamoto",
    date: "2019-04-22",
    archive: {
      url: "https://web.archive.org/web/20230619131554/https://old.reddit.com/r/bitcoinpuzzles/comments/bg96js/7_mbtc_quizchain_block_59/",
      date: "2023-06-19T13:15:54Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-23-bgboz8",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bgboz8/7_mbtc_blockchain_block_60/",
    author: "u/AoiNakamoto",
    date: "2019-04-23",
    archive: {
      url: "https://web.archive.org/web/20230611164836/https://old.reddit.com/r/bitcoinpuzzles/comments/bgboz8/7_mbtc_blockchain_block_60/",
      date: "2023-06-11T16:48:36Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-23-bgg9mx",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bgg9mx/7_mbtc_quizchain_block_61/",
    author: "u/AoiNakamoto",
    date: "2019-04-23",
    archive: {
      url: "https://web.archive.org/web/20230611091619/https://old.reddit.com/r/bitcoinpuzzles/comments/bgg9mx/7_mbtc_quizchain_block_61/",
      date: "2023-06-11T09:16:19Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-24-bgo23n",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bgo23n/7_mbtc_quizchain_block_62/",
    author: "u/AoiNakamoto",
    date: "2019-04-24",
    archive: {
      url: "https://web.archive.org/web/20230611071943/https://old.reddit.com/r/bitcoinpuzzles/comments/bgo23n/7_mbtc_quizchain_block_62/",
      date: "2023-06-11T07:19:43Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-24-bgqkw5",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bgqkw5/7_mbtc_quizchain_block_63/",
    author: "u/AoiNakamoto",
    date: "2019-04-24",
    archive: {
      url: "https://web.archive.org/web/20230611124903/https://old.reddit.com/r/bitcoinpuzzles/comments/bgqkw5/7_mbtc_quizchain_block_63/",
      date: "2023-06-11T12:49:03Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-25-bh52id",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bh52id/7_mbtc_quizchain_block_64/",
    author: "u/AoiNakamoto",
    date: "2019-04-25",
    archive: {
      url: "https://web.archive.org/web/20230612123614/https://old.reddit.com/r/bitcoinpuzzles/comments/bh52id/7_mbtc_quizchain_block_64/",
      date: "2023-06-12T12:36:14Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-26-bhloyj",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bhloyj/1_of_3_7_mbtc_quizchain_block_65/",
    author: "u/AoiNakamoto",
    date: "2019-04-26",
    archive: {
      url: "https://web.archive.org/web/20230611174311/https://old.reddit.com/r/bitcoinpuzzles/comments/bhloyj/1_of_3_7_mbtc_quizchain_block_65/",
      date: "2023-06-11T17:43:11Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-26-bhlpm2",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bhlpm2/2_of_3_7_mbtc_quizchain_block_66/",
    author: "u/AoiNakamoto",
    date: "2019-04-26",
    archive: {
      url: "https://web.archive.org/web/20230611073821/https://old.reddit.com/r/bitcoinpuzzles/comments/bhlpm2/2_of_3_7_mbtc_quizchain_block_66/",
      date: "2023-06-11T07:38:21Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-26-bhlq2i",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bhlq2i/3_of_3_67_mbtc_quizchain_block_67/",
    author: "u/AoiNakamoto",
    date: "2019-04-26",
    archive: {
      url: "https://web.archive.org/web/20230610214007/https://old.reddit.com/r/bitcoinpuzzles/comments/bhlq2i/3_of_3_67_mbtc_quizchain_block_67/",
      date: "2023-06-10T21:40:07Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-27-bi593l",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bi593l/7_mbtc_quizchain_block_68/",
    author: "u/AoiNakamoto",
    date: "2019-04-27",
    archive: {
      url: "https://web.archive.org/web/20230611154423/https://old.reddit.com/r/bitcoinpuzzles/comments/bi593l/7_mbtc_quizchain_block_68/",
      date: "2023-06-11T15:44:23Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-28-bi6n0l",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bi6n0l/7_mbtc_quizchain_block_69/",
    author: "u/AoiNakamoto",
    date: "2019-04-28",
    archive: {
      url: "https://web.archive.org/web/20230611183259/https://old.reddit.com/r/bitcoinpuzzles/comments/bi6n0l/7_mbtc_quizchain_block_69/",
      date: "2023-06-11T18:32:59Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-29-bilvsq",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bilvsq/7_mbtc_quizchain_block_70/",
    author: "u/AoiNakamoto",
    date: "2019-04-29",
    archive: {
      url: "https://web.archive.org/web/20230611081503/https://old.reddit.com/r/bitcoinpuzzles/comments/bilvsq/7_mbtc_quizchain_block_70/",
      date: "2023-06-11T08:15:03Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-30-biww11",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/biww11/8mbtc_quizchain_block_71/",
    author: "u/AoiNakamoto",
    date: "2019-04-30",
    archive: {
      url: "https://web.archive.org/web/20230611104725/https://old.reddit.com/r/bitcoinpuzzles/comments/biww11/8mbtc_quizchain_block_71/",
      date: "2023-06-11T10:47:25Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-04-30-bj25fm",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bj25fm/9_mbtc_quizchain_block_72/",
    author: "u/AoiNakamoto",
    date: "2019-04-30",
    archive: {
      url: "https://web.archive.org/web/20230611091415/https://old.reddit.com/r/bitcoinpuzzles/comments/bj25fm/9_mbtc_quizchain_block_72/",
      date: "2023-06-11T09:14:15Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-05-01-bjezpd",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bjezpd/10_mbtc_quizchain_block_73/",
    author: "u/AoiNakamoto",
    date: "2019-05-01",
    archive: {
      url: "https://web.archive.org/web/20230611113806/https://old.reddit.com/r/bitcoinpuzzles/comments/bjezpd/10_mbtc_quizchain_block_73/",
      date: "2023-06-11T11:38:06Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-05-01-bjnzi8",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bjnzi8/11_mbtc_quizchain_block_74/",
    author: "u/AoiNakamoto",
    date: "2019-05-01",
    archive: {
      url: "https://web.archive.org/web/20230611174331/https://old.reddit.com/r/bitcoinpuzzles/comments/bjnzi8/11_mbtc_quizchain_block_74/",
      date: "2023-06-11T17:43:31Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-05-03-bk2207",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bk2207/12_mbtc_quizchain_block_75/",
    author: "u/AoiNakamoto",
    date: "2019-05-03",
    archive: {
      url: "https://web.archive.org/web/20230610232913/https://old.reddit.com/r/bitcoinpuzzles/comments/bk2207/12_mbtc_quizchain_block_75/",
      date: "2023-06-10T23:29:13Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-05-03-bk27y7",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bk27y7/76_mbtc_quizchain_block_76/",
    author: "u/AoiNakamoto",
    date: "2019-05-03",
    archive: {
      url: "https://web.archive.org/web/20230611173532/https://old.reddit.com/r/bitcoinpuzzles/comments/bk27y7/76_mbtc_quizchain_block_76/",
      date: "2023-06-11T17:35:32Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain/aoinakamoto-2019-05-03-bkeggn",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bkeggn/77_mbtc_quizchain_block_77/",
    author: "u/AoiNakamoto",
    date: "2019-05-03",
    archive: {
      url: "https://web.archive.org/web/20230611172623/https://old.reddit.com/r/bitcoinpuzzles/comments/bkeggn/77_mbtc_quizchain_block_77/",
      date: "2023-06-11T17:26:23Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain2/aoinakamoto-2019-05-11-bn5ucg",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bn5ucg/77_mbtc_quizchain2_block_1/",
    author: "u/AoiNakamoto",
    date: "2019-05-11",
    archive: {
      url: "https://web.archive.org/web/20230611191855/https://old.reddit.com/r/bitcoinpuzzles/comments/bn5ucg/77_mbtc_quizchain2_block_1/",
      date: "2023-06-11T19:18:55Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain2/aoinakamoto-2019-05-12-bnj24w",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bnj24w/77_mbtc_quizchain2_block_2/",
    author: "u/AoiNakamoto",
    date: "2019-05-12",
    archive: {
      url: "https://web.archive.org/web/20230614212241/https://old.reddit.com/r/bitcoinpuzzles/comments/bnj24w/77_mbtc_quizchain2_block_2/",
      date: "2023-06-14T21:22:41Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain2/aoinakamoto-2019-05-12-bnj8ew",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bnj8ew/7_mbtc_quizchain2_block_3/",
    author: "u/AoiNakamoto",
    date: "2019-05-12",
    archive: {
      url: "https://web.archive.org/web/20230611192249/https://old.reddit.com/r/bitcoinpuzzles/comments/bnj8ew/7_mbtc_quizchain2_block_3/",
      date: "2023-06-11T19:22:49Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain2/aoinakamoto-2019-05-13-bo356q",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bo356q/7_mbtc_quizchain2_block_4/",
    author: "u/AoiNakamoto",
    date: "2019-05-13",
    archive: {
      url: "https://web.archive.org/web/20230612110845/https://old.reddit.com/r/bitcoinpuzzles/comments/bo356q/7_mbtc_quizchain2_block_4/",
      date: "2023-06-12T11:08:45Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain2/aoinakamoto-2019-05-14-boil0p",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/boil0p/7_mbtc_quizchain2_block_5/",
    author: "u/AoiNakamoto",
    date: "2019-05-14",
    archive: {
      url: "https://web.archive.org/web/20230611190824/https://old.reddit.com/r/bitcoinpuzzles/comments/boil0p/7_mbtc_quizchain2_block_5/",
      date: "2023-06-11T19:08:24Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain2/aoinakamoto-2019-05-15-boviny",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/boviny/7_mbtc_quizchain2_block_6/",
    author: "u/AoiNakamoto",
    date: "2019-05-15",
    archive: {
      url: "https://web.archive.org/web/20230611231414/https://old.reddit.com/r/bitcoinpuzzles/comments/boviny/7_mbtc_quizchain2_block_6/",
      date: "2023-06-11T23:14:14Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain2/aoinakamoto-2019-05-16-bp8jlh",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bp8jlh/77_mbtc_quizchain2_block_7/",
    author: "u/AoiNakamoto",
    date: "2019-05-16",
    archive: {
      url: "https://web.archive.org/web/20230611194611/https://old.reddit.com/r/bitcoinpuzzles/comments/bp8jlh/77_mbtc_quizchain2_block_7/",
      date: "2023-06-11T19:46:11Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain2/aoinakamoto-2019-05-16-bpjipk",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bpjipk/7_mbtc_quizchain2_block_8/",
    author: "u/AoiNakamoto",
    date: "2019-05-16",
    archive: {
      url: "https://web.archive.org/web/20230611211021/https://old.reddit.com/r/bitcoinpuzzles/comments/bpjipk/7_mbtc_quizchain2_block_8/",
      date: "2023-06-11T21:10:21Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain2/aoinakamoto-2019-05-18-bq3ptu",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bq3ptu/14_mbtc_quizchain2_block_9/",
    author: "u/AoiNakamoto",
    date: "2019-05-18",
    archive: {
      url: "https://web.archive.org/web/20230611215947/https://old.reddit.com/r/bitcoinpuzzles/comments/bq3ptu/14_mbtc_quizchain2_block_9/",
      date: "2023-06-11T21:59:47Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain2/aoinakamoto-2019-05-19-bqerv5",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bqerv5/7_mbtc_quizchain2_block_10/",
    author: "u/AoiNakamoto",
    date: "2019-05-19",
    archive: {
      url: "https://web.archive.org/web/20230611215917/https://old.reddit.com/r/bitcoinpuzzles/comments/bqerv5/7_mbtc_quizchain2_block_10/",
      date: "2023-06-11T21:59:17Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain2/aoinakamoto-2019-05-20-bqqiot",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bqqiot/7_mbtc_quizchain2_block_11/",
    author: "u/AoiNakamoto",
    date: "2019-05-20",
    archive: {
      url: "https://web.archive.org/web/20230611193159/https://old.reddit.com/r/bitcoinpuzzles/comments/bqqiot/7_mbtc_quizchain2_block_11/",
      date: "2023-06-11T19:31:59Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain2/aoinakamoto-2019-05-20-br2rys",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/br2rys/7_mbtc_quizchain2_block_12/",
    author: "u/AoiNakamoto",
    date: "2019-05-20",
    archive: {
      url: "https://web.archive.org/web/20230611175459/https://old.reddit.com/r/bitcoinpuzzles/comments/br2rys/7_mbtc_quizchain2_block_12/",
      date: "2023-06-11T17:54:59Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain2/aoinakamoto-2019-05-22-brogvu",
    url: "https://www.reddit.com/r/Grycoin/comments/brogvu/7_mbtc_quizchain2_block_13/",
    author: "u/AoiNakamoto",
    date: "2019-05-22",
  },
  {
    file: "quizchain2/aoinakamoto-2019-05-23-bs06rg",
    url: "https://www.reddit.com/r/Grycoin/comments/bs06rg/77_mbtc_quizchain2_block_14/",
    author: "u/AoiNakamoto",
    date: "2019-05-23",
  },
  {
    file: "quizchain2/aoinakamoto-2019-05-24-bscc8b",
    url: "https://www.reddit.com/r/Grycoin/comments/bscc8b/7_mbtc_quizchain2_block_15/",
    author: "u/AoiNakamoto",
    date: "2019-05-24",
  },
  {
    file: "quizchain2/aoinakamoto-2019-05-24-bsccmw",
    url: "https://www.reddit.com/r/Grycoin/comments/bsccmw/7_mbtc_quizchain_2_block_16/",
    author: "u/AoiNakamoto",
    date: "2019-05-24",
  },
  {
    file: "quizchain2/aoinakamoto-2019-05-24-bsnke3",
    url: "https://www.reddit.com/r/Grycoin/comments/bsnke3/7_mbtc_quizchain2_block_17/",
    author: "u/AoiNakamoto",
    date: "2019-05-24",
  },
  {
    file: "quizchain2/aoinakamoto-2019-05-26-bt7mfm",
    url: "https://www.reddit.com/r/Grycoin/comments/bt7mfm/7_mbtc_quizchain2_block_18/",
    author: "u/AoiNakamoto",
    date: "2019-05-26",
  },
  {
    file: "quizchain2/aoinakamoto-2019-05-27-btjb8j",
    url: "https://www.reddit.com/r/Grycoin/comments/btjb8j/7_mbtc_quizchain2_block_19/",
    author: "u/AoiNakamoto",
    date: "2019-05-27",
  },
  {
    file: "quizchain2/aoinakamoto-2019-05-28-btveri",
    url: "https://www.reddit.com/r/Grycoin/comments/btveri/7_mbtc_quizchain2_block_20/",
    author: "u/AoiNakamoto",
    date: "2019-05-28",
  },
  {
    file: "quizchain2/aoinakamoto-2019-05-28-bu6umc",
    url: "https://www.reddit.com/r/Grycoin/comments/bu6umc/7_mbtc_quizchain2_block_21/",
    author: "u/AoiNakamoto",
    date: "2019-05-28",
  },
  {
    file: "quizchain2/aoinakamoto-2019-05-30-busqnm",
    url: "https://www.reddit.com/r/Grycoin/comments/busqnm/prize_claimed_before_posting_quizchain2_block_22/",
    author: "u/AoiNakamoto",
    date: "2019-05-30",
    archive: {
      url: "https://web.archive.org/web/20200731175657/https://www.reddit.com/r/Grycoin/comments/busqnm/prize_claimed_before_posting_quizchain2_block_22/eph2ffl/",
      date: "2020-07-31T17:56:57Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain2/aoinakamoto-2019-05-30-bustcu",
    url: "https://www.reddit.com/r/Grycoin/comments/bustcu/7_mbtc_quizchain2_block_23/",
    author: "u/AoiNakamoto",
    date: "2019-05-30",
  },
  {
    file: "quizchain2/aoinakamoto-2019-05-31-bv4rd2",
    url: "https://www.reddit.com/r/Grycoin/comments/bv4rd2/7_mbtc_quizchain2_block_24/",
    author: "u/AoiNakamoto",
    date: "2019-05-31",
  },
  {
    file: "quizchain2/aoinakamoto-2019-06-01-bvgsn7",
    url: "https://www.reddit.com/r/Grycoin/comments/bvgsn7/7_mbtc_quizchain2_block_25/",
    author: "u/AoiNakamoto",
    date: "2019-06-01",
  },
  {
    file: "quizchain2/aoinakamoto-2019-06-01-bvqrlr",
    url: "https://www.reddit.com/r/Grycoin/comments/bvqrlr/7_mbtc_quizchain2_block_26/",
    author: "u/AoiNakamoto",
    date: "2019-06-01",
  },
  {
    file: "quizchain2/aoinakamoto-2019-06-03-bwaepa",
    url: "https://www.reddit.com/r/Grycoin/comments/bwaepa/9_mbtc_quizchain2_block_27/",
    author: "u/AoiNakamoto",
    date: "2019-06-03",
  },
  {
    file: "quizchain2/aoinakamoto-2019-06-04-bwm5hb",
    url: "https://www.reddit.com/r/Grycoin/comments/bwm5hb/7_mbtc_quizchain2_block_28/",
    author: "u/AoiNakamoto",
    date: "2019-06-04",
  },
  {
    file: "quizchain2/aoinakamoto-2019-06-05-bwya8s",
    url: "https://www.reddit.com/r/Grycoin/comments/bwya8s/7_mbtc_quizchain2_block_29/",
    author: "u/AoiNakamoto",
    date: "2019-06-05",
  },
  {
    file: "quizchain2/aoinakamoto-2019-06-05-bx97d0",
    url: "https://www.reddit.com/r/Grycoin/comments/bx97d0/7_mbtc_quizchain2_block_30/",
    author: "u/AoiNakamoto",
    date: "2019-06-05",
  },
  {
    file: "quizchain2/aoinakamoto-2019-06-07-bxuciq",
    url: "https://www.reddit.com/r/Grycoin/comments/bxuciq/7_mbtc_quizchain2_block_31/",
    author: "u/AoiNakamoto",
    date: "2019-06-07",
  },
  {
    file: "quizchain2/aoinakamoto-2019-06-08-by5p2x",
    url: "https://www.reddit.com/r/Grycoin/comments/by5p2x/7_mbtc_quizchain2_block_32/",
    author: "u/AoiNakamoto",
    date: "2019-06-08",
  },
  {
    file: "quizchain2/aoinakamoto-2019-06-09-bygeur",
    url: "https://www.reddit.com/r/Grycoin/comments/bygeur/7_mbtc_quizchain2_block_33/",
    author: "u/AoiNakamoto",
    date: "2019-06-09",
    archive: {
      url: "https://web.archive.org/web/20200728191135/https://www.reddit.com/r/Grycoin/comments/bygeur/7_mbtc_quizchain2_block_33/eqqstj0/",
      date: "2020-07-28T19:11:35Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain2/aoinakamoto-2019-06-09-byqc7s",
    url: "https://www.reddit.com/r/Grycoin/comments/byqc7s/7_mbtc_quizchain2_block_34/",
    author: "u/AoiNakamoto",
    date: "2019-06-09",
  },
  {
    file: "quizchain2/aoinakamoto-2019-06-11-bzc5ed",
    url: "https://www.reddit.com/r/Grycoin/comments/bzc5ed/7_mbtc_quizchain2_block_35/",
    author: "u/AoiNakamoto",
    date: "2019-06-11",
  },
  {
    file: "quizchain2/aoinakamoto-2019-06-12-bzodlf",
    url: "https://www.reddit.com/r/Grycoin/comments/bzodlf/7_mbtc_quizchain2_block_36/",
    author: "u/AoiNakamoto",
    date: "2019-06-12",
  },
  {
    file: "quizchain2/aoinakamoto-2019-06-13-c012gd",
    url: "https://www.reddit.com/r/Grycoin/comments/c012gd/10_mbtc_quizchain2_block_37/",
    author: "u/AoiNakamoto",
    date: "2019-06-13",
  },
  {
    file: "quizchain2/aoinakamoto-2019-06-13-c0cq0b",
    url: "https://www.reddit.com/r/Grycoin/comments/c0cq0b/7_mbtc_quizchain2_block_38/",
    author: "u/AoiNakamoto",
    date: "2019-06-13",
  },
  {
    file: "quizchain2/aoinakamoto-2019-06-15-c0x0r5",
    url: "https://www.reddit.com/r/Grycoin/comments/c0x0r5/7_mbtc_quizchain2_block_39/",
    author: "u/AoiNakamoto",
    date: "2019-06-15",
  },
  {
    file: "quizchain2/aoinakamoto-2019-06-16-c19m8f",
    url: "https://www.reddit.com/r/Grycoin/comments/c19m8f/7_mbtc_quizchain2_block_40/",
    author: "u/AoiNakamoto",
    date: "2019-06-16",
  },
  {
    file: "quizchain2/aoinakamoto-2019-06-17-c1kuxd",
    url: "https://www.reddit.com/r/Grycoin/comments/c1kuxd/7_mbtc_quizchain2_block_41/",
    author: "u/AoiNakamoto",
    date: "2019-06-17",
  },
  {
    file: "quizchain2/aoinakamoto-2019-06-18-c1xhjo",
    url: "https://www.reddit.com/r/Grycoin/comments/c1xhjo/7_mbtc_quizchain2_block_42/",
    author: "u/AoiNakamoto",
    date: "2019-06-18",
  },
  {
    file: "quizchain2/aoinakamoto-2019-06-18-c297as",
    url: "https://www.reddit.com/r/Grycoin/comments/c297as/7_mbtc_quizchain2_block_43/",
    author: "u/AoiNakamoto",
    date: "2019-06-18",
  },
  {
    file: "quizchain2/aoinakamoto-2019-06-20-c2volp",
    url: "https://www.reddit.com/r/Grycoin/comments/c2volp/7_mbtc_quizchain2_block_44/",
    author: "u/AoiNakamoto",
    date: "2019-06-20",
  },
  {
    file: "quizchain2/aoinakamoto-2019-06-21-c37u67",
    url: "https://www.reddit.com/r/Grycoin/comments/c37u67/7_mbtc_quizchain2_block_45/",
    author: "u/AoiNakamoto",
    date: "2019-06-21",
  },
  {
    file: "quizchain2/aoinakamoto-2019-06-22-c3kyoe",
    url: "https://www.reddit.com/r/Grycoin/comments/c3kyoe/7_mbtc_quizchain2_block_46/",
    author: "u/AoiNakamoto",
    date: "2019-06-22",
    archive: {
      url: "https://web.archive.org/web/20190622040741/https://www.reddit.com/r/Grycoin/comments/c3kyoe/7_mbtc_quizchain2_block_46/?utm_source=ifttt",
      date: "2019-06-22T04:07:41Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain2/aoinakamoto-2019-06-22-c3vye3",
    url: "https://www.reddit.com/r/Grycoin/comments/c3vye3/11_mbtc_quizchain2_block_47/",
    author: "u/AoiNakamoto",
    date: "2019-06-22",
  },
  {
    file: "quizchain2/aoinakamoto-2019-06-24-c4ndaa",
    url: "https://www.reddit.com/r/Grycoin/comments/c4ndaa/7_mbtc_quizchain2_block_48/",
    author: "u/AoiNakamoto",
    date: "2019-06-24",
  },
  {
    file: "quizchain2/aoinakamoto-2019-06-25-c54umz",
    url: "https://www.reddit.com/r/Grycoin/comments/c54umz/7_mbtc_quizchain2_block_49/",
    author: "u/AoiNakamoto",
    date: "2019-06-25",
  },
  {
    file: "quizchain2/aoinakamoto-2019-06-26-c5kst3",
    url: "https://www.reddit.com/r/Grycoin/comments/c5kst3/7_mbtc_quizchain_2_block_50/",
    author: "u/AoiNakamoto",
    date: "2019-06-26",
  },
  {
    file: "quizchain2/aoinakamoto-2019-06-26-c5xj38",
    url: "https://www.reddit.com/r/Grycoin/comments/c5xj38/7_mbtc_quizchain2_block_51/",
    author: "u/AoiNakamoto",
    date: "2019-06-26",
  },
  {
    file: "quizchain2/aoinakamoto-2019-06-28-c6jvz5",
    url: "https://www.reddit.com/r/Grycoin/comments/c6jvz5/7_mbtc_quizchain2_block_52/",
    author: "u/AoiNakamoto",
    date: "2019-06-28",
  },
  {
    file: "quizchain2/aoinakamoto-2019-06-29-c6w965",
    url: "https://www.reddit.com/r/Grycoin/comments/c6w965/7_mbtc_quizchain2_block_53/",
    author: "u/AoiNakamoto",
    date: "2019-06-29",
  },
  {
    file: "quizchain2/aoinakamoto-2019-06-30-c78se0",
    url: "https://www.reddit.com/r/Grycoin/comments/c78se0/7_mbtc_quizchain2_block_54/",
    author: "u/AoiNakamoto",
    date: "2019-06-30",
  },
  {
    file: "quizchain2/aoinakamoto-2019-06-30-c7kv4m",
    url: "https://www.reddit.com/r/Grycoin/comments/c7kv4m/77_mbtc_quizchain2_block_55/",
    author: "u/AoiNakamoto",
    date: "2019-06-30",
  },
  {
    file: "quizchain2/aoinakamoto-2019-07-02-c88x4w",
    url: "https://www.reddit.com/r/Grycoin/comments/c88x4w/7_mbtc_quizchain2_block_56/",
    author: "u/AoiNakamoto",
    date: "2019-07-02",
  },
  {
    file: "quizchain2/aoinakamoto-2019-07-03-c8lcsr",
    url: "https://www.reddit.com/r/Grycoin/comments/c8lcsr/77_mbtc_quizchain2_block_57/",
    author: "u/AoiNakamoto",
    date: "2019-07-03",
  },
  {
    file: "quizchain2/aoinakamoto-2019-07-04-c8xwgt",
    url: "https://www.reddit.com/r/Grycoin/comments/c8xwgt/7_mbtc_quizchain2_block_58/",
    author: "u/AoiNakamoto",
    date: "2019-07-04",
  },
  {
    file: "quizchain2/aoinakamoto-2019-07-04-c98uls",
    url: "https://www.reddit.com/r/Grycoin/comments/c98uls/7_mbtc_quizchain2_block_59/",
    author: "u/AoiNakamoto",
    date: "2019-07-04",
  },
  {
    file: "quizchain2/aoinakamoto-2019-07-06-c9tbo0",
    url: "https://www.reddit.com/r/Grycoin/comments/c9tbo0/7_mbtc_quizchain2_block_60/",
    author: "u/AoiNakamoto",
    date: "2019-07-06",
  },
  {
    file: "quizchain2/aoinakamoto-2019-07-07-ca58xg",
    url: "https://www.reddit.com/r/Grycoin/comments/ca58xg/77_mbtc_quizchain2_block_61/",
    author: "u/AoiNakamoto",
    date: "2019-07-07",
  },
  {
    file: "quizchain2/aoinakamoto-2019-07-08-cag7u1",
    url: "https://www.reddit.com/r/Grycoin/comments/cag7u1/7_mbtc_quizchain2_block_62/",
    author: "u/AoiNakamoto",
    date: "2019-07-08",
  },
  {
    file: "quizchain2/aoinakamoto-2019-07-08-casci2",
    url: "https://www.reddit.com/r/Grycoin/comments/casci2/7_mbtc_quizchain2_block_63/",
    author: "u/AoiNakamoto",
    date: "2019-07-08",
  },
  {
    file: "quizchain2/aoinakamoto-2019-07-10-cbgf21",
    url: "https://www.reddit.com/r/Grycoin/comments/cbgf21/7_mbtc_quizchain2_block_64/",
    author: "u/AoiNakamoto",
    date: "2019-07-10",
  },
  {
    file: "quizchain2/aoinakamoto-2019-07-11-cbt0ej",
    url: "https://www.reddit.com/r/Grycoin/comments/cbt0ej/7_mbtc_quizchain2_block_65/",
    author: "u/AoiNakamoto",
    date: "2019-07-11",
  },
  {
    file: "quizchain2/aoinakamoto-2019-07-12-cc5uka",
    url: "https://www.reddit.com/r/Grycoin/comments/cc5uka/7_mbtc_quizchain2_block_66/",
    author: "u/AoiNakamoto",
    date: "2019-07-12",
  },
  {
    file: "quizchain2/aoinakamoto-2019-07-12-cchy6l",
    url: "https://www.reddit.com/r/Grycoin/comments/cchy6l/77_mbtc_quizchain2_block_67/",
    author: "u/AoiNakamoto",
    date: "2019-07-12",
  },
  {
    file: "quizchain2/aoinakamoto-2019-07-14-cd2qqx",
    url: "https://www.reddit.com/r/Grycoin/comments/cd2qqx/7_mbtc_quizchain2_block_68/",
    author: "u/AoiNakamoto",
    date: "2019-07-14",
  },
  {
    file: "quizchain2/aoinakamoto-2019-07-15-cdentq",
    url: "https://www.reddit.com/r/Grycoin/comments/cdentq/7_mbtc_quizchain2_block_69/",
    author: "u/AoiNakamoto",
    date: "2019-07-15",
  },
  {
    file: "quizchain2/aoinakamoto-2019-07-16-cds16v",
    url: "https://www.reddit.com/r/Grycoin/comments/cds16v/7_mbtc_quizchain2_block_70/",
    author: "u/AoiNakamoto",
    date: "2019-07-16",
  },
  {
    file: "quizchain2/aoinakamoto-2019-07-16-ce4ixs",
    url: "https://www.reddit.com/r/Grycoin/comments/ce4ixs/8_mbtc_quizchain2_block_71/",
    author: "u/AoiNakamoto",
    date: "2019-07-16",
  },
  {
    file: "quizchain2/aoinakamoto-2019-07-18-ces4vi",
    url: "https://www.reddit.com/r/Grycoin/comments/ces4vi/9_mbtc_quizchain2_block_72/",
    author: "u/AoiNakamoto",
    date: "2019-07-18",
  },
  {
    file: "quizchain2/aoinakamoto-2019-07-19-cf4rnd",
    url: "https://www.reddit.com/r/Grycoin/comments/cf4rnd/10_mbtc_quizchain2_block_73/",
    author: "u/AoiNakamoto",
    date: "2019-07-19",
  },
  {
    file: "quizchain2/aoinakamoto-2019-07-20-cfhi1e",
    url: "https://www.reddit.com/r/Grycoin/comments/cfhi1e/11_mbtc_quizchain2_block_74/",
    author: "u/AoiNakamoto",
    date: "2019-07-20",
    archive: {
      url: "https://web.archive.org/web/20200730020644/https://www.reddit.com/r/Grycoin/comments/cfhi1e/11_mbtc_quizchain2_block_74/eu9zuim/",
      date: "2020-07-30T02:06:44Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain2/aoinakamoto-2019-07-20-cfs3ld",
    url: "https://www.reddit.com/r/Grycoin/comments/cfs3ld/12_mbtc_quizchain2_block_75/",
    author: "u/AoiNakamoto",
    date: "2019-07-20",
  },
  {
    file: "quizchain2/aoinakamoto-2019-07-22-cgcv9i",
    url: "https://www.reddit.com/r/Grycoin/comments/cgcv9i/77_mbtc_quizchain2_block_76/",
    author: "u/AoiNakamoto",
    date: "2019-07-22",
  },
  {
    file: "quizchain2/aoinakamoto-2019-07-07-ca6jxv",
    url: "https://www.reddit.com/r/Grycoin/comments/ca6jxv/77_mbtc_quizchain2_block_77_stage_one/",
    author: "u/AoiNakamoto",
    date: "2019-07-07",
    archive: {
      url: "https://web.archive.org/web/20200728154404/https://www.reddit.com/r/Grycoin/comments/ca6jxv/77_mbtc_quizchain2_block_77_stage_one/eu2tpxo/",
      date: "2020-07-28T15:44:04Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain2/stakeados-2026-08-18",
    url: "https://github.com/floflo777/open-crypto-puzzles/issues/1",
    author: "stakeados",
    date: "2026-08-18",
    archive: {
      url: "https://web.archive.org/web/20260922133556/https://github.com/floflo777/open-crypto-puzzles/issues/1",
      date: "2026-09-22T13:35:56Z",
      content: "confirmed",
    },
  },
  {
    file: "quizchain2/eyaler-2026-10-31",
    url: "https://github.com/floflo777/open-crypto-puzzles/pull/49#issuecomment-6542211466",
    author: "eyaler",
    date: "2026-10-31",
  },
  {
    file: "smith-lyle-moore/btcxanter-2026-10-06",
    url: "https://github.com/floflo777/open-crypto-puzzles/issues/41#issuecomment-6333713021",
    author: "BTCxanter",
    date: "2026-10-06",
    archive: {
      url: "https://web.archive.org/web/20261027131059/https://github.com/floflo777/open-crypto-puzzles/issues/41",
      date: "2026-10-27T13:10:59Z",
      content: "confirmed",
    },
  },
  {
    file: "smith-lyle-moore/saffar488-2026-10-26",
    url: "https://github.com/agntn/puzzles/issues/555",
    author: "saffar488",
    date: "2026-10-26",
  },
  {
    file: "grycoin/aoinakamoto-2019-07-28-civj2n",
    url: "https://www.reddit.com/r/Grycoin/comments/civj2n/7_mbtc_grycoin_chain_block_1/",
    author: "u/AoiNakamoto",
    date: "2019-07-28",
  },
  {
    file: "grycoin/aoinakamoto-2019-08-03-cleczc",
    url: "https://www.reddit.com/r/Grycoin/comments/cleczc/grycoin_block_2/",
    author: "u/AoiNakamoto",
    date: "2019-08-03",
  },
  {
    file: "real-big-block/aoinakamoto-2019-07-22-cgkpbb",
    url: "https://www.reddit.com/r/Grycoin/comments/cgkpbb/777_mbtc_quizchain_last_block/",
    author: "u/AoiNakamoto",
    date: "2019-07-22",
  },
  {
    file: "real-big-block/aoinakamoto-2019-07-24-chf8k2",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/chf8k2/very_hard_777_mbtc_quizchain_real_big_block/",
    author: "u/AoiNakamoto",
    date: "2019-07-24",
    archive: {
      url: "https://web.archive.org/web/20230612075600/https://old.reddit.com/r/bitcoinpuzzles/comments/chf8k2/very_hard_777_mbtc_quizchain_real_big_block/",
      date: "2023-06-12T07:56:00Z",
      content: "confirmed",
    },
  },
  {
    file: "real-big-block/aoinakamoto-2019-07-25-chn8un",
    url: "https://www.reddit.com/r/Grycoin/comments/chn8un/real_big_block_discussion/",
    author: "u/AoiNakamoto",
    date: "2019-07-25",
  },
  {
    file: "iamabananaamaa/iamabananaamaa-2013-12-22",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/1thjjq/easy_1mbtc_find_the_private_key_in_this_gif/",
    author: "u/IAMABananaAMAA",
    date: "2013-12-22",
    archive: {
      url: "https://web.archive.org/web/20230601041023/https://old.reddit.com/r/bitcoinpuzzles/comments/1thjjq/easy_1mbtc_find_the_private_key_in_this_gif/",
      date: "2023-06-01T04:10:23Z",
      content: "confirmed",
    },
  },
  {
    file: "wickex/wickex-2013-12-23",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/1ti0uw/medium_1mbtc_find_the_private_key/",
    author: "u/Wickex",
    date: "2013-12-23",
    archive: {
      url: "https://web.archive.org/web/20230601031146/https://old.reddit.com/r/bitcoinpuzzles/comments/1ti0uw/medium_1mbtc_find_the_private_key/",
      date: "2023-06-01T03:11:46Z",
      content: "confirmed",
    },
  },
  {
    file: "iamabananaamaa/iamabananaamaa-2013-12-23",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/1ticec/medium_1mbtc_riddle_me_this_for_a_private_key/",
    author: "u/IAMABananaAMAA",
    date: "2013-12-23",
    archive: {
      url: "https://web.archive.org/web/20230531170758/https://old.reddit.com/r/bitcoinpuzzles/comments/1ticec/medium_1mbtc_riddle_me_this_for_a_private_key/",
      date: "2023-05-31T17:07:58Z",
      content: "confirmed",
    },
  },
  {
    file: "coin-games/3301j-2017-12-04",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/7hfbar/new_weekly_bitcoin_puzzles_is_it_the_resurrection/",
    author: "u/3301J",
    date: "2017-12-04",
    archive: {
      url: "https://web.archive.org/web/20230610010609/https://old.reddit.com/r/bitcoinpuzzles/comments/7hfbar/new_weekly_bitcoin_puzzles_is_it_the_resurrection/",
      date: "2023-06-10T01:06:09Z",
      content: "confirmed",
    },
  },
  {
    file: "zden/zden-2017-12-25",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/7m3wbs/this_animation_encodes_the_private_key_for/",
    author: "u/zden",
    date: "2017-12-25",
    archive: {
      url: "https://web.archive.org/web/20230610011703/https://old.reddit.com/r/bitcoinpuzzles/comments/7m3wbs/this_animation_encodes_the_private_key_for/",
      date: "2023-06-10T01:17:03Z",
      content: "confirmed",
    },
  },
  {
    file: "zden/zden-2018-02-09",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/7wcrdz/ongoing_bitcoin_crypto_puzzle_reward_0034_btc/",
    author: "u/zden",
    date: "2018-02-09",
    archive: {
      url: "https://web.archive.org/web/20230610082443/https://old.reddit.com/r/bitcoinpuzzles/comments/7wcrdz/ongoing_bitcoin_crypto_puzzle_reward_0034_btc/",
      date: "2023-06-10T08:24:43Z",
      content: "confirmed",
    },
  },
  {
    file: "satoshi-birthday-quiz/aoinakamoto-2019-04-05",
    url: "https://www.reddit.com/r/Bitcoin/comments/b9peum/satoshi_birthday_7_million_quiz/",
    author: "u/AoiNakamoto",
    date: "2019-04-05",
    archive: {
      url: "https://web.archive.org/web/20230611180546/https://old.reddit.com/r/Bitcoin/comments/b9peum/satoshi_birthday_7_million_quiz/",
      date: "2023-06-11T18:05:46Z",
      content: "confirmed",
    },
  },
  {
    file: "satoshi-birthday-quiz/aoinakamoto-2019-04-05-b9l37o",
    url: "https://www.reddit.com/r/Bitcoin/comments/b9l37o/",
    author: "u/AoiNakamoto",
    date: "2019-04-05",
  },
  {
    file: "satoshi-birthday-quiz/aoinakamoto-2019-04-10-ekjcc1k",
    url: "https://www.reddit.com/r/bitcoinpuzzles/comments/bbij0e/meidum_7_mbtc_quizchain_block_18/ekjcc1k/",
    author: "u/AoiNakamoto",
    date: "2019-04-10",
  },
  {
    file: "mini/retiredcoder-2024-10-14",
    url: "https://bitcointalk.org/index.php?topic=5513047",
    author: "RetiredCoder",
    date: "2024-10-14",
    archive: {
      url: "https://web.archive.org/web/20250830144758/https://bitcointalk.org/index.php?topic=5513047",
      date: "2025-08-30T14:47:58Z",
      content: "confirmed",
    },
  },
  {
    file: "mini/retiredcoder-2024-11-14",
    url: "https://bitcointalk.org/index.php?topic=5518896",
    author: "RetiredCoder",
    date: "2024-11-14",
    archive: {
      url: "https://web.archive.org/web/20250830143820/https://bitcointalk.org/index.php?topic=5518896",
      date: "2025-08-30T14:38:20Z",
      content: "confirmed",
    },
  },
  {
    file: "mini/retiredcoder-2024-12-14",
    url: "https://bitcointalk.org/index.php?topic=5522785",
    author: "RetiredCoder",
    date: "2024-12-14",
    archive: {
      url: "https://web.archive.org/web/20260925214004/https://bitcointalk.org/index.php?topic=5522785.0",
      date: "2026-09-25T21:40:04Z",
      content: "confirmed",
    },
  },
  {
    file: "mini/retiredcoder-2025-01-14",
    url: "https://bitcointalk.org/index.php?topic=5526453",
    author: "RetiredCoder",
    date: "2025-01-14",
    archive: {
      url: "https://web.archive.org/web/20250830150658/https://bitcointalk.org/index.php?topic=5526453",
      date: "2025-08-30T15:06:58Z",
      content: "confirmed",
    },
  },
  {
    file: "mini/retiredcoder-2025-04-16",
    url: "https://bitcointalk.org/index.php?topic=5538285",
    author: "RetiredCoder",
    date: "2025-04-16",
    archive: {
      url: "https://web.archive.org/web/20250830144359/https://bitcointalk.org/index.php?topic=5538285",
      date: "2025-08-30T14:43:59Z",
      content: "confirmed",
    },
  },
  {
    file: "mini/retiredcoder-2026-03-14",
    url: "https://bitcointalk.org/index.php?topic=5577390",
    author: "RetiredCoder",
    date: "2026-03-14",
    archive: {
      url: "https://web.archive.org/web/20260926184129/https://bitcointalk.org/index.php?topic=5577390.0",
      date: "2026-09-26T18:41:29Z",
      content: "confirmed",
    },
  },
  {
    file: "mini/retiredcoder-2026-07-29",
    url: "https://bitcointalk.org/index.php?topic=5589799",
    author: "RetiredCoder",
    date: "2026-07-29",
    archive: {
      url: "https://web.archive.org/web/20260730133211/https://bitcointalk.org/index.php?topic=5589799",
      date: "2026-07-30T13:32:11Z",
      content: "confirmed",
    },
  },
  {
    file: "80-bit/ktimesg-2024-10-16",
    url: "https://bitcointalk.org/index.php?topic=1306983.msg64639847#msg64639847",
    author: "kTimesG",
    date: "2024-10-16",
    archive: {
      url: "https://web.archive.org/web/20251005163934/https://bitcointalk.org/index.php?topic=1306983.msg64639847",
      date: "2025-10-05T16:39:34Z",
      content: "confirmed",
    },
  },
  {
    file: "80-bit/ktimesg-2024-11-01",
    url: "https://bitcointalk.org/index.php?topic=1306983.msg64691846#msg64691846",
    author: "kTimesG",
    date: "2024-11-01",
    archive: {
      url: "https://web.archive.org/web/20260924145838/https://bitcointalk.org/index.php?topic=1306983.msg64691846",
      date: "2026-09-24T14:58:38Z",
      content: "confirmed",
    },
  },
  {
    file: "80-bit/ktimesg-2024-11-02",
    url: "https://bitcointalk.org/index.php?topic=1306983.msg64695204#msg64695204",
    author: "kTimesG",
    date: "2024-11-02",
    archive: {
      url: "https://web.archive.org/web/20260924145838/https://bitcointalk.org/index.php?topic=1306983.msg64695204",
      date: "2026-09-24T14:58:38Z",
      content: "confirmed",
    },
  },
  {
    file: "phy/ktimesg-2026-06-05",
    url: "https://bitcointalk.org/index.php?topic=5584952.msg66802369#msg66802369",
    author: "kTimesG",
    date: "2026-06-05",
    archive: {
      url: "https://web.archive.org/web/20261004205254/https://bitcointalk.org/index.php?topic=5584952.msg66802369",
      date: "2026-10-04T20:52:54Z",
      content: "confirmed",
    },
  },
  {
    file: "phy/ktimesg-2026-07-29",
    url: "https://bitcointalk.org/index.php?topic=5584952.msg66991304#msg66991304",
    author: "kTimesG",
    date: "2026-07-29",
    archive: {
      url: "https://web.archive.org/web/20260926194718/https://bitcointalk.org/index.php?topic=5584952.msg66991304",
      date: "2026-09-26T19:47:18Z",
      content: "confirmed",
    },
  },
  {
    file: "phy/ktimesg-2026-09-23",
    url: "https://bitcointalk.org/index.php?topic=5584952.msg67170689#msg67170689",
    author: "kTimesG",
    date: "2026-09-23",
    archive: {
      url: "https://web.archive.org/web/20260926124209/https://bitcointalk.org/index.php?topic=5584952.msg67170689",
      date: "2026-09-26T12:42:09Z",
      content: "confirmed",
    },
  },
  {
    file: "phy/ktimesg-2026-10-07",
    url: "https://bitcointalk.org/index.php?topic=5584952.msg67218400#msg67218400",
    author: "kTimesG",
    date: "2026-10-07",
    archive: {
      url: "https://web.archive.org/web/20261105203955/https://bitcointalk.org/index.php?topic=5584952.msg67218400",
      date: "2026-11-05T20:39:55Z",
      content: "confirmed",
    },
  },
  {
    file: "bits/saatoshi_rising-2017-04-27",
    url: "https://bitcointalk.org/index.php?topic=1306983.msg18765941#msg18765941",
    author: "saatoshi_rising",
    date: "2017-04-27",
    archive: {
      url: "https://web.archive.org/web/20200509045914/https://bitcointalk.org/index.php?topic=1306983.msg18765941",
      date: "2020-05-09T04:59:14Z",
      content: "confirmed",
    },
  },
  {
    file: "bits/retiredcoder-2026-07-28",
    url: "https://bitcointalk.org/index.php?topic=5517607.msg66986617#msg66986617",
    author: "RetiredCoder",
    date: "2026-07-28",
    archive: {
      url: "https://web.archive.org/web/20260730133210/https://bitcointalk.org/index.php?topic=5517607.msg66986617",
      date: "2026-07-30T13:32:10Z",
      content: "confirmed",
    },
  },
  {
    file: "coin-artist/ty13rderden-2014-09-02",
    url: "https://bitcointalk.org/index.php?topic=766000.msg8633825#msg8633825",
    author: "Ty13rDerden",
    date: "2014-09-02",
    archive: {
      url: "https://web.archive.org/web/20250912192919/https://bitcointalk.org/index.php?topic=766000.msg8633825",
      date: "2025-09-12T19:29:19Z",
      content: "confirmed",
    },
  },
  {
    file: "hash-collision/petertodd-2013-09-13",
    url: "https://bitcointalk.org/index.php?topic=293382.0",
    author: "Peter Todd",
    date: "2013-09-13",
    archive: {
      url: "https://web.archive.org/web/20261113163000/https://bitcointalk.org/index.php?topic=293382.0",
      date: "2026-11-13T16:30:00Z",
      content: "confirmed",
    },
  },
  {
    file: "natasha-otomoski/blockladder-2019-01-12",
    screenshotPages: 20,
    url: "https://bitcointalk.org/index.php?topic=5096267.0",
    author: "blockladder",
    date: "2019-01-12",
    archive: {
      url: "https://web.archive.org/web/20200619115716/https://bitcointalk.org/index.php?topic=5096267.0;all",
      date: "2020-06-19T11:57:16Z",
      content: "confirmed",
    },
  },
  {
    file: "smith-lyle-moore/26-9-15-20-2021-08-18",
    url: "https://www.reddit.com/r/smithlylemoore/comments/p6wzkk/bitcoin_treasure_hunt_solutionwriteup/",
    author: "u/26-9-15-20",
    date: "2021-08-18",
    archive: {
      url: "https://web.archive.org/web/20210818182251/https://old.reddit.com/r/smithlylemoore/comments/p6wzkk/bitcoin_treasure_hunt_solutionwriteup/",
      date: "2021-08-18T18:22:51Z",
      content: "confirmed",
    },
  },
] as const;

/** One reading copy under `assets/sources/`. */
export type ArchivedSource = (typeof archivedSources)[number];

/** A tweet's address on either host, with the status ID that names it on both. */
const TWEET = /^https:\/\/(?:x|twitter)\.com\/\w+\/status\/(\d+)/;

/**
 * The URL the entry archives: a tweet's `x.com` address, or the URL the entry carries itself.
 *
 * @param {ArchivedSource} source - The archived source.
 * @returns {string} The original URL.
 */
export function archivedSourceUrl(source: ArchivedSource): string {
  return "tweet" in source ? `https://x.com/${source.author}/status/${source.tweet}` : source.url;
}

/**
 * The capture the entry links. A tweet's Wayback address follows from its ID, the capture
 * timestamp and the handle it had then; any other page carries the capture URL on the entry.
 *
 * @param {ArchivedSource} source - The archived source.
 * @returns {string | undefined} The capture URL, or nothing when no archive kept the page.
 */
export function archivedSourceCapture(source: ArchivedSource): string | undefined {
  if (!("archive" in source)) {
    return undefined;
  }
  const timestamp = source.archive.date.replaceAll(/\D/g, "");
  if (!("tweet" in source)) {
    return source.archive.url;
  }
  const handle = "handle" in source.archive ? source.archive.handle : source.author;
  return `https://web.archive.org/web/${timestamp}/https://twitter.com/${handle}/status/${source.tweet}`;
}

/**
 * A tweet's status ID on either host, else the exact URL: a comment's URL starts with its thread's.
 *
 * @param {string} url - A URL a record cites.
 * @returns {string} The key the copies are matched on.
 */
function citationKey(url: string): string {
  const id = TWEET.exec(url)?.[1];
  return id === undefined ? url : `tweet:${id}`;
}

let copiesByKey: Map<string, ArchivedSource> | undefined;

function sourceIndex(): ReadonlyMap<string, ArchivedSource> {
  if (!copiesByKey) {
    copiesByKey = new Map();
    for (const source of archivedSources) {
      copiesByKey.set(citationKey(archivedSourceUrl(source)), source);
    }
  }
  return copiesByKey;
}

/**
 * The copy of the page a record names as its own source.
 *
 * @param {string} url - The record's `sourceUrl`.
 * @returns {ArchivedSource | undefined} The copy, or nothing when the page has none.
 */
export function sourceCopy(url: string): ArchivedSource | undefined {
  return sourceIndex().get(citationKey(url));
}

/**
 * The transcript and screenshot share a stem.
 *
 * @param {ArchivedSource} source - The archived page.
 * @returns {string} Its path without the extension.
 */
export function archivedSourceBase(source: ArchivedSource): string {
  return `assets/sources/${source.file}`;
}

function citationsIn(record: unknown): Set<string> {
  const keys = new Set<string>();

  function visit(value: unknown): void {
    if (typeof value === "string") {
      if (/^https?:\/\//.test(value)) {
        keys.add(citationKey(value));
      }
    } else if (typeof value === "object" && value !== null) {
      for (const child of Object.values(value)) {
        visit(child);
      }
    }
  }

  visit(record);
  return keys;
}

/** A reading copy with what cites the page: the puzzle's own record or its collection's author. */
export interface CitedSource {
  readonly citedBy: "author" | "puzzle";
  readonly source: ArchivedSource;
}

/**
 * The copies a puzzle's record, hints and techniques cite, then those only its author cites.
 *
 * @param {Puzzle} puzzle - The puzzle.
 * @param {AnyCollection} collection - The collection the puzzle belongs to.
 * @returns {CitedSource[]} The copies, each group in the order the archive lists them.
 */
export function citedArchivedSources(puzzle: Puzzle, collection: AnyCollection): CitedSource[] {
  const id = puzzle.id();
  const own = citationsIn([
    puzzle.toJSON(),
    collection.hintsById(id),
    collection.techniquesById(id),
  ]);
  const author = citationsIn(collection.author);
  const copies: CitedSource[] = [];
  const byAuthor: CitedSource[] = [];
  for (const [key, source] of sourceIndex()) {
    if (own.has(key)) {
      copies.push({ citedBy: "puzzle", source });
    } else if (author.has(key)) {
      byAuthor.push({ citedBy: "author", source });
    }
  }
  copies.push(...byAuthor);
  return copies;
}
