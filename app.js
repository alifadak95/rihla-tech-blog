const articles = [
  {id:'cinque-terre',category:'travel',label:'السفر',title:'خمسة أيام على ساحل ليغوريا: خطة هادئة لقرى سينك تيرّي',date:'١٢ يونيو ٢٠٢٥',read:'٦ دقائق',image:'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?auto=format&fit=crop&w=1000&q=85',alt:'قرية ساحلية إيطالية ملوّنة',excerpt:'كيف تستمتع بالقرى الخمس من دون سباق مع الوقت؟ برنامج مرن، وملاحظات تساعدك تختار قاعدتك.',lead:'سينك تيرّي أجمل لما تعطيها وقتها. بدل ما تحاول تزور كل زاوية في يوم واحد، خلّ لكل قرية مساحة صغيرة في جدولك واترك وقتًا للجلوس على البحر.',body:['ابدأ من لا سبيتسيا؛ الوصول إليها بالقطار سهل، ومنها تنطلق القطارات المحلية بين القرى. شراء بطاقة القطار اليومية قد يكون أوفر إذا كنت تخطط للتنقّل أكثر من مرة، لكن راجع الأسعار والمواعيد الرسمية قبل السفر.','قسّم الزيارة على يومين أو ثلاثة: مونتيروسو للشاطئ، فيرنازا للميناء الصغير، ومانارولا للغروب. المسارات الساحلية قد تُغلق بسبب الطقس أو الصيانة، فافحص حالة الطريق في اليوم نفسه ولا تجعل المشي الخيار الوحيد.','احمل ماءً وحذاءً مريحًا، واحجز الإقامة مبكرًا في الموسم المزدحم. وإذا أردت صورًا هادئة، جرّب الصباح الباكر؛ الضوء ألطف والشوارع أقل ازدحامًا.']},
  {id:'maps-offline',category:'apps',label:'تطبيقات',title:'خرائط بلا إنترنت: كيف تجهّز هاتفك قبل ما تنقطع الشبكة؟',date:'٨ يونيو ٢٠٢٥',read:'٤ دقائق',image:'https://images.unsplash.com/photo-1524666041070-9d87656c25bb?auto=format&fit=crop&w=1000&q=85',alt:'خريطة ورقية ومسار سفر',excerpt:'إعداد بسيط قبل الرحلة يخليك توصل حتى لو كانت التغطية ضعيفة، مع خيارات رسمية وآمنة.',lead:'الخرائط غير المتصلة بالإنترنت واحدة من أسهل الطرق لتخفيف توتر الطريق. التحضير يحتاج دقائق، لكن الفرق يظهر عندما تضعف الشبكة.',body:['نزّل خريطة المنطقة من تطبيق خرائط موثوق ورسمي وأنت متصل بالواي فاي. تأكد أن مساحة التخزين كافية وأن الخريطة تشمل الوجهات والطرق بينهما، لا مركز المدينة فقط.','جرّب فتح الخريطة بعد إيقاف الاتصال قبل أن تغادر. بعض الخدمات تتيح حفظ مناطق محددة، بينما تختلف تفاصيل الملاحة غير المتصلة حسب التطبيق والبلد؛ راجع صفحة المساعدة الرسمية للتطبيق الذي تستخدمه.','احتفظ بعنوان السكن مكتوبًا ولقطة شاشة للتأكيدات المهمة. ولا تعتمد على أي نسخة معدّلة أو ملف مجهول يدّعي توفير مزايا إضافية؛ نزّل التطبيقات من المتاجر الرسمية لحماية بياناتك.']},
  {id:'phone-photo',category:'photo',label:'التصوير',title:'صور سفر أجمل بهاتفك: خمس حيل بسيطة تصنع فرقًا',date:'٣ يونيو ٢٠٢٥',read:'٥ دقائق',image:'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85',alt:'منظر طبيعي جبلي ينعكس على بحيرة',excerpt:'ما تحتاج كاميرا احترافية؛ انتبه للضوء، جرّب زوايا جديدة، وخلي للصورة قصة واضحة.',lead:'أفضل كاميرا للسفر هي اللي معك. بخطوات صغيرة تقدر تخلي صور الهاتف أهدأ وأوضح وأكثر شبهًا باللحظة اللي عشتها.',body:['نظّف العدسة قبل التصوير. تبدو حركة بسيطة، لكنها تقلل الضباب والوهج. فعّل خطوط الشبكة حتى تلاحظ الأفق وتوزّع العناصر بشكل مريح للعين.','صوّر في أول النهار أو قبل الغروب عندما يكون الضوء ناعمًا. وإذا كان الضوء قويًا، تحرّك إلى الظل بدل ما ترفع التعريض كثيرًا. جرّب لقطة واسعة للمكان ثم لقطة قريبة لتفصيل صغير يروي قصتك.','لا تكثر من الفلاتر. عدّل الإضاءة والألوان بخفة، واحفظ نسخة أصلية. والأهم: عِش اللحظة قبل أن تصوّرها؛ الصورة ذكرى وليست سبب الرحلة.']},
  {id:'weekend-amman',category:'travel',label:'السفر',title:'عمّان في نهاية أسبوع: مقاهي، درج قديم، ومشاوير على مهل',date:'٢٨ مايو ٢٠٢٥',read:'٥ دقائق',image:'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1000&q=85',alt:'شوارع مدينة قديمة بين التلال',excerpt:'دليل خفيف لعطلة قصيرة في عمّان، من وسط البلد إلى إطلالة الغروب، من دون جدول مزدحم.',lead:'عمّان مدينة تكتشفها بالمشي والتوقفات الصغيرة. يومان يكفيان لتذوق إيقاعها إذا تركت مساحة بين محطة وأخرى.',body:['ابدأ صباحك في وسط البلد، وتجول في الأسواق القديمة قبل اشتداد الحر. اختَر مكانًا محليًا للفطور، ثم اصعد باتجاه جبل القلعة؛ تحقق من أوقات الزيارة والرسوم من الجهة الرسمية قبل التوجه.','خصص فترة بعد الظهر لحيّ اللويبدة أو شارع الرينبو بحسب ما تحب من مقاهٍ ومعارض. المسافات تبدو قصيرة على الخريطة لكن المدينة جبلية، لذلك استخدم سيارة أجرة مرخصة أو تطبيق نقل معروف عندما تحتاج.','اختم يومك بإطلالة وقت الغروب، وخذ معك طبقة خفيفة من الملابس. الحركة المرورية تتغير كثيرًا، فخلّ مواعيدك مرنة واستمتع بالمكان بدل محاولة إنجاز قائمة طويلة.']},
  {id:'safe-apps',category:'apps',label:'تطبيقات',title:'قبل تثبيت أي تطبيق: قائمة سريعة لحماية هاتفك وخصوصيتك',date:'٢٢ مايو ٢٠٢٥',read:'٤ دقائق',image:'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=85',alt:'شخص يستخدم هاتفًا ذكيًا',excerpt:'مصدر التنزيل، الأذونات، والتحديثات: ثلاث نقاط تساعدك تميّز التطبيق المفيد من المريب.',lead:'التطبيق الجيد ما يحتاج أن تتنازل عن أمانك. قبل الضغط على تثبيت، خذ لحظة لفحص المصدر والصلاحيات وطريقة التحديث.',body:['نزّل التطبيقات من متجر رسمي أو موقع المطوّر المعروف. تجاهل ملفات APK أو روابط التنزيل المجهولة التي تعد بنسخ مدفوعة مجانًا؛ قد تحتوي برمجيات ضارة أو تسرق بيانات الدخول.','راجع الأذونات: تطبيق مصباح لا يحتاج جهات الاتصال، ولعبة بسيطة لا تحتاج موقعك الدائم. ارفض الإذن غير الضروري، وتحقق من سياسة الخصوصية واسم المطوّر وتقييمات المستخدمين الحديثة.','فعّل التحديث التلقائي من المتجر الرسمي واحذف التطبيقات التي لم تعد تستخدمها. لا تشارك رموز التحقق أو كلمات المرور مع أي تطبيق أو صفحة تدّعي أنها دعم فني.']},
  {id:'golden-hour',category:'photo',label:'التصوير',title:'ساعة ذهبية واحدة: كيف تخطط لصورك حول ضوء الغروب؟',date:'١٦ مايو ٢٠٢٥',read:'٣ دقائق',image:'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85',alt:'شخص يتأمل مشهدًا طبيعيًا عند الغروب',excerpt:'الوصول المبكر، اختيار اتجاه الضوء، وخطة بديلة بسيطة تمنحك صورًا أجمل بلا معدات إضافية.',lead:'الضوء الذهبي قصير، لكن التخطيط له لا يحتاج أكثر من معرفة مكانك والوصول قبل الغروب بقليل.',body:['استخدم تطبيق طقس أو تقويم شروق وغروب موثوقًا لتقدير الوقت، ثم وصل قبل الموعد بنصف ساعة. اختر مكانًا آمنًا ومفتوحًا ولا تدخل ممتلكات خاصة بحثًا عن زاوية أفضل.','صوّر باتجاه الضوء للحصول على توهج دافئ، أو اجعله جانبيًا لإظهار تفاصيل المكان. خفّض سطوع الشاشة قليلًا إذا بدت الصورة على الهاتف أفتح من الواقع.','التقط عدة لقطات بهدوء واترك واحدة واسعة للمشهد. إذا غطّت الغيوم الشمس، استثمر نعومة الضوء بدل إلغاء التصوير؛ ألوان السماء قد تكون أجمل بعد الغروب مباشرة.']}
];

