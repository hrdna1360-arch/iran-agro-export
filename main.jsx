import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpLeft, Globe2, Leaf, PackageCheck, MessageCircle, Menu, X, Sprout, Truck, ShieldCheck } from 'lucide-react';
import './style.css';

const copy = {
  fa: {
    dir:'rtl', nav:['خانه','محصولات','درباره ما','تماس با ما'], eyebrow:'از زمین‌های حاصلخیز ایران تا بازارهای جهانی',
    title:'طعم تازگی، کیفیت ایرانی', desc:'تأمین و عرضه محصولات کشاورزی تازه، خشکبار و محصولات منتخب ایرانی برای خریداران عمده و واردکنندگان در سراسر جهان.',
    products:'محصولات ما', productsSub:'برای مشاهده جزئیات و دریافت قیمت عمده با ما در ارتباط باشید.',
    about:'شریک تجاری شما در تأمین محصولات ایرانی', aboutText:'در Iran Agro Export تلاش می‌کنیم محصولات کشاورزی و غذایی ایران را با تمرکز بر کیفیت، انتخاب دقیق و ارتباط شفاف به بازارهای بین‌المللی معرفی کنیم.',
    contact:'برای همکاری و استعلام قیمت آماده‌ایم', contactText:'نوع محصول، مقدار موردنیاز و کشور مقصد را برای ما ارسال کنید تا درباره شرایط تأمین و ارسال گفت‌وگو کنیم.',
    button:'درخواست قیمت در واتساپ', explore:'مشاهده محصولات', wholesale:'فروش عمده و صادراتی', quality:'توجه به کیفیت محصول', global:'ارتباط با بازارهای بین‌المللی',
    items:[['سبزیجات تازه','محصولات تازه و منتخب کشاورزی، مناسب بازار عمده.','🥦'],['خشکبار و میوه خشک','انواع میوه خشک و خشکبار ایرانی با بسته‌بندی سفارشی.','🍑'],['خرما','خرمای ایرانی برای عرضه عمده و بازارهای صادراتی.','🌴'],['آجیل و مغزها','محصولات منتخب آجیل و مغزها برای خریداران عمده.','🥜']],
    footer:'© 2026 Iran Agro Export. تمامی حقوق محفوظ است.', name:'نام شما', email:'ایمیل یا شماره تماس', message:'محصول، مقدار و کشور مقصد را بنویسید', send:'ارسال درخواست'
  },
  en: {
    dir:'ltr', nav:['Home','Products','About','Contact'], eyebrow:'From Iran’s fertile lands to global markets',
    title:'Freshness you can trust. Iranian quality.', desc:'Sourcing and supplying fresh agricultural products, dried fruits and selected Iranian goods for wholesale buyers and importers worldwide.',
    products:'Our Products', productsSub:'Contact us for product details and wholesale quotations.',
    about:'Your sourcing partner for Iranian products', aboutText:'Iran Agro Export connects selected Iranian agricultural and food products with international markets through a focus on quality, careful sourcing and clear communication.',
    contact:'Let’s discuss your next order', contactText:'Tell us the product, required quantity and destination country. We’ll discuss sourcing and delivery options with you.',
    button:'Request a quote on WhatsApp', explore:'Explore products', wholesale:'Wholesale & export supply', quality:'Quality-focused sourcing', global:'International buyer support',
    items:[['Fresh Vegetables','Fresh, selected agricultural produce for wholesale markets.','🥦'],['Dried Fruits','A selection of Iranian dried fruits with packaging options.','🍑'],['Dates','Iranian dates for wholesale and export markets.','🌴'],['Nuts & Kernels','Selected nuts and kernels for wholesale buyers.','🥜']],
    footer:'© 2026 Iran Agro Export. All rights reserved.', name:'Your name', email:'Email or phone', message:'Product, quantity and destination country', send:'Send inquiry'
  },
  ar: {
    dir:'rtl', nav:['الرئيسية','المنتجات','من نحن','اتصل بنا'], eyebrow:'من الأراضي الخصبة في إيران إلى الأسواق العالمية',
    title:'ط freshness وجودة إيرانية تثق بها', desc:'توريد المنتجات الزراعية الطازجة والفواكه المجففة والمنتجات الإيرانية المختارة للمشترين بالجملة والمستوردين حول العالم.',
    products:'منتجاتنا', productsSub:'تواصل معنا للحصول على التفاصيل والأسعار الخاصة بالجملة.',
    about:'شريككم لتوريد المنتجات الإيرانية', aboutText:'تعمل Iran Agro Export على ربط المنتجات الزراعية والغذائية الإيرانية المختارة بالأسواق الدولية مع التركيز على الجودة والتوريد الدقيق والتواصل الواضح.',
    contact:'يسعدنا بحث فرص التعاون', contactText:'أرسلوا لنا نوع المنتج والكمية المطلوبة وبلد الوجهة لمناقشة التوريد وخيارات الشحن.',
    button:'طلب عرض سعر عبر واتساب', explore:'استكشف المنتجات', wholesale:'توريد بالجملة والتصدير', quality:'الاهتمام بجودة المنتجات', global:'التواصل مع الأسواق الدولية',
    items:[['خضروات طازجة','منتجات زراعية طازجة ومختارة لأسواق الجملة.','🥦'],['فواكه مجففة','تشكيلة من الفواكه المجففة الإيرانية.','🍑'],['التمر','تمور إيرانية للبيع بالجملة والتصدير.','🌴'],['المكسرات','مكسرات ومنتجات مختارة للمشترين بالجملة.','🥜']],
    footer:'© 2026 Iran Agro Export. جميع الحقوق محفوظة.', name:'الاسم', email:'البريد الإلكتروني أو الهاتف', message:'المنتج والكمية وبلد الوجهة', send:'إرسال الطلب'
  }
};

