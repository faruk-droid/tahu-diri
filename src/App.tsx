import { useEffect, useRef, useState, type ReactNode } from 'react'

const assetPathPrefix = '/assets'
const icons = {
  instagram: '323df66f340001cd.svg', chat: '31fcc6b72fa1089f.svg', email: 'b6c60ba64cf18230.svg',
  bag: '694a8edff0b5f398.svg', badge: 'cac2fb3a093a4753.svg', arrow: '371c5f0e92cfdcc3.svg',
  back: '0d29ed305e574fbe.svg', addCart: '6a027e048a66f657.svg', divider: 'b6e4055e6961e343.svg',
  plus: 'bb3ce1218d55ebc8.svg', minus: 'b7bfac0c738e9fbf.svg',
  formBack: '86765b70e0ddeff9.svg', formChat: 'c68ce557d46b4fa0.svg', formCheck: 'c17e73bf13606160.svg',
  radio: '2202e0e5eafd5a3f.svg', paymentBack: 'af8ef2dc2c06bfd1.svg', paymentCheck: '488e47406992b584.svg',
  qris: '547971f012a81f49.svg', cash: 'e51bf34782361042.svg', qrArt: '2b535590d71123a7.svg',
}
const logo = '8b5fd6452ec0d79a.png'
const unitPrice = 4000
const rupiah = (value: number) => `Rp${value.toLocaleString('id-ID')}`
const products = [
  { id: 'usus-jamur-pedas', name: 'Usus Jamur Pedas', photo: '3a91d2606d3097cd.png', spot: '50% 50%',
    short: 'Kulit tahu tipis yang garing maksimal dengan isian usus yang lembut dan pedas nikmat.',
    preview: 'Garing dari tahu dan dikombinasikan lembutnya usus di dalamnya.',
    detail: 'sepotong tahu goreng renyah yang memiliki isian usus yang lembut dengan bumbu pedas yang pedas gurih nikmat yang dapat menggugah selera',
    highlight: 'Klasik Favorit Semua Umur' },
  { id: 'ayam-sambal-matah', name: 'Ayam Sambal Matah', photo: '43da152f776d7f7e.png', thumb: 'b54ac26dedd19ae3.png', spot: '50% 53%',
    short: 'Tahu krispi hangat dengan isian ayam suwir dengan sensasi pedas ala sambal matah.',
    preview: 'Sensasi gurih krispi dengan sensasi pedas sambal matah.',
    detail: 'sepotong tahu goreng renyah yang memiliki isian ayam suwir dengan bumbu sambal matah segar racikan dapur Tahu Diri. Perpaduan irisan bawang merah, serai wangi, cabai rawit merah, daun jeruk, dan perasan jeruk limau memberi sensasi pedas segar yang seimbang.',
    highlight: 'Paling Laris Minggu Ini' },
  { id: 'ayam-jamur-pedas', name: 'Ayam Jamur Pedas', photo: 'a528591976b4fe75.png', spot: '50% 50%',
    short: 'Tahu krispi hangat dengan isian ayam suwir dengan lembutnya usus yang gurih dan pedas',
    preview: 'Isian ayam dan jamur yang membuat tak berhenti memakannya.',
    detail: 'sepotong tahu goreng renyah yang memiliki isian ayam suwir dan usus dengan bumbu pedas yang asin dan gurih. perpaduan sempurna antara tekstur ayam dan lembutnya usus' },
] as const
type Product = (typeof products)[number]
type ProductId = Product['id']
type Page = 'home' | 'about' | 'menu' | 'cart' | 'checkout' | 'payment' | 'success' | ProductId
type Go = (page: Page) => void
type Fulfillment = 'delivery' | 'pickup'
type Method = 'cash' | 'qris'
type Receipt = { name: string; number: string; total: number; fulfillment: Fulfillment }
const homeFeatures = [
  ['638d2c56f57b1f2a.svg', 'Digoreng Dadakan', 'Setiap pesanan digoreng saat itu juga dengan minyak bersih agar kerenyahannya bertahan hingga sampai di tanganmu.'],
  ['f241e6130c63f5fc.svg', 'Ayam, Usus, Jamur', 'Menggunakan isian ayam, jamur, dan usus yang berkualitas dan dimasak dengan sepenuh hati.'],
  ['c0766037df3ab97a.svg', 'Bumbu Racik Asli', 'Dari sambal matah segar sampai jamur pedas gurih, semua diracik langsung di dapur kami setiap pagi.'],
]
const storyFeatures = [
  ['68123220c00df5ca.svg', 'Tanpa Pengawet', 'Tahu diproduksi setiap subuh dan langsung dihabiskan pada hari yang sama agar rasa kedelainya tetap manis alami.'],
  ['5ec984ae8fb9c4b8.svg', 'Renyah Tahan Lama', 'Teknik dua kali goreng dan kemasan berventilasi menjaga kulit tahu tetap krispi bahkan setelah perjalanan kurir.'],
  ['1d17e91c09185e1e.svg', 'Tiga Rasa Khas', 'Usus Jamur Pedas, Ayam Sambal Matah, dan Ayam Jamur Pedas—dirancang untuk pencinta camilan gurih pedas.'],
]