const grid = document.querySelector('#article-grid');
const searchInput = document.querySelector('#search');
const emptyState = document.querySelector('#empty-state');
const dialog = document.querySelector('#article-dialog');
const dialogContent = document.querySelector('#dialog-content');
let activeFilter = 'all';

function renderArticles() {
  const query = searchInput.value.trim().toLocaleLowerCase('ar');
  const visible = articles.filter(article => {
    const matchesCategory = activeFilter === 'all' || article.category === activeFilter;
    const text = `${article.title} ${article.excerpt} ${article.label}`.toLocaleLowerCase('ar');
    return matchesCategory && text.includes(query);
  });
  grid.innerHTML = visible.map(article => `
    <article class="article-card">
      <div class="card-image-wrap">
        <img class="card-image" src="${article.image}" alt="${article.alt}" loading="lazy">
        <span class="card-category">${article.label}</span>
      </div>
      <div class="card-meta"><span>${article.date}</span><span class="meta-dot"></span><span>${article.read} قراءة</span></div>
      <h3>${article.title}</h3>
      <p>${article.excerpt}</p>
      <button class="read-link" type="button" data-article="${article.id}">اقرأ الحكاية <span aria-hidden="true">←</span></button>
    </article>`).join('');
  emptyState.hidden = visible.length > 0;
}