function App(){
  const [lang,setLang]=useState('en');
  const [menu,setMenu]=useState(false);
  const t=copy[lang];
  const whatsapp='989163425312'; // Replace with country code + number, digits only.
  const wa=`https://wa.me/${whatsapp}?text=${encodeURIComponent('Hello, I am interested in your products. Please send me a quotation.')}`;
  const goContact=()=>document.getElementById('contact')?.scrollIntoView({behavior:'smooth'});
  return <div dir={t.dir}>
    <header className="header"><a className="brand" href="#home"><span className="brandmark"><Sprout size={24}/></span><span>IRAN <b>AGRO</b> EXPORT<small>FROM IRAN TO THE WORLD</small></span></a>
      <button className="mobileMenu" onClick={()=>setMenu(!menu)} aria-label="Menu">{menu?<X/>:<Menu/>}</button>
      <nav className={menu?'open':''}>{t.nav.map((n,i)=><a key={n} href={['#home','#products','#about','#contact'][i]} onClick={()=>setMenu(false)}>{n}</a>)}</nav>
      <div className="languages"><Globe2 size={17}/>{['en','fa','ar'].map(x=><button className={lang===x?'active':''} onClick={()=>setLang(x)} key={x}>{x.toUpperCase()}</button>)}</div>
    </header>
    <main>
      <section className="hero" id="home"><div className="heroText"><div className="eyebrow"><Leaf size={16}/>{t.eyebrow}</div><h1>{t.title}</h1><p>{t.desc}</p><div className="actions"><a className="primary" href="#products">{t.explore}<ArrowUpLeft size={18}/></a><button className="secondary" onClick={goContact}>{t.button}</button></div><div className="trust"><span><PackageCheck/>{t.wholesale}</span><span><ShieldCheck/>{t.quality}</span></div></div>
        <div className="heroVisual"><div className="sun"></div><div className="produce">🥦 🍊 🫑<br/>🍇 🥜 🌴</div><div className="visualLabel"><span className="dot"></span> IRANIAN AGRICULTURE</div></div>
      </section>
      <section className="products section" id="products"><div className="sectionHead"><span className="kicker">OUR SELECTION</span><h2>{t.products}</h2><p>{t.productsSub}</p></div><div className="productGrid">{t.items.map((item,i)=><article className="product" key={item[0]}><div className={`productArt art${i}`}>{item[2]}</div><div className="productInfo"><span>0{i+1} / EXPORT CATEGORY</span><h3>{item[0]}</h3><p>{item[1]}</p><button onClick={goContact}>{t.button} <ArrowUpLeft size={16}/></button></div></article>)}</div></section>
      <section className="about section" id="about"><div className="aboutIcon"><Sprout size={54}/></div><div><span className="kicker">ABOUT IRAN AGRO EXPORT</span><h2>{t.about}</h2><p>{t.aboutText}</p><div className="aboutFeature"><span><Truck/>{t.global}</span></div></div></section>
      <section className="contact section" id="contact"><div><span className="kicker">LET’S CONNECT</span><h2>{t.contact}</h2><p>{t.contactText}</p><a className="primary" href={wa} target="_blank" rel="noreferrer"><MessageCircle size={18}/>{t.button}</a><p className="smallNote">WhatsApp: add your business number before publishing.</p></div><form onSubmit={e=>{e.preventDefault();const d=new FormData(e.currentTarget);const msg=`Name: ${d.get('name')}%0AContact: ${d.get('email')}%0AInquiry: ${d.get('message')}`;window.open(`https://wa.me/${whatsapp}?text=${msg}`,'_blank')}}><input name="name" placeholder={t.name} required/><input name="email" placeholder={t.email} required/><textarea name="message" placeholder={t.message} rows="4" required/><button className="primary" type="submit">{t.send}<ArrowUpLeft size={18}/></button></form></section>
    </main><footer><a className="brand footerBrand" href="#home"><span className="brandmark"><Sprout/></span><span>IRAN <b>AGRO</b> EXPORT</span></a><span>{t.footer}</span></footer>
  </div>
}
createRoot(document.getElementById('root')).render(<App/>);