const shell = 'mx-auto w-full max-w-[1160px] px-5 sm:px-8'
const narrow = 'mx-auto w-full max-w-[880px] px-5 sm:px-8'
const panel = 'rounded-2xl border border-line bg-white'
const hSerif = 'font-serif-title text-[28px] leading-[1.18] tracking-[-0.4px]'
const hDisplay = 'font-display text-[32px] leading-[1.18] tracking-[-0.5px]'
const hSmall = 'font-card text-xl font-semibold leading-[1.3] [font-variation-settings:"opsz"_14,"wdth"_100]'
const hStrong = 'font-strong text-[28px] font-bold leading-[1.2] tracking-[-0.4px] [font-variation-settings:"opsz"_14,"wdth"_100]'
const eyebrow = 'font-label text-[13px] font-semibold tracking-[0.25px] text-spice'
const price = 'font-price text-xl font-semibold text-spice'
const control = 'inline-flex min-h-12 cursor-pointer items-center justify-center gap-2.5 rounded-full px-5 text-center font-label text-[15px] font-semibold leading-5 disabled:cursor-not-allowed disabled:opacity-55'
const fills = {
  dark: 'bg-cocoa text-white hover:bg-[#482d18]',
  light: 'border border-line bg-[#f0ede9] text-ink hover:bg-white',
  spice: 'bg-spice text-white hover:bg-[#793300]',
}

function Art({ file, className = '' }: { file: string; className?: string }) {
  return <img src={`${assetPathPrefix}/${file}`} alt="" className={`block shrink-0 ${className}`} />
}

function Photo({ file, alt, className = '', position = '50% 50%' }: { file: string; alt: string; className?: string; position?: string }) {
  const [failedFile, setFailedFile] = useState('')
  return <div className={`relative overflow-hidden bg-sand ${className}`}>
    {failedFile === file
      ? <span className="absolute inset-0 grid place-items-center p-2 text-center text-sm text-copy">{alt}</span>
      : <img src={`${assetPathPrefix}/${file}`} alt={alt} onError={() => setFailedFile(file)} className="absolute inset-0 size-full object-cover" style={{ objectPosition: position }} />}
  </div>
}

function Pill({ children, secondary = false }: { children: ReactNode; secondary?: boolean }) {
  return <span className={`inline-flex min-h-6 items-center rounded-full bg-[#ff7d43] px-3.5 text-xs tracking-[0.25px] text-[#552100] ${secondary ? 'font-tag-secondary font-semibold' : 'font-tag font-bold'}`}>{children}</span>
}

function Action({ to, go, children, tone = 'dark', className = '', type = 'button', onClick, disabled = false }: {
  to?: Page; go?: Go; children: ReactNode; tone?: keyof typeof fills; className?: string;
  type?: 'button' | 'submit'; onClick?: () => void; disabled?: boolean
}) {
  const style = `${control} ${fills[tone]} ${className}`
  return to && go
    ? <a href={`#${to}`} className={style} onClick={(event) => { if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) { event.preventDefault(); go(to) } }}>{children}</a>
    : <button type={type} disabled={disabled} className={style} onClick={onClick}>{children}</button>
}

function Logo({ go, payment = false }: { go: Go; payment?: boolean }) {
  return <a href="#home" aria-label="Tahu Diri — Home" className="inline-flex size-11 items-center" onClick={(event) => { event.preventDefault(); go('home') }}>
    <Photo file={payment ? 'd62086be18ad589f.png' : logo} alt="Tahu Diri" className="size-10 rounded-md" />
  </a>
}

