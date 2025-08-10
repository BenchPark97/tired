import React, { useMemo, useState } from 'react'

// Refined Mallorca-style for Sapporo: chapter boxes, themed illustrations, Susukino eats

const encode = (s) => encodeURIComponent(s)

const gmaps = {
  place: (q) => `https://www.google.com/maps/search/?api=1&query=${encode(q)}`,
  dir: (origin, destination, waypoints = [], travel = 'transit') => {
    const base = `https://www.google.com/maps/dir/?api=1`
    const wp = waypoints.length ? `&waypoints=${encode(waypoints.join('|'))}` : ''
    return `${base}&origin=${encode(origin)}&destination=${encode(destination)}&travelmode=${travel}${wp}`
  },
}

const originDefault = 'Sapporo Excel Hotel Tokyu'

const EXT = {
  hotel: {
    name: '삿포로 엑셀 호텔 도큐',
    agoda: 'https://www.agoda.com/ko-kr/sapporo-excel-hotel-tokyu/hotel/sapporo-jp.html?cid=1719676',
    map: gmaps.place('Sapporo Excel Hotel Tokyu'),
    addr: '〒064-0808 北海道札幌市中央区南8条西5丁目420',
  },
  tours: {
    biei: { name: '흰그림자 투어 (비에이/후라노)', link: 'https://www.whiteshadowtour.co.kr/tour/TourView?code=1683532114' },
    otaru: { name: '라쿠투어 (샤코탄 & 오타루)', link: 'https://smartstore.naver.com/rakutour/products/10149171855' },
  },
  // Susukino-focused eats
  eats: {
    crab: { name: '氷雪の門 (Hyosetsu no Mon) · 게요리', site: 'https://www.hyosetsu.co.jp/', map: gmaps.place('Hyosetsu no Mon Susukino'), area: 'Susukino' },
    soupcurry: { name: 'GARAKU Soup Curry (가라쿠)', site: 'https://s-garaku.com/', map: gmaps.place('Soup Curry GARAKU Susukino'), area: 'Susukino' },
    jingisukan: { name: '成吉思汗 だるま 本店 (Daruma) · 징키스칸', site: 'https://www.sapporo-daruma.co.jp/', map: gmaps.place('Jingisukan Daruma Honten Susukino'), area: 'Susukino' },
    kaisendon: { name: '海味 はちきょう 本店 (Hachikyo) · 해산물/이쿠라동', site: 'https://www.hachikyo.com/', map: gmaps.place('Hachikyo Honten Susukino'), area: 'Susukino' },
    izakaya: { name: '炭火居酒屋 炎(えん) · 노미호다이', site: 'https://www.hotpepper.jp/strJ000981454/', map: gmaps.place('炭火居酒屋 炎 すすきの'), area: 'Susukino' },
  },
}

// ---- Inline SVG "illustrations" (subtle corner graphics) ----
const IllusHotel = ({ className='' }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <rect x="8" y="18" width="48" height="38" rx="6" className="fill-white/70 stroke-sky-300" strokeWidth="1.5"/>
    {[...Array(4)].map((_,i)=>(
      <rect key={i} x={14+i*10} y="24" width="8" height="8" rx="2" className="fill-sky-50 stroke-sky-200" strokeWidth="1"/>
    ))}
    <rect x="28" y="46" width="8" height="10" rx="1.5" className="fill-sky-100 stroke-sky-300" strokeWidth="1"/>
  </svg>
)
const IllusPlane = ({ className='' }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <path d="M6 40l52-16-8 14-20 6 6 8-6 2-8-10-10 2 4-6z" className="fill-white/70 stroke-violet-300" strokeWidth="1.5"/>
  </svg>
)
const IllusFood = ({ className='' }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <path d="M10 30a22 12 0 1 0 44 0H10z" className="fill-white/70 stroke-amber-300" strokeWidth="1.5"/>
    <path d="M20 46h24" className="stroke-amber-300" strokeWidth="1.5" />
  </svg>
)
const IllusCalendar = ({ className='' }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <rect x="10" y="12" width="44" height="40" rx="6" className="fill-white/70 stroke-rose-300" strokeWidth="1.5"/>
    <path d="M18 10v10M46 10v10M10 24h44" className="stroke-rose-300" strokeWidth="1.5"/>
  </svg>
)
const IllusLight = ({ className='' }) => (
  <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
    <path d="M32 10a16 16 0 0 0-8 30v6h16v-6a16 16 0 0 0-8-30z" className="fill-white/70 stroke-emerald-300" strokeWidth="1.5"/>
    <path d="M26 54h12" className="stroke-emerald-300" strokeWidth="1.5"/>
  </svg>
)

