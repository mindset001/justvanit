type Point = [lon: number, lat: number];

// Very coarse continent outlines, rasterised into a dot grid once at load time.
const LAND: Point[][] = [
  // North America
  [[-168,66],[-156,71],[-125,70],[-95,72],[-85,69],[-80,63],[-94,59],[-82,53],[-78,60],[-66,60],[-56,52],[-66,44],[-76,35],[-81,31],[-80,25],[-90,30],[-97,26],[-97,20],[-87,21],[-88,16],[-83,10],[-77,8],[-80,7],[-86,11],[-92,15],[-105,20],[-112,30],[-115,30],[-124,40],[-124,48],[-135,58],[-150,60],[-165,55]],
  // Greenland
  [[-55,60],[-45,60],[-20,70],[-20,80],[-50,83],[-70,80],[-60,70]],
  // South America
  [[-78,8],[-72,12],[-62,10],[-50,0],[-35,-6],[-38,-15],[-48,-25],[-58,-35],[-65,-42],[-68,-52],[-72,-52],[-74,-42],[-71,-30],[-70,-18],[-76,-14],[-81,-5],[-80,0],[-77,4]],
  // Europe & Asia
  [[-10,36],[-9,43],[-2,44],[-4,48],[2,51],[8,54],[10,58],[6,62],[14,68],[24,71],[40,68],[60,70],[75,73],[100,77],[130,72],[160,70],[180,68],[180,64],[165,60],[157,52],[142,54],[140,47],[130,42],[126,35],[122,30],[120,23],[110,20],[106,10],[100,13],[101,3],[98,8],[98,16],[94,17],[90,22],[86,20],[80,15],[77,8],[73,17],[72,21],[67,25],[58,25],[54,27],[48,30],[51,25],[56,26],[59,22],[52,16],[44,12],[40,20],[35,28],[36,36],[27,37],[24,38],[20,40],[16,38],[12,42],[8,44],[3,43],[-2,37]],
  // Africa
  [[-17,21],[-10,30],[-6,36],[10,37],[11,33],[20,31],[32,31],[35,28],[43,12],[51,12],[42,-2],[40,-15],[35,-25],[30,-32],[20,-35],[15,-28],[12,-15],[9,-1],[9,4],[-8,4],[-17,14]],
  // Madagascar
  [[44,-13],[50,-15],[47,-25],[44,-22]],
  // Great Britain
  [[-6,50],[2,51],[0,54],[-2,58],[-6,58],[-4,54]],
  // Japan
  [[130,32],[136,35],[141,40],[142,45],[139,38],[132,34]],
  // Indonesia & New Guinea
  [[95,5],[106,-6],[103,-4],[98,2]],
  [[109,1],[117,7],[119,1],[116,-4],[110,-3]],
  [[131,-1],[141,-3],[150,-10],[141,-9],[135,-4]],
  // Australia
  [[114,-22],[122,-18],[130,-12],[137,-12],[142,-11],[146,-19],[153,-26],[150,-37],[141,-38],[135,-35],[130,-32],[115,-34]],
];

const STEP = 3;
const LON_MIN = -180;
const LAT_MAX = 84;
const WIDTH = 360;
const HEIGHT = 144;

function inside([x, y]: Point, polygon: Point[]) {
  let hit = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [xi, yi] = polygon[i];
    const [xj, yj] = polygon[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
}

const DOTS = (() => {
  const parts: string[] = [];
  for (let lat = LAT_MAX; lat > LAT_MAX - HEIGHT; lat -= STEP) {
    for (let lon = LON_MIN; lon < LON_MIN + WIDTH; lon += STEP) {
      if (LAND.some((polygon) => inside([lon, lat], polygon))) {
        parts.push(`M${lon - LON_MIN} ${LAT_MAX - lat}h0`);
      }
    }
  }
  return parts.join("");
})();

const project = ([lon, lat]: Point) => ({
  left: `${((lon - LON_MIN) / WIDTH) * 100}%`,
  top: `${((LAT_MAX - lat) / HEIGHT) * 100}%`,
});

const MARKERS: { label: string; at: Point; featured?: boolean }[] = [
  { label: "North London", at: [-0.1, 51.6], featured: true },
  { label: "Manchester", at: [-2.2, 53.5] },
  { label: "Lagos", at: [3.4, 6.5] },
  { label: "New York", at: [-74, 40.7] },
  { label: "Dubai", at: [55.3, 25.2] },
  { label: "Sydney", at: [151.2, -33.9] },
];

const TOP_LOCATIONS = [
  { label: "North London", percent: 50 },
  { label: "Manchester", percent: 30 },
  { label: "Newcastle", percent: 20 },
  { label: "East London", percent: 10 },
  { label: "South London", percent: 10 },
];

export function ActiveCustomersMap() {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-100">
      <p className="border-b border-zinc-100 pb-4 text-base font-bold text-zinc-900">Active Customers</p>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_16rem]">
        <div className="relative">
          <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="w-full" role="img" aria-label="World map of active customers">
            <path d={DOTS} stroke="#d4d8e0" strokeWidth={1.7} strokeLinecap="round" />
          </svg>

          {MARKERS.map(({ label, at, featured }) => (
            <span
              key={label}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={project(at)}
            >
              {featured && (
                <span className="absolute bottom-3 left-1/2 flex -translate-x-1/2 flex-col items-center rounded-xl bg-white px-3 py-2 text-[10px] text-zinc-600 shadow-lg ring-1 ring-zinc-100">
                  <span aria-hidden="true" className="text-base leading-none">
                    🇬🇧
                  </span>
                  <span className="whitespace-nowrap">{label}</span>
                </span>
              )}
              <span className="block size-2 rounded-full bg-sky-400 ring-4 ring-sky-100" />
            </span>
          ))}
        </div>

        <div className="lg:border-l lg:border-zinc-100 lg:pl-8">
          <p className="text-sm text-indigo-400">Active</p>
          <p className="mt-1 text-3xl font-bold text-zinc-900">9.3k</p>

          <p className="mt-6 text-base font-bold text-indigo-700">Top Locations</p>
          <div className="mt-3 flex flex-col gap-3">
            {TOP_LOCATIONS.map(({ label, percent }) => (
              <div key={label}>
                <div className="flex justify-between text-xs text-zinc-600">
                  <span>{label}</span>
                  <span className="text-zinc-400">{percent}%</span>
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-zinc-100">
                  <div className="h-full rounded-full bg-blue-600" style={{ width: `${percent}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