function Header({ page, go, count }: { page: Page; go: Go; count: number }) {
  const checkout = page === 'checkout', payment = page === 'payment'
  if (checkout || payment) return <header className="border-b border-line bg-white">
    <div className={`${narrow} flex h-16 items-center justify-between`}>
      <Action to={checkout ? 'cart' : 'checkout'} go={go} className="!bg-transparent !px-0 !text-ink"><Art file={checkout ? icons.formBack : icons.paymentBack} />{checkout ? 'Keranjang' : 'Checkout'}</Action>
      <Logo go={go} payment={payment} />
    </div>
  </header>
  const active = page === 'home' || page === 'about' ? page : 'menu'
  return <header className="bg-white">
    <div className={`${shell} flex h-16 items-center justify-between`}>
      <Logo go={go} />
      <a href="#cart" aria-label={`Keranjang belanja, ${count} item`} onClick={(event) => { event.preventDefault(); go('cart') }} className="relative grid size-11 place-items-center rounded-md">
        <Art file={icons.bag} />
        {count > 0 && <span className="absolute right-0.5 top-0.5 grid min-h-[17px] min-w-[17px] place-items-center rounded-full bg-[#ff1616] px-0.5 font-label text-xs leading-none text-black"><Art file={icons.badge} className="absolute" /><span className="relative">{count}</span></span>}
      </a>
    </div>
    <nav className="border-t border-line bg-sand" aria-label="Navigasi utama">
      <div className={`${shell} flex items-center justify-between gap-1`}>
        {([['home', 'Home'], ['about', 'About'], ['menu', 'Menu']] as const).map(([to, label]) => <a key={to} href={`#${to}`} aria-current={active === to ? 'page' : undefined} onClick={(event) => { event.preventDefault(); go(to) }} className={`inline-flex min-h-11 items-center font-label text-[13px] font-semibold tracking-[0.25px] hover:text-spice ${active === to ? 'text-spice' : 'text-black'}`}>{label}</a>)}
        <a href="#contact" onClick={(event) => { event.preventDefault(); document.getElementById('contact')?.focus({ preventScroll: true }); document.getElementById('contact')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' }) }} className="inline-flex min-h-11 items-center font-label text-[13px] font-semibold tracking-[0.25px] hover:text-spice">Contact</a>
      </div>
    </nav>
  </header>
}

function Footer({ go }: { go: Go }) {
  const contacts = [[icons.instagram, '@tahudiri.id', 'https://www.instagram.com/tahudiri.id/'], [icons.chat, '0812-8890-4510', 'tel:+6281288904510'], [icons.email, 'halo@tahudiri.id', 'mailto:halo@tahudiri.id']]
  return <footer id="contact" tabIndex={-1} className="border-t border-line bg-gold text-copy">
    <div className={`${shell} py-8 sm:flex sm:items-start sm:justify-between sm:gap-10`}>
      <div><Logo go={go} /><p className="mt-3 max-w-[42ch] text-sm leading-5">Renyah di luar, tahu diri di dalam — camilan tahu Nusantara hangat setiap hari. Jl. Rungkut Madya, Gunung Anyar, Kec. Gunung Anyar, Kota Surabaya, Jawa Timur.</p></div>
      <address className="mt-4 not-italic sm:mt-0">
        {contacts.map(([icon, label, href]) => <a key={label} href={href} className="flex min-h-11 items-center gap-3 text-sm hover:underline"><span className="grid w-5 place-items-center"><Art file={icon} /></span>{label}</a>)}
      </address>
    </div>
  </footer>
}

function ProductCard({ product, go, variant = 'menu' }: { product: Product; go: Go; variant?: 'menu' | 'preview' | 'best' }) {
  const best = variant === 'best'
  return <article className={`${panel} flex min-w-0 flex-col p-5`}>
    <Photo file={variant === 'menu' && product.id === 'ayam-jamur-pedas' ? products[0].photo : product.photo} alt={product.name} position={product.spot} className="aspect-[308/192] w-full rounded-xl" />
    <div className={`mt-4 ${best ? 'flex flex-wrap items-start justify-between gap-x-3' : ''}`}>
      <div><h3 className={`${hSmall} ${variant === 'menu' ? '!text-2xl' : ''}`}>{product.name}</h3>
      {best && 'highlight' in product && <p className="mt-0.5 text-sm text-spice">{product.highlight}</p>}</div>
      {best && <span className={`${price} text-cocoa`}>{rupiah(unitPrice)}</span>}
    </div>
    <p className="mt-1 flex-1 text-sm leading-5 text-copy">{variant === 'preview' ? product.preview : product.short}</p>
    {best ? <Action to={product.id} go={go} className="mt-4 w-full !min-h-11 !text-[13px]">Pesan Varian Ini</Action>
      : <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
        <span className={price}>{rupiah(unitPrice)}</span><Action to={product.id} go={go} className="!min-h-11 !text-[13px]">Lihat Detail</Action>
      </div>}
  </article>
}

function Features({ items }: { items: string[][] }) {
  return <div className="grid gap-5 md:grid-cols-3">{items.map(([icon, title, description]) =>
    <article className={`${panel} p-5`} key={title}>
      <span className="grid size-10 place-items-center rounded-full bg-[#ffdbcb]"><Art file={icon} /></span>
      <h3 className={`${hSmall} mt-2`}>{title}</h3>
      <p className="mt-2 text-sm leading-5 text-copy">{description}</p>
    </article>)}</div>
}

function Home({ go }: { go: Go }) {
  return <div className={`${shell} pb-12`}>
    <section className="grid gap-6 pt-8 pb-10 md:grid-cols-[0.8fr_1.2fr] md:items-center md:gap-x-12 md:gap-y-6 md:py-14">
      <div className="md:self-end">
        <Pill>Camilan Tahu Nusantara</Pill>
        <h1 className={`${hDisplay} mt-4 md:text-[clamp(32px,4vw,54px)]`}>Renyah di Luar,<br />Tahu Diri di Dalam</h1>
        <p className="mt-4 max-w-[39ch] font-intro text-base leading-6 text-copy">Tahu pilihan yang digoreng dadakan sampai keemasan, lalu dibalut bumbu racik Nusantara. Teman setia kerja, nongkrong, dan lembur.</p>
      </div>
      <div className="rounded-2xl bg-white px-5 py-7 md:col-start-2 md:row-span-2 md:row-start-1">
        <Photo file={products[1].photo} alt={products[1].name} position={products[1].spot} className="aspect-[310/184] w-full rounded-md" />
      </div>
      <div className="grid gap-3 md:flex md:flex-wrap md:self-start"><Action to="menu" go={go}>Pesan Sekarang</Action><Action to="about" go={go} tone="light">Kenali Tahu Diri</Action></div>
    </section>
    <section className="pb-8">
      <p className={eyebrow}>Favorit Pelanggan</p>
      <h2 className={`${hSerif} mt-1`}>Best Seller Tahu Diri</h2>
      <p className="mt-1 text-sm text-copy">Dua varian yang paling cepat habis setiap sore.</p>
      <div className="mt-5 grid gap-5 md:grid-cols-2">{[products[1], products[0]].map(product => <ProductCard key={product.id} product={product} go={go} variant="best" />)}</div>
    </section>
    <span className="block overflow-hidden"><Art file={icons.divider} /></span>
    <section className="py-8">
      <Pill secondary>Our Menu</Pill>
      <h2 className={`${hSerif} mt-3`}>Tiga Varian<br className="md:hidden" /> Tahu Diri</h2>
      <div className="mt-5 grid gap-5 md:grid-cols-3">{products.map(product => <ProductCard key={product.id} product={product} go={go} variant="preview" />)}</div>
    </section>
    <section className="pt-5">
      <p className={eyebrow}>Why Tahu Diri</p>
      <h2 className={`${hSerif} mt-1 mb-5`}>Kenapa Camilan<br className="md:hidden" /> Kami Selalu Dicari?</h2>
      <Features items={homeFeatures} />
    </section>
    <section className="mt-9 rounded-2xl bg-cocoa p-6 text-white md:flex md:items-center md:justify-between md:gap-10 md:p-8">
      <div><h2 className={hStrong}>Siap Coba<br className="md:hidden" /> Renyahnya Tahu Diri?</h2>
      <p className="mt-3 max-w-[42ch] text-base leading-6 text-[#fedcc5]">Pesan sekarang untuk dikirim hangat ke rumah atau ambil di outlet tanpa antre.</p></div>
      <Action to="menu" go={go} tone="spice" className="mt-4 w-full md:mt-0 md:w-auto md:shrink-0">Pesan Sekarang <Art file={icons.arrow} /></Action>
    </section>
  </div>
}

function Story({ go }: { go: Go }) {
  return <div className={`${shell} space-y-9 py-8`}>
    <section className="grid items-center gap-4 md:grid-cols-2 md:gap-10">
      <div><Pill>Our Story</Pill><h1 className={`${hDisplay} mt-3`}>Sekali Coba<br />Mau Lagi</h1>
        <p className="mt-3 text-base leading-6 text-copy">Berawal dari tugas projek di salah satu matkul pada semester 5 , Tahu Diri lahir dari satu pertanyaan sederhana: kenapa camilan tahu pinggir jalan tidak bisa tampil rapi, konsisten renyahnya, dan punya rasa yang bikin kangen?</p>
        <p className="mt-2 text-sm leading-5 text-copy">Kami memilih tahu pong kedelai lokal dengan kadar air pas, menggorengnya dalam suhu terkontrol, lalu memadukannya dengan bumbu segar Nusantara. Nama "Tahu Diri" adalah pengingat kami untuk selalu jujur pada kualitas bahan dan porsi yang memuaskan.</p>
      </div>
      <div className={`${panel} !bg-sand p-5 pb-7`}><Photo file={products[0].photo} alt={products[0].name} className="aspect-[308/192] w-full rounded-xl" /></div>
    </section>
    <section><p className={eyebrow}>Keunggulan Produk</p><h2 className={`${hSerif} mb-5`}>Standar Dapur Tahu Diri</h2><Features items={storyFeatures} /></section>
    <section className="rounded-2xl border border-line bg-cocoa p-6 text-center text-white">
      <p className="font-tagline text-[13px] tracking-[0.25px] text-[#ff8b3c]">Tagline Tahu Diri</p>
      <blockquote className={`${hStrong} mx-auto mt-4 max-w-[22ch]`}>"Renyah di Luar, Tahu Diri di Dalam — Camilan Jujur untuk Setiap Momen."</blockquote>
      <Action to="menu" go={go} className="mt-4">Jelajahi Menu Kami</Action>
    </section>
  </div>
}

function Menu({ go }: { go: Go }) {
  return <section className={`${shell} pt-6 pb-8`}>
    <Pill>Our MENU</Pill><h1 className={`${hDisplay} mt-2`}>Pilih Varian<br className="md:hidden" /> Favoritmu</h1>
    <p className="text-base leading-6 text-copy">Semua varian disajikan hangat dengan kulit tahu krispi dan isian bumbu pilihan.</p>
    <div className="mt-3 grid gap-5 md:mt-6 md:grid-cols-3">{products.map(product => <ProductCard key={product.id} product={product} go={go} />)}</div>
  </section>
}

function Detail({ product, go, add }: { product: Product; go: Go; add: () => void }) {
  const sambal = product.id === 'ayam-sambal-matah'
  return <div className={`${shell} pt-4 pb-8`}>
    <Action to="menu" go={go} className="mb-3 !bg-transparent !px-0 !text-[13px] !text-copy"><Art file={icons.back} /> Kembali ke Our Menu</Action>
    <article className="grid items-start gap-7 md:grid-cols-2 md:gap-10">
      <div className={`${panel} !bg-sand p-5`}><Photo file={product.photo} alt={product.name} position={product.spot} className="aspect-[308/192] w-full rounded-xl" /></div>
      <div>
        {'highlight' in product && <span className="inline-flex min-h-6 items-center rounded-full bg-[#ffdbcb] px-3.5 font-medium-face text-xs font-medium tracking-[0.25px] text-[#552100]">Best Seller</span>}
        <h1 className={`${sambal ? hSerif : hStrong} ${'highlight' in product ? 'mt-2' : ''}`}>{product.name}</h1>
        <p className="mt-1 font-price-bold text-[32px] font-bold tracking-[-0.5px] text-spice">{sambal ? 'Rp 4000' : rupiah(unitPrice)}</p>
        <p className={`${product.id === 'usus-jamur-pedas' ? 'mt-8' : 'mt-3'} text-base leading-6 text-copy`}>{product.detail}</p>
        <div className="mt-5 rounded-2xl border border-line bg-[#ffa000] p-4">
          <h2 className="font-label text-[13px] font-semibold tracking-[0.25px]">Detail Porsi</h2>
          <p className="mt-2 text-sm">Isi 1 potong tahu krispi per paperbox</p>
        </div>
        <Action onClick={add} tone="spice" className="mt-6 min-h-14 w-full"><Art file={icons.addCart} /> Tambah ke Keranjang</Action>
      </div>
    </article>
  </div>
}

function Total({ value }: { value: number }) {
  return <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
    <span className={`${hSmall} !text-[15px]`}>Total Pembayaran</span><strong className={`${price} !text-2xl`}>{rupiah(value)}</strong>
  </div>
}

function Cart({ go, items, count, total, update }: { go: Go; items: { product: Product; quantity: number }[]; count: number; total: number; update: (id: ProductId, delta: number) => void }) {
  return <section className={`${shell} py-7 pb-10`}>
    <p className={eyebrow}>Shopping Cart</p><h1 className={`${hSerif} mt-1`}>Keranjang Belanja</h1>
    <div className="mt-4 grid items-start gap-4 md:grid-cols-[1.2fr_0.8fr] md:gap-6">
      <div className="grid gap-3">
        {!items.length && <p className={`${panel} p-5 text-copy`}>Keranjang masih kosong. Pilih varian favoritmu dari menu.</p>}
        {items.map(({ product, quantity }) => <article key={product.id} className={`${panel} p-4`}>
          <div className="flex items-center gap-3">
            <Photo file={'thumb' in product ? product.thumb : product.photo} alt={product.name} className="size-16 shrink-0 rounded-xl" />
            <div><h2 className={`${hSmall} !text-[15px]`}>{product.name}</h2><p className="mt-0.5 font-price-medium text-sm font-medium text-copy">{rupiah(unitPrice)} / box</p></div>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
            <div className="flex items-center rounded-full border border-line">
              <button type="button" aria-label={`Kurangi ${product.name}`} onClick={() => update(product.id, -1)} className="grid size-11 cursor-pointer place-items-center rounded-full"><Art file={icons.minus} /></button>
              <output aria-label={`Jumlah ${product.name}`} className="min-w-5 text-center font-price-medium text-sm font-medium">{quantity}</output>
              <button type="button" aria-label={`Tambah ${product.name}`} onClick={() => update(product.id, 1)} className="grid size-11 cursor-pointer place-items-center rounded-full"><Art file={icons.plus} /></button>
            </div>
            <div className="text-right"><p className="font-medium-face text-xs font-medium text-copy">Subtotal</p><p className={`${price} !text-[15px]`}>{rupiah(quantity * unitPrice)}</p></div>
          </div>
        </article>)}
      </div>
      <aside className={`${panel} !bg-sand p-5`}>
        <h2 className={hSmall}>Ringkasan Belanja</h2>
        <dl className="my-4 space-y-2 text-sm"><div className="flex justify-between gap-2"><dt className="text-copy">Subtotal produk ({count})</dt><dd className="font-price-medium">{rupiah(total)}</dd></div><div className="flex justify-between gap-2"><dt className="text-copy">Biaya Kemasan</dt><dd className="font-price-medium text-[#2d6a4f]">Gratis</dd></div></dl>
        <Total value={total} />
        <Action onClick={() => go('checkout')} disabled={!count} className="mt-4 w-full">Lanjut ke Checkout <Art file={icons.arrow} /></Action>
        <Action to="menu" go={go} tone="light" className="mt-3 w-full !min-h-11 !text-[13px]">Tambah Menu Lain</Action>
      </aside>
    </div>
  </section>
}

const fieldLabel = 'font-label text-[13px] font-semibold tracking-[0.25px]'
const fieldInput = 'mt-1 block min-h-12 w-full rounded-xl border border-line bg-paper px-4 py-3 font-body text-base font-normal leading-6'
function RadioMark({ checked }: { checked: boolean }) {
  return <span aria-hidden="true" className={`grid size-[18px] shrink-0 place-items-center rounded-full border ${checked ? 'border-cocoa bg-cocoa' : 'border-[#778395] bg-white'}`}>{checked && <Art file={icons.radio} />}</span>
}

type Buyer = { name: string; phone: string; address: string; note: string }
const initialBuyer: Buyer = { name: 'Raka Pratama', phone: '0812-3456-7890', address: 'Jl. Rungkut Asri Barat No. 14, Gunung Anyar, Surabaya', note: 'Sambal matah dipisah, ekstra cabai rawit hijau' }
const fulfillmentOptions = [['delivery', 'Kirim ke Alamat', 'Diantar kurir instan (30-45 menit)'], ['pickup', 'Ambil di Outlet', 'Siap 15 menit di Rungkut Madya, Surabaya']] as const

function Checkout({ go, quantities, total, buyer, setBuyer, fulfillment, setFulfillment }: {
  go: Go; quantities: Partial<Record<ProductId, number>>; total: number; buyer: Buyer; setBuyer: (value: Buyer) => void; fulfillment: Fulfillment; setFulfillment: (value: Fulfillment) => void
}) {
  const edit = (key: keyof Buyer, value: string) => setBuyer({ ...buyer, [key]: value })
  return <div className={`${narrow} py-8`}>
    <p className={eyebrow}>Checkout</p><h1 className={`${hSerif} mt-1`}>Data Pembeli &amp;<br className="md:hidden" /> Detail Pesanan</h1>
    <form className="mt-6 grid items-start gap-5 md:grid-cols-[1.15fr_0.85fr]" onSubmit={(event) => { event.preventDefault(); go('payment') }}>
      <section className={`${panel} grid gap-5 p-5`}>
        <h2 className={hSmall}>Informasi Penerima</h2>
        <label className={fieldLabel}>Nama Lengkap<input className={fieldInput} autoComplete="name" required pattern=".*\S.*" value={buyer.name} onChange={event => edit('name', event.target.value)} /></label>
        <label className={fieldLabel}>No. WhatsApp
          <span className="relative block"><Art file={icons.formChat} className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2" /><input className={`${fieldInput} pl-12`} type="tel" autoComplete="tel" required pattern="\+?[0-9][0-9 .\-]{7,22}" value={buyer.phone} onChange={event => edit('phone', event.target.value)} /></span>
          <span className="mt-1 block font-body text-sm font-normal tracking-normal text-copy">Konfirmasi pesanan dikirim ke WhatsApp ini.</span>
        </label>
        <fieldset className="grid min-w-0 gap-3">
          <legend className={`${fieldLabel} mb-2`}>Opsi Pengambilan</legend>
          {fulfillmentOptions.map(([value, title, text]) => <label key={value} className={`relative flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 focus-within:outline-2 focus-within:outline-offset-2 ${fulfillment === value ? 'border-spice bg-blush text-[#552100]' : 'border-line bg-sand'}`}>
            <input type="radio" name="fulfillment" checked={fulfillment === value} onChange={() => setFulfillment(value)} className="sr-only" />
            <RadioMark checked={fulfillment === value} /><span><strong className={fieldLabel}>{title}</strong><span className="block text-sm leading-5">{text}</span></span>
          </label>)}
        </fieldset>
        {fulfillment === 'delivery' && <label className={fieldLabel}>Alamat Lengkap<textarea className={`${fieldInput} min-h-24 resize-y`} required autoComplete="street-address" value={buyer.address} onChange={event => edit('address', event.target.value)} /></label>}
        <label className={fieldLabel}>Catatan Pesanan<input className={fieldInput} value={buyer.note} onChange={event => edit('note', event.target.value)} /></label>
      </section>
      <aside className="rounded-2xl border border-line bg-gold p-5">
        <h2 className={hSmall}>Ringkasan Pesanan</h2>
        <ul className="mt-4 space-y-4 pb-3">{[products[0], products[2], products[1]].map(product => {
          const quantity = quantities[product.id] ?? 0
          return <li key={product.id} className="flex items-start justify-between gap-2 text-sm"><div><p className={fieldLabel}>{quantity} x {product.name}</p><p className="text-copy">@ {rupiah(unitPrice)}</p></div><span className="font-price-medium">{rupiah(quantity * unitPrice)}</span></li>
        })}</ul>
        <Total value={total} />
        <Action type="submit" className="mt-4 min-h-14 w-full">Buat Pesanan <Art file={icons.formCheck} /></Action>
      </aside>
    </form>
  </div>
}

function Payment({ method, setMethod, total, confirm }: { method: Method; setMethod: (value: Method) => void; total: number; confirm: () => void }) {
  return <section className={`${narrow} py-8 pb-12`}>
    <p className={eyebrow}>Metode Pembayaran</p><h1 className={`${hStrong} mt-1`}>Pilih Cara Pembayaran</h1>
    <div className="mt-6 grid items-start gap-5 md:grid-cols-[1.15fr_0.85fr]">
      <fieldset className="grid min-w-0 gap-5"><legend className="sr-only">Pilih Cara Pembayaran</legend>
        {(['qris', 'cash'] as const).map(value => {
          const selected = method === value, qris = value === 'qris'
          return <div key={value} className={`rounded-2xl border ${selected ? 'border-spice bg-blush text-[#552100]' : 'border-line bg-white'}`}>
            <label className="relative flex min-h-[106px] cursor-pointer items-center gap-3 rounded-2xl p-5 focus-within:outline-2 focus-within:outline-offset-2">
              <input type="radio" name="payment" checked={selected} onChange={() => setMethod(value)} className="sr-only" /><RadioMark checked={selected} />
              <span className={`grid size-10 shrink-0 place-items-center rounded-full ${selected ? 'bg-white' : 'bg-[#f0ede9]'}`}><Art file={qris ? icons.qris : icons.cash} /></span>
              <span className="min-w-0 flex-1"><strong className={hSmall}>{qris ? 'QRIS' : 'Cash (Bayar Tunai)'}</strong><span className={`block text-sm leading-5 ${selected ? '' : 'text-copy'}`}>{qris ? 'GoPay, OVO, DANA, m-Banking' : selected ? 'Bayar saat pesanan tiba atau di outlet' : 'Bayar langsung saat pesanan tiba atau di outlet'}</span></span>
              {(qris || selected) && <span className={`shrink-0 rounded-full px-2.5 py-1 font-medium-face text-xs font-medium ${selected ? 'bg-cocoa text-white' : 'bg-[#f0ede9] text-copy'}`}>{qris ? 'Instan' : 'Dipilih'}</span>}
            </label>
            {selected && <div className={`mx-5 mb-5 rounded-xl border border-line bg-white p-4 text-sm leading-5 text-copy ${qris ? 'text-center' : ''}`}>
              {qris ? <><span className="mx-auto mb-3 grid size-32 place-items-center rounded-xl border border-line bg-sand" role="img" aria-label="Ilustrasi QRIS, bukan kode pembayaran"><Art file={icons.qrArt} /></span><strong className={`${fieldLabel} text-ink`}>Merchant: Tahu Diri Surabaya</strong><p className="mt-2">Kode QRIS ini hanya untuk simulasi dan tidak dapat digunakan untuk membayar.</p></>
                : <><strong className={`${fieldLabel} text-ink`}>Instruksi Pembayaran Tunai</strong><p className="mt-1">Siapkan uang pas sebesar <strong className="text-ink">{rupiah(total)}</strong> saat menerima pesanan dari kurir atau di kasir outlet.</p></>}
            </div>}
          </div>
        })}
      </fieldset>
      <aside className="rounded-2xl border border-line bg-gold p-5">
        {method === 'cash' && <div className="mb-4 flex items-center justify-between gap-2 text-sm"><span className="text-copy">Metode Dipilih</span><strong className={fieldLabel}>Cash (Tunai)</strong></div>}
        <Total value={total} />
        <Action onClick={confirm} className="mt-4 min-h-14 w-full">{method === 'cash' ? 'Konfirmasi Pembayaran Tunai' : 'Konfirmasi Pembayaran'} <Art file={icons.paymentCheck} /></Action>
        <p className="mt-3 text-sm text-cocoa">Simulasi: tidak ada pembayaran atau pesanan sungguhan.</p>
      </aside>
    </div>
  </section>
}

function ReceiptCard({ receipt, go, isDialog }: { receipt: Receipt; go: Go; isDialog?: boolean }) {
  return <div className={`${panel} rounded-3xl p-6 text-center`}>
    <span aria-hidden="true" className="mx-auto mb-5 grid size-14 place-items-center rounded-full bg-[#d3f1d9]"><span className="grid size-[29px] place-items-center rounded-full bg-[#194333] text-xl font-bold text-[#d3f1d9]">✓</span></span>
    <span className="rounded-full bg-[#d3f1d9] px-3.5 py-1 font-medium-face text-xs font-medium text-[#194333]">Transaksi Selesai</span>
    <h1 id="receipt-title" className={`${hStrong} mt-3`}>Pesanan<br />Berhasil Dibuat!</h1>
    <p className="mt-3 text-sm leading-5 text-copy">Terima kasih, {receipt.name}. Detail pesanan simulasi Tahu Diri kamu tersedia di bawah. Tidak ada pesan WhatsApp yang dikirim.</p>
    <dl className={`my-5 space-y-2 rounded-2xl border border-line p-4 text-left text-sm ${isDialog ? 'bg-gold' : 'bg-sand'}`}>
      <div className="flex flex-wrap justify-between gap-1"><dt>Nomor Pesanan</dt><dd className="font-price-medium">{receipt.number}</dd></div>
      <div className="flex flex-wrap justify-between gap-1"><dt>{receipt.fulfillment === 'delivery' ? 'Estimasi Pengiriman' : 'Estimasi Pengambilan'}</dt><dd className={fieldLabel}>{receipt.fulfillment === 'delivery' ? '30–45 menit' : '15 menit'}</dd></div>
      <div className="flex flex-wrap justify-between gap-1 border-t border-line pt-2"><dt className={`${hSmall} !text-[15px]`}>Total Pembayaran</dt><dd className={`${price} !text-[15px]`}>{rupiah(receipt.total)}</dd></div>
    </dl>
    <div className="grid gap-3"><Action to="home" go={go}>Kembali ke Home</Action><Action to="menu" go={go} tone="light">Pesan Lagi</Action></div>
  </div>
}

function SuccessDialog({ receipt, go, close }: { receipt: Receipt; go: Go; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    dialog.current?.showModal()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous }
  }, [])
  return <dialog ref={dialog} aria-labelledby="receipt-title" onCancel={(event) => { event.preventDefault(); close() }} onClick={(event) => { if (event.target === event.currentTarget) close() }} className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[350px] overflow-auto rounded-3xl bg-transparent text-ink backdrop:bg-[#1c1716]/70">
    <ReceiptCard receipt={receipt} go={go} isDialog />
  </dialog>
}

const pages: Page[] = ['home', 'about', 'menu', 'cart', 'checkout', 'payment', 'success', ...products.map(product => product.id)]
function currentPage(): Page {
  const hash = window.location.hash.slice(1) as Page
  return pages.includes(hash) ? hash : 'home'
}

export default function App() {
  const [route, setRoute] = useState(currentPage)
  const [animation, setAnimation] = useState('')
  const [quantities, setQuantities] = useState<Partial<Record<ProductId, number>>>({})
  const [buyer, setBuyer] = useState<Buyer>(initialBuyer)
  const [fulfillment, setFulfillment] = useState<Fulfillment>('delivery')
  const [method, setMethod] = useState<Method>('cash')
  const [receipt, setReceipt] = useState<Receipt | null>(null)
  const [modal, setModal] = useState(false)
  const main = useRef<HTMLElement>(null)
  const didNavigate = useRef(false)
  const items = products.map(product => ({ product, quantity: quantities[product.id] ?? 0 })).filter(item => item.quantity > 0)
  const count = items.reduce((sum, item) => sum + item.quantity, 0)
  const total = count * unitPrice
  const page = route === 'success' && !receipt ? 'home' : (route === 'checkout' || route === 'payment') && !count && !modal ? 'cart' : route
  const product = products.find(item => item.id === page)

  useEffect(() => {
    document.documentElement.lang = 'id'
    document.title = 'Tahu Diri — Camilan Tahu Nusantara'
    function restore() { didNavigate.current = true; setAnimation(''); setModal(false); setRoute(currentPage()) }
    window.addEventListener('popstate', restore)
    window.addEventListener('hashchange', restore)
    return () => { window.removeEventListener('popstate', restore); window.removeEventListener('hashchange', restore) }
  }, [])
  useEffect(() => {
    if (didNavigate.current) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      main.current?.focus({ preventScroll: true })
    }
  }, [route])

  const go: Go = next => {
    const fade = (page === 'menu' && next === 'home') ? 'animate-dissolve-slow'
      : modal && next === 'home' ? 'animate-dissolve-dialog'
      : (next === 'about' && (page === 'home' || page === 'menu')) || (page === 'about' && (next === 'menu' || next === 'home')) ? 'animate-dissolve' : ''
    if (modal) { setQuantities({}); setBuyer(initialBuyer); setFulfillment('delivery'); setMethod('cash') }
    setModal(false)
    setAnimation(fade)
    if (next === route) { window.scrollTo({ top: 0, behavior: 'instant' }); return }
    didNavigate.current = true
    window.history.pushState(null, '', `#${next}`)
    setRoute(next)
  }
  const update = (id: ProductId, delta: number) => setQuantities(previous => ({ ...previous, [id]: Math.max(0, (previous[id] ?? 0) + delta) }))
  const confirm = () => {
    if (!count) return
    const date = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Jakarta' }).format(new Date()).replaceAll('-', '')
    setReceipt({ name: buyer.name.trim(), fulfillment, total, number: `#TD-${date}` })
    setModal(true)
  }
  const showReceipt = () => go('success')

  if (page === 'success' && receipt) return <main ref={main} tabIndex={-1} className="grid min-h-dvh place-items-center bg-paper px-5 py-8"><div className="w-full max-w-[350px]"><ReceiptCard receipt={receipt} go={go} /></div></main>
  const storefront = page !== 'checkout' && page !== 'payment'
  return <div className="flex min-h-dvh flex-col bg-peach text-ink">
    <Header page={page} go={go} count={count} />
    <main ref={main} tabIndex={-1} className="flex-1 outline-none">
      <div key={page} className={animation}>
        {page === 'home' && <Home go={go} />}
        {page === 'about' && <Story go={go} />}
        {page === 'menu' && <Menu go={go} />}
        {product && <Detail product={product} go={go} add={() => { update(product.id, 1); go('cart') }} />}
        {page === 'cart' && <Cart go={go} items={items} count={count} total={total} update={update} />}
        {page === 'checkout' && <Checkout go={go} quantities={quantities} total={total} buyer={buyer} setBuyer={setBuyer} fulfillment={fulfillment} setFulfillment={setFulfillment} />}
        {page === 'payment' && <Payment method={method} setMethod={setMethod} total={total} confirm={confirm} />}
      </div>
    </main>
    {storefront && <Footer go={go} />}
    {modal && receipt && <SuccessDialog receipt={receipt} go={go} close={showReceipt} />}
  </div>
}