// ---- Small icons for Chapter label ----
const IconCalendar = ({ className='' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <rect x="3" y="4" width="18" height="16" rx="3" className="fill-white stroke-current" strokeWidth="1.5"/>
    <path d="M8 2v4M16 2v4M3 9h18" className="stroke-current" strokeWidth="1.5" fill="none"/>
  </svg>
)
const IconBowl = ({ className='' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path d="M4 10a8 8 0 0 0 16 0H4Z" className="fill-white stroke-current" strokeWidth="1.5"/>
    <path d="M7 18h10" className="stroke-current" strokeWidth="1.5" fill="none"/>
  </svg>
)
const IconBus = ({ className='' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <rect x="4" y="5" width="16" height="11" rx="2" className="fill-white stroke-current" strokeWidth="1.5"/>
    <circle cx="8" cy="17" r="1.5" className="fill-current"/>
    <circle cx="16" cy="17" r="1.5" className="fill-current"/>
  </svg>
)
const IconLight = ({ className='' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path d="M12 3a6 6 0 0 0-3 11v2h6v-2a6 6 0 0 0-3-11Z" className="fill-white stroke-current" strokeWidth="1.5"/>
    <path d="M10 20h4" className="stroke-current" strokeWidth="1.5" fill="none"/>
  </svg>
)

const IconIG = ({ className='' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" className="fill-white/0 stroke-white" strokeWidth="1.5"/>
    <circle cx="12" cy="12" r="4.5" className="fill-white/0 stroke-white" strokeWidth="1.5"/>
    <circle cx="17.5" cy="6.5" r="1.2" className="fill-white"/>
  </svg>
)

// ---- UI Primitives ----
const Card = ({ children, className = '' }) => (
  <div className={`relative overflow-hidden rounded-2xl border bg-white p-5 md:p-6 shadow-[0_8px_28px_rgba(0,0,0,.06)] ${className}`}>{children}</div>
)

const ChapterBox = ({ label, color='sky', icon }) => {
  const c = {
    rose: 'bg-rose-50 border-rose-200 text-rose-700',
    sky: 'bg-sky-50 border-sky-200 text-sky-700',
    amber: 'bg-amber-50 border-amber-200 text-amber-700',
    violet: 'bg-violet-50 border-violet-200 text-violet-700',
    emerald: 'bg-emerald-50 border-emerald-200 text-emerald-700',
  }[color]
  return (
    <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border ${c}`}>
      {icon}
      <span className="text-sm font-semibold">{label}</span>
    </div>
  )
}

const Badge = ({ children, color='sky' }) => {
  const cMap = {
    sky: 'bg-sky-50 text-sky-700 border border-sky-100',
    rose:'bg-rose-50 text-rose-700 border border-rose-100',
    amber:'bg-amber-50 text-amber-700 border border-amber-100',
    violet:'bg-violet-50 text-violet-700 border border-violet-100',
    emerald:'bg-emerald-50 text-emerald-700 border border-emerald-100',
  }
  return <span className={`px-2 py-[3px] rounded-lg text-[11px] font-semibold ${cMap[color]}`}>{children}</span>
}

const Pill = ({ children }) => <span className="px-2 py-[3px] rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-[11px]">{children}</span>

const Button = ({ href, children, color='sky', variant='solid' }) => {
  const solid = {
    sky:'bg-sky-600 text-white hover:bg-sky-700',
    rose:'bg-rose-600 text-white hover:bg-rose-700',
    amber:'bg-amber-600 text-white hover:bg-amber-700',
    violet:'bg-violet-600 text-white hover:bg-violet-700',
    emerald:'bg-emerald-600 text-white hover:bg-emerald-700',
  }
  const soft = {
    sky:'bg-sky-50 text-sky-700 border border-sky-100 hover:bg-sky-100/70',
    rose:'bg-rose-50 text-rose-700 border border-rose-100 hover:bg-rose-100/70',
    amber:'bg-amber-50 text-amber-700 border border-amber-100 hover:bg-amber-100/70',
    violet:'bg-violet-50 text-violet-700 border border-violet-100 hover:bg-violet-100/70',
    emerald:'bg-emerald-50 text-emerald-700 border border-emerald-100 hover:bg-emerald-100/70',
  }
  const ghost = 'bg-white border hover:bg-slate-50'
  const cls = variant === 'solid' ? solid[color] : variant === 'soft' ? soft[color] : ghost
  return (
    <a href={href} target="_blank" rel="noreferrer" className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm ${cls}`}>
      {children} ↗
    </a>
  )
}

const InstaButton = ({ href='https://instagram.com/paks_h' }) => (
  <a href={href} target="_blank" rel="noreferrer"
     className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-sm text-white bg-gradient-to-r from-pink-500 via-fuchsia-500 to-amber-400 shadow-[0_8px_18px_rgba(0,0,0,.08)] hover:brightness-110">
    <IconIG className="w-4 h-4" />
    인스타 @paks_h
  </a>
)

const SectionTitle = ({ title, subtitle, color='sky', icon }) => (
  <div className="mb-4">
    <div className="flex items-center justify-between gap-3 flex-wrap">
      <div className="flex items-center gap-3">
        <ChapterBox label={title} color={color} icon={icon} />
      </div>
      {subtitle && <p className="text-sm text-gray-600">{subtitle}</p>}
    </div>
  </div>
)

const Row = ({ label, children }) => (
  <div className="flex gap-3 items-start py-1.5">
    <div className="w-20 shrink-0 text-xs text-gray-500 font-medium">{label}</div>
    <div className="flex-1 text-[15px] leading-relaxed">{children}</div>
  </div>
)

const Node = ({ time, title, link, note, color='sky' }) => {
  const border = {
    sky:'border-sky-200/70',
    rose:'border-rose-200/70',
    amber:'border-amber-200/70',
    violet:'border-violet-200/70',
    emerald:'border-emerald-200/70',
  }[color]
  const dot = {
    sky:'bg-sky-500',
    rose:'bg-rose-500',
    amber:'bg-amber-500',
    violet:'bg-violet-500',
    emerald:'bg-emerald-500',
  }[color]
  return (
    <div className="relative pl-6">
      <div className={`absolute left-[6px] top-[8px] w-2 h-2 rounded-full ${dot}`} />
      <div className={`border-l ${border} pl-4 -ml-[2px] py-2`}>
        <div className="flex gap-3">
          {time && <div className="w-14 text-xs text-gray-500 mt-[2px]">{time}</div>}
          <div className="flex-1">
            <div className="text-[15px] font-medium">{title}</div>
            {note && <div className="text-[13px] text-gray-600 mt-0.5">{note}</div>}
            {link && <a href={link} target="_blank" rel="noreferrer" className="text-slate-800 underline underline-offset-4 text-[13px] mt-0.5 inline-block">자세히 보기</a>}
          </div>
        </div>
      </div>
    </div>
  )
}

// Anchored Section
const Section = ({ id, children }) => (
  <section id={id} className="scroll-mt-24">{children}</section>
)

// Corner Illustration container
const CornerIllus = ({ children, color='sky', type='hotel' }) => {
  const colorBg = {
    rose:'from-rose-50 to-transparent',
    sky:'from-sky-50 to-transparent',
    amber:'from-amber-50 to-transparent',
    violet:'from-violet-50 to-transparent',
    emerald:'from-emerald-50 to-transparent',
  }[color]
  const Illus = type === 'hotel' ? IllusHotel
              : type === 'plane' ? IllusPlane
              : type === 'food' ? IllusFood
              : type === 'calendar' ? IllusCalendar
              : IllusLight
  return (
    <div className="relative">
      <div className={`pointer-events-none absolute -top-6 -right-6 w-28 h-28 opacity-60`}>
        <div className={`absolute inset-0 bg-gradient-to-br ${colorBg} rounded-2xl`} />
        <Illus className="absolute right-2 top-2 w-20 h-20" />
      </div>
      {children}
    </div>
  )
}

export default function App() {
  const [origin, setOrigin] = useState(originDefault)

  const dayFlows = useMemo(() => ([
    {
      title: 'DAY 1 · 도착/스스키노/스프카레',
      badge: '도시 산책',
      color: 'rose',
      nodes: [
        { time:'오후', title:`체크인 – ${EXT.hotel.name}`, link: EXT.hotel.agoda },
        { time:'저녁', title:`스프카레 – ${EXT.eats.soupcurry.name}`, link: EXT.eats.soupcurry.site, note:'대기 많음 · 웨이팅 감안' },
        { time:'밤', title:'스스키노 야경 · 라멘요코초', link: gmaps.place('Susukino Ramen Alley') },
      ],
      route: gmaps.dir(origin, 'GARAKU Soup Curry Susukino', ['Susukino Ramen Alley']),
    },
    {
      title: 'DAY 2 · 비에이/후라노 (흰그림자)',
      badge: '투어',
      color: 'sky',
      nodes: [
        { time:'종일', title: EXT.tours.biei.name, link: EXT.tours.biei.link, note:'청의 연못 · 패치워크길 · 팜 토미타' },
        { time:'저녁', title:`카이센동 – ${EXT.eats.kaisendon.name}`, link: EXT.eats.kaisendon.site },
      ],
    },
    {
      title: 'DAY 3 · 샤코탄/오타루 (라쿠투어)',
      badge: '투어',
      color: 'violet',
      nodes: [
        { time:'주간', title: EXT.tours.otaru.name, link: EXT.tours.otaru.link, note:'샤코탄 곶 · 오타루 운하' },
        { time:'저녁', title:'이자카야 엔(炎) · 노미호다이', link: EXT.eats.izakaya.site },
      ],
    },
    {
      title: 'DAY 4 · 비어 가든/출국',
      badge: '귀국',
      color: 'emerald',
      nodes: [
        { time:'오전', title:'오도리 공원 · 빨간벽돌 청사', link: gmaps.place('Odori Park Sapporo') },
        { time:'점심', title: `${EXT.eats.jingisukan.name}`, link: EXT.eats.jingisukan.site },
        { time:'이동', title:'삿포로 → 신치토세 공항' },
      ],
      route: gmaps.dir(origin, 'Daruma Jingisukan Susukino'),
    },
  ]), [origin])

  const nav = [
    { id: 'overview', label: '요약', color:'rose' },
    { id: 'itinerary', label: '일정·동선', color:'sky' },
    { id: 'eats', label: '맛집', color:'amber' },
    { id: 'tours', label: '투어', color:'violet' },
    { id: 'tips', label: '팁', color:'emerald' },
  ]
  const navBtn = {
    rose: 'bg-rose-50 text-rose-700 border border-rose-100 hover:bg-rose-100/70',
    sky: 'bg-sky-50 text-sky-700 border border-sky-100 hover:bg-sky-100/70',
    amber: 'bg-amber-50 text-amber-700 border border-amber-100 hover:bg-amber-100/70',
    violet: 'bg-violet-50 text-violet-700 border border-violet-100 hover:bg-violet-100/70',
    emerald: 'bg-emerald-50 text-emerald-700 border border-emerald-100 hover:bg-emerald-100/70',
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50">
      {/* Sticky colorful quick nav */}
      <div className="sticky top-0 z-30 backdrop-blur bg-white/80 border-b">
        <div className="max-w-5xl mx-auto px-4 md:px-6 py-2 flex gap-2 flex-wrap items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="text-sm font-semibold text-slate-700">Sapporo · 3박4일 · paks_h</div>
            <InstaButton />
          </div>
          <div className="flex gap-2 flex-wrap">
            {nav.map(n => (
              <a key={n.id} href={`#${n.id}`} className={`px-3 py-1.5 rounded-xl text-sm ${navBtn[n.color]}`}>{n.label}</a>
            ))}
          </div>
        </div>
      </div>

      <main className="max-w-5xl mx-auto px-4 md:px-6 py-8 space-y-8">
        {/* Overview */}
        <section id="overview" className="scroll-mt-24">
          <Card className="border-rose-100">
            <CornerIllus color="rose" type="hotel">
              <div className="flex items-start justify-between gap-3 flex-wrap">
                <div>
                  <div className="text-[11px] text-gray-500">Sapporo · 3박4일 · Custom</div>
                  <h1 className="text-3xl md:text-4xl font-extrabold leading-tight">삿포로 3박4일 일정</h1>
                  <p className="text-gray-600 text-[15px]">paks_h의 동선과 맛집 추천</p>
                </div>
                <div className="flex gap-2">
                  <Button href={EXT.hotel.agoda} color="rose" variant="solid">숙소 보기</Button>
                  <Button href={EXT.hotel.map} color="rose" variant="ghost">호텔 지도</Button>
                </div>
              </div>

              <div className="mt-4">
                <SectionTitle title="요약" color="rose" icon={<IconCalendar className="w-4 h-4 text-rose-600" />} />
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <Row label="숙소">{EXT.hotel.name}</Row>
                <Row label="주소">{EXT.hotel.addr}</Row>
              </div>
              <div className="grid sm:grid-cols-[1fr_auto] gap-3 mt-3">
                <div>
                  <label className="text-[11px] text-gray-500">출발지(경로 계산용)</label>
                  <input value={origin} onChange={(e)=>setOrigin(e.target.value)} placeholder="Sapporo Excel Hotel Tokyu"
                    className="mt-1 w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-rose-200" />
                </div>
                <div className="flex items-end gap-2">
                  <Button href={gmaps.dir(origin,'New Chitose Airport')} color="rose" variant="soft">공항 경로</Button>
                  <Button href={gmaps.dir(origin,'Sapporo Station')} color="rose" variant="ghost">삿포로역 경로</Button>
                </div>
              </div>
            </CornerIllus>
          </Card>
        </section>

        {/* Itinerary */}
        <section id="itinerary" className="scroll-mt-24">
          <Card className="border-sky-100">
            <CornerIllus color="sky" type="plane">
              <SectionTitle title="일정 & 동선" subtitle="장소·시간·링크를 타임라인으로 간결하게" color="sky" icon={<IconCalendar className="w-4 h-4 text-sky-600" />} />
              <div className="grid md:grid-cols-2 gap-6">
                {dayFlows.map((day, idx) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex items-center justify-between mb-1">
                      <div className="text-lg font-semibold">{day.title}</div>
                      <Badge color={day.color}>{day.badge}</Badge>
                    </div>
                    {day.nodes.map((n,i)=> <Node key={i} {...n} color={day.color} />)}
                    {day.route && <a href={day.route} target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-1 text-sky-800 underline underline-offset-4 text-sm">Google 지도 경로 열기</a>}
                  </div>
                ))}
              </div>
            </CornerIllus>
          </Card>
        </section>

        {/* Eats */}
        <section id="eats" className="scroll-mt-24">
          <Card className="border-amber-100">
            <CornerIllus color="amber" type="food">
              <SectionTitle title="핵심 맛집 (스스키노역 인근)" subtitle="가장 유명한 곳 위주" color="amber" icon={<IconBowl className="w-5 h-5 text-amber-600" />} />
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {[EXT.eats.crab, EXT.eats.soupcurry, EXT.eats.jingisukan, EXT.eats.kaisendon, EXT.eats.izakaya].map((r, i) => (
                  <div key={i} className="rounded-xl border p-4">
                    <div className="text-[15px] font-medium">{r.name}</div>
                    <div className="text-[12px] text-gray-500 mt-0.5">{r.area}</div>
                    <div className="mt-2 flex gap-2 flex-wrap">
                      <Button href={r.site} color="amber" variant="solid">공식 사이트</Button>
                      <Button href={r.map} color="amber" variant="ghost">지도</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CornerIllus>
          </Card>
        </section>

        {/* Tours */}
        <section id="tours" className="scroll-mt-24">
          <Card className="border-violet-100">
            <CornerIllus color="violet" type="calendar">
              <SectionTitle title="투어 · 예약" color="violet" icon={<IconCalendar className="w-5 h-5 text-violet-600" />} />
              <ul className="list-disc list-inside text-[15px] text-slate-800 space-y-2">
                <li><a className="text-violet-700 hover:text-violet-900 underline underline-offset-4" href={EXT.tours.biei.link} target="_blank" rel="noreferrer">{EXT.tours.biei.name}</a></li>
                <li><a className="text-violet-700 hover:text-violet-900 underline underline-offset-4" href={EXT.tours.otaru.link} target="_blank" rel="noreferrer">{EXT.tours.otaru.name}</a></li>
              </ul>
            </CornerIllus>
          </Card>
        </section>

        {/* Tips */}
        <section id="tips" className="scroll-mt-24">
          <Card className="border-emerald-100">
            <CornerIllus color="emerald" type="light">
              <SectionTitle title="팁" color="emerald" icon={<IconLight className="w-5 h-5 text-emerald-600" />} />
              <div className="grid sm:grid-cols-2 gap-3">
                <ul className="text-[15px] text-slate-800 space-y-2">
                  <li>JR 쾌속 에어포트: 공항 ↔ 삿포로역 약 37–40분</li>
                  <li>스스키노 이동은 지하철 난보쿠/도호/도자이선 환승 활용</li>
                  <li>눈·비 예보 시 여유 있는 이동시간 확보</li>
                </ul>
                <div className="text-[13px] text-slate-600 space-y-2">
                  <div><Pill>맛집 팁</Pill> 인기 매장은 오픈 시간대 방문 또는 미리 웨이팅</div>
                  <div><Pill>노미호다이</Pill> 이자카야 엔은 지점이 많아 가까운 지점으로</div>
                </div>
              </div>
            </CornerIllus>
          </Card>
        </section>

        <footer className="text-center text-xs text-gray-400 py-8 flex items-center justify-center gap-3">
          <span>© {new Date().getFullYear()} Sapporo Trip · Built for <b>paks_h</b></span>
          <InstaButton />
        </footer>
      </main>
    </div>
  )
}