function openArticle(id) {
  const article = articles.find(item => item.id === id);
  if (!article) return;
  dialogContent.innerHTML = `
    <div class="dialog-body">
      <img class="dialog-image" src="${article.image}" alt="${article.alt}">
      <div class="card-meta dialog-meta"><span>${article.label}</span><span class="meta-dot"></span><span>${article.date}</span><span class="meta-dot"></span><span>${article.read} قراءة</span></div>
      <h2 id="dialog-title">${article.title}</h2>
      <p class="article-lead">${article.lead}</p>
      <div class="article-content">${article.body.map(paragraph => `<p>${paragraph}</p>`).join('')}</div>
      <p class="dialog-source">ملاحظة: تحقّق من المواعيد والأسعار والمعلومات الرسمية قبل السفر؛ قد تتغير بمرور الوقت.</p>
    </div>`;
  dialog.showModal();
}

document.querySelectorAll('.filter-button').forEach(button => {
  button.addEventListener('click', () => {
    activeFilter = button.dataset.filter;
    document.querySelectorAll('.filter-button').forEach(item => {
      const selected = item === button;
      item.classList.toggle('is-active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    renderArticles();
  });
});

document.querySelectorAll('.topic-card').forEach(button => {
  button.addEventListener('click', () => {
    const filter = button.dataset.topic;
    document.querySelector(`.filter-button[data-filter="${filter}"]`).click();
    document.querySelector('#latest').scrollIntoView({behavior:'smooth'});
  });
});

searchInput.addEventListener('input', renderArticles);
grid.addEventListener('click', event => {
  const button = event.target.closest('[data-article]');
  if (button) openArticle(button.dataset.article);
});
document.querySelector('#dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
document.querySelector('#year').textContent = new Date().getFullYear();
renderArticles();
