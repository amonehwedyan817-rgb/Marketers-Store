const books = [
  {
    id: 1,
    category: "الابتكار وجذب العملاء",
    title: "اجتذاب العملاء",
    author: "Gabriel Weinberg & Justin Mares",
    price: 7,
    description: "دليل علمي يساعد الشركات على اكتشاف أفضل قنوات التسويق للوصول إلى العملاء وجذبهم، وبناء قاعدة عملاء وتحقيق نمو مستمر للأعمال."
  },
  {
    id: 2,
    category: "استراتيجيات التسويق",
    title: "التسويق 5.0: التكنولوجيا من أجل الإنسانية",
    author: "Philip Kotler, Hermawan Kartajaya & Iwan Setiawan",
    price: 8,
    description: "يتناول الكتاب كيفية توظيف التكنولوجيا الحديثة في تطوير التسويق، من خلال استخدام الذكاء الاصطناعي وتحليل البيانات والتسويق التنبؤي والتسويق الشخصي، ويوضح كيف يمكن للشركات دمج التقنيات الرقمية مع التفاعل الإنساني لتحسين تجربة العملاء ومواكبة التغيرات في سلوك المستهلكين."
  },
  {
    id: 3,
    category: "الابتكار وجذب العملاء",
    title: "البقرة الأرجوانية",
    author: "Seth Godin",
    price: 7,
    description: "يتناول الكتاب أهمية التميز والابتكار في عالم التسويق، ويوضح كيف يمكن للشركات إنشاء منتجات وخدمات مختلفة واستثنائية تجذب انتباه العملاء، وتتميز عن المنافسين، وتجعل الناس يتحدثون عنها وينشرون تجاربهم مع الآخرين، بدلًا من الاعتماد على أساليب الإعلان التقليدية."
  },
  {
    id: 4,
    category: "المبيعات والإقناع وسلوك المستهلك",
    title: "كيف تبيع أي شيء لأي إنسان",
    author: "Joe Girard",
    price: 6,
    description: "يستعرض الكتاب أهم مهارات البيع والتفاوض والتعامل مع العملاء، ويوضح كيفية فهم احتياجات المشترين، وبناء الثقة معهم، والتواصل الفعّال لإقناعهم بالشراء. كما يقدم أساليب عملية تساعد على تجاوز اعتراضات العملاء، وإتمام الصفقات، وبناء علاقات طويلة الأمد معهم."
  },
  {
    id: 5,
    category: "استراتيجيات التسويق",
    title: "كوتلر يتحدث عن التسويق",
    author: "Philip Kotler",
    price: 8,
    description: "يتناول الكتاب كيفية إنشاء الأسواق وتطويرها والسيطرة عليها، ويشرح المبادئ والاستراتيجيات التسويقية التي تساعد الشركات على فهم الأسواق واحتياجات المستهلكين، وتحديد الفرص التسويقية، وبناء ميزة تنافسية، وتحقيق النجاح في بيئة الأعمال المتغيرة."
  },
  {
    id: 6,
    category: "استراتيجيات التسويق",
    title: "التسويق 4.0: الانتقال من التسويق التقليدي إلى التسويق الرقمي",
    author: "Philip Kotler, Hermawan Kartajaya & Iwan Setiawan",
    price: 5,
    description: "يشرح الكتاب التحول من أساليب التسويق التقليدية إلى التسويق الرقمي، ويوضح كيف غيّرت التكنولوجيا ووسائل التواصل الاجتماعي سلوك المستهلكين، وكيف يمكن للشركات دمج التسويق التقليدي والرقمي لبناء علاقات أقوى مع العملاء، وتحسين تجربة الشراء، وتعزيز ولاء المستهلكين."
  },
  {
    id: 7,
    category: "استراتيجيات التسويق",
    title: "التسويق داخل الصندوق",
    author: "Tamer Salah",
    price: 4,
    description: "يأخذ الكتاب القارئ في رحلة لفهم أساسيات التسويق والتسويق الإلكتروني، والانتقال منها إلى الأفكار والاستراتيجيات التسويقية الإبداعية، من خلال استعراض قصص واقعية وممتعة من عالم التسويق، تحمل دروسًا مستفادة من تجارب النجاح والفشل."
  },
  {
    id: 8,
    category: "الابتكار وجذب العملاء",
    title: "استراتيجية المحيط الأزرق",
    author: "W. Chan Kim & Renée Mauborgne",
    price: 6,
    description: "يقدم الكتاب منهجية لإنشاء أسواق جديدة بدلًا من الدخول في منافسة مباشرة مع الشركات الأخرى، ويوضح كيفية اكتشاف الفرص السوقية غير المستغلة، وابتكار قيمة جديدة للعملاء، وفتح مجالات للنمو والربحية من خلال جعل المنافسة أقل أهمية."
  },
  {
    id: 9,
    category: "تطوير الذات وإدارة الأعمال",
    title: "اقفز",
    author: "Steve Harvey",
    price: 7,
    description: "يستعرض ستيف هارفي في هذا الكتاب أهمية الإيمان بالله والثقة بالنفس واتخاذ خطوات جريئة نحو تحقيق الأحلام. ومن خلال تجاربه الشخصية، يوضح كيف يمكن التغلب على الخوف والشك، واكتشاف المواهب والقدرات، وتحويل التحديات والإخفاقات إلى فرص للنمو والنجاح، لبناء حياة مليئة بالإنجاز والوفرة."
  },
  {
    id: 10,
    category: "الابتكار وجذب العملاء",
    title: "هذا هو التسويق",
    author: "Seth Godin",
    price: 5,
    description: "يقدم الكتاب رؤية مختلفة للتسويق، تقوم على فهم احتياجات الجمهور والتواصل معه بصدق وتعاطف، بدلًا من الاعتماد على الإعلانات التقليدية ومحاولة جذب انتباه الجميع. ويوضح كيفية تحديد الجمهور المناسب، وبناء الثقة والعلاقات طويلة الأمد مع العملاء، وتقديم منتجات وخدمات تلبي احتياجاتهم وتُحدث تغييرًا حقيقيًا في حياتهم."
  },
  {
    id: 11,
    category: "المال والاستثمار",
    title: "النموذج الرباعي للتدفقات النقدية",
    author: "Robert T. Kiyosaki",
    price: 4,
    description: "يشرح الكتاب الطرق الأربع المختلفة التي يمكن للأفراد من خلالها تحقيق الدخل، وهي الموظف، والعمل الحر، وامتلاك الأعمال التجارية، والاستثمار. ويوضح الاختلافات بين هذه الفئات من حيث طريقة كسب المال، والعقلية والمهارات المطلوبة لكل منها، وكيفية الانتقال من العمل مقابل المال إلى بناء مصادر دخل تجعل المال يعمل لصالح الفرد، بهدف تحقيق الحرية المالي."
  },
  {
    id: 12,
    category: "المال والاستثمار",
    title: "الفرصة الثانية",
    author: "Robert T. Kiyosaki",
    price: 3,
    description: "يتناول الكتاب أهمية التعلم من الأخطاء والتجارب السابقة، ويوضح كيف يمكن تحويل الإخفاقات المالية إلى فرص جديدة لبناء الثروة وتحقيق الاستقلال المالي. كما يناقش دور التفكير المالي والاستثمار واتخاذ القرارات الواعية في تحسين الأوضاع المالية وصناعة مستقبل أفضل."
  },
  {
    id: 13,
    category: "المال والاستثمار",
    title: "لماذا يزداد الأثرياء ثراءً؟",
    author: "Robert T. Kiyosaki",
    price: 6,
    description: "يناقش الكتاب دور الثقافة والتعليم المالي في بناء الثروة، ويوضح الأسباب التي تجعل الفجوة المالية بين الأثرياء وبقية المجتمع تتسع. ويتناول كيفية استخدام الأثرياء للديون والضرائب والاستثمارات لصالحهم، وأهمية فهم الأصول والالتزامات، ولماذا لا يكفي التعليم التقليدي وحده لاكتساب المعرفة المالية اللازمة لتحقيق الاستقلال المالي."
  },
  {
    id: 14,
    category: "المال والاستثمار",
    title: "الأعمال في القرن الحادي والعشرين",
    author: "Robert T. Kiyosaki",
    price: 4,
    description: "يناقش الكتاب التسويق الشبكي باعتباره نموذجًا تجاريًا يوفر فرصًا لبناء الأعمال وتحقيق الدخل، ويوضح كيف يمكن للأفراد تطوير مهارات البيع والتواصل والقيادة، وبناء شبكة علاقات قوية، والاستفادة من هذا النموذج في إنشاء مصادر دخل متعددة وبناء مستقبل مالي أكثر استقرارًا."
  },
  {
    id: 15,
    category: "الابتكار وجذب العملاء",
    title: "التسويق الابتكاري بالتمحور",
    author: "Ryan Holiday",
    price: 5,
    description: "يتناول الكتاب أساليب التسويق غير التقليدية التي تعتمد على الابتكار والإبداع في الوصول إلى الجمهور، ويوضح كيفية بناء الاهتمام بالمنتجات والأفكار من خلال استراتيجيات تسويقية مؤثرة، والاستفادة من وسائل الإعلام والعلاقات العامة والتسويق بالمحتوى، بهدف جذب الانتباه وتعزيز انتشار العلامات التجارية."
  },
  {
    id: 16,
    category: "المبيعات والإقناع وسلوك المستهلك",
    title: "إدارة المبيعات",
    author: "Brian Tracy",
    price: 4,
    description: "يتناول الكتاب دور مدير المبيعات في بناء فريق مبيعات ناجح وقيادته وتحفيزه لتحقيق أفضل النتائج. ويوضح كيفية اختيار وتوظيف مندوبي المبيعات، وتحديد الأهداف ووضع الخطط، وتطوير مهارات الفريق من خلال التدريب والتوجيه المستمر، وقياس الأداء وتحسينه، واستخدام أساليب القيادة والتحفيز لزيادة فعالية المبيعات وتحقيق أهداف الشركة."
  },
  {
    id: 17,
    category: "المبيعات والإقناع وسلوك المستهلك",
    title: "سيكولوجية البيع",
    author: "Brian Tracy",
    price: 4,
    description: "يشرح الكتاب المبادئ النفسية التي تؤثر في قرارات الشراء، وكيفية فهم دوافع العملاء واحتياجاتهم، وبناء الثقة معهم، واستخدام أساليب التواصل والإقناع الفعّال. كما يقدم استراتيجيات عملية لتجاوز اعتراضات العملاء، وزيادة فرص إتمام الصفقات، وتحقيق نتائج أفضل في المبيعات."
  },
  {
    id: 18,
    category: "استراتيجيات التسويق",
    title: "دروس دراكر في التسويق",
    author: "William A. Cohen",
    price: 7,
    description: "يستعرض الكتاب أفكار بيتر دراكر حول التسويق والابتكار، ويوضح أهمية التركيز على العملاء وفهم احتياجاتهم باعتبارهما أساس نجاح الأعمال. كما يقدم استراتيجيات ونصائح عملية حول تطوير المنتجات والخدمات، واغتنام الفرص التسويقية، وتحقيق الأهداف التسويقية في بيئة الأعمال المتغيرة."
  },
  {
    id: 19,
    category: "المبيعات والإقناع وسلوك المستهلك",
    title: "التأثير: علم نفس الإقناع",
    author: "Robert B. Cialdini",
    price: 6,
    description: "يستعرض الكتاب المبادئ النفسية التي تؤثر في قرارات الأفراد وتجعلهم يستجيبون لطلبات الآخرين، ويشرح ستة مبادئ أساسية للإقناع، تشمل المعاملة بالمثل، والالتزام، والدليل الاجتماعي، والإعجاب، والسلطة، والندرة. كما يوضح كيفية استخدام هذه المبادئ في التسويق والبيع والحياة اليومية، وكيفية التعرف على أساليب التأثير ومقاومتها."
  },
  {
    id: 20,
    category: "المال والاستثمار",
    title: "الأب الغني والأب الفقير",
    author: "Robert T. Kiyosaki",
    price: 5,
    description: "يروي الكتاب قصة أبَين يمتلكان طريقتين مختلفتين في التفكير والتعامل مع المال؛ أحدهما يعتمد على التعليم التقليدي والوظيفة، والآخر يؤمن بالاستثمار وبناء الأصول. ومن خلال المقارنة بينهما، يوضح الكتاب أهمية الثقافة المالية، والفرق بين الأصول والالتزامات، وكيفية جعل المال يعمل لصالحك بدلًا من العمل من أجل المال، لبناء الثروة وتحقيق الاستقلال المالي."
  },
  {
    id: 21,
    category: "الابتكار وجذب العملاء",
    title: "كل المسوقين يسردون قصصًا",
    author: "Seth Godin",
    price: 6,
    description: "يوضح الكتاب كيف يعتمد التسويق الناجح على سرد القصص التي تلامس معتقدات الجمهور وتنسجم مع رؤيتهم للعالم، بدلًا من التركيز فقط على خصائص المنتجات ومزاياها. ويشرح كيف تؤثر القصص في تصورات المستهلكين وقراراتهم الشرائية، وكيف يمكن للعلامات التجارية بناء قصص أصيلة ومقنعة تجعل العملاء يؤمنون بها ويتشاركونها مع الآخرين."
  },
  {
    id: 22,
    category: "استراتيجيات التسويق",
    title: "خطة تسويق في صفحة واحدة",
    author: "Allan Dib",
    price: 3,
    description: "يقدم الكتاب منهجية عملية ومبسطة لإنشاء خطة تسويقية متكاملة في صفحة واحدة، مقسمة إلى تسعة أقسام تساعد على تحديد الجمهور المستهدف، وصياغة الرسائل التسويقية، واختيار قنوات الوصول إلى العملاء، وتحويل المهتمين إلى مشترين، وبناء علاقات طويلة الأمد معهم. كما يوضح كيفية جذب عملاء جدد، وزيادة المبيعات، وتحقيق نمو مستمر للأعمال."
  },
  {
    id: 23,
    category: "استراتيجيات التسويق",
    title: "55 فكرة تسويقية",
    author: "Mohammed HutHut",
    price: 3,
    description: "يجمع الكتاب 55 فكرة تسويقية ملهمة مستمدة من تجارب وممارسات واقعية في عالم الأعمال، ويستعرض قصصًا لشركات نجحت في دخول أسواق جديدة، وتسعير منتجاتها، والترويج لها بطرق مبتكرة، وإقناع العملاء بقيمتها. كما يقدم أمثلة عملية قابلة للتطبيق تساعد على تطوير التفكير التسويقي واكتشاف أساليب جديدة لجذب العملاء وزيادة المبيعات."
  },
  {
    id: 24,
    category: "المبيعات والإقناع وسلوك المستهلك",
    title: "استراتيجية التعلّق",
    author: "Nir Eyal",
    price: 4,
    description: "يشرح الكتاب كيفية تصميم منتجات وخدمات تُكوّن عادات لدى المستخدمين وتجعلهم يعودون لاستخدامها بشكل متكرر، من خلال نموذج التعلّق المكوّن من أربع مراحل: المحفّز، والفعل، والمكافأة المتغيرة، والاستثمار. ويقدم أمثلة عملية من شركات وتطبيقات ناجحة، موضحًا كيف يمكن فهم سلوك المستهلكين وبناء منتجات تزيد تفاعلهم وولاءهم."
  },
  {
    id: 25,
    category: "تطوير الذات وإدارة الأعمال",
    title: "ماجستير إدارة الأعمال في يوم واحد",
    author: "Steven Stralser",
    price: 4,
    description: "يقدم الكتاب مدخلًا مبسطًا إلى أهم مفاهيم إدارة الأعمال، ويستعرض موضوعات أساسية مثل التسويق، والإدارة، والتمويل، والمحاسبة، والاستراتيجية، والقيادة، واتخاذ القرارات. ويهدف إلى تزويد القارئ بفهم عملي للمبادئ والمهارات المستخدمة في عالم الأعمال، من خلال شرح مختصر ومباشر لأبرز موضوعات ماجستير إدارة الأعمال."
  },
  {
    id: 26,
    category: "المال والاستثمار",
    title: "من حقك أن تصبح ثريًا",
    author: "Napoleon Hill",
    price: 3,
    description: "يستعرض الكتاب المبادئ والأفكار التي تساعد الإنسان على بناء الثروة وتحقيق النجاح المالي، مع التركيز على قوة التفكير الإيجابي، وتحديد الأهداف، والإيمان بالقدرات الشخصية، والتخطيط والعمل المستمر. ويقدم مجموعة من المفاهيم التي توضح كيف يمكن تطوير العقلية المالية وتحويل الطموحات إلى خطوات عملية نحو الاستقلال والنجاح المالي."
  },
  {
    id: 27,
    category: "تطوير الذات وإدارة الأعمال",
    title: "الأخطاء",
    author: "Salah Abo Elmagd",
    price: 5,
    description: "يتناول الكتاب مفهوم الأخطاء ودورها في التعلم والتطور، ويوضح كيف يمكن تحويل التجارب غير الناجحة إلى فرص لاكتساب الخبرة وتحسين الأداء. ويساعد القارئ على فهم أسباب الوقوع في الأخطاء، والتعامل معها بوعي، والاستفادة منها لاتخاذ قرارات أفضل وتحقيق نتائج أكثر نجاحًا في الحياة والعمل."
  }
];

const products = [
  { key: "hoodie-1", type: "hoodie", price: 30, image: "images/hoodie-01.svg", sizes: ["XS", "S", "M", "L", "XL", "2XL"] },
  { key: "hoodie-2", type: "hoodie", price: 30, image: "images/hoodie-02.svg", sizes: ["XS", "S", "M", "L", "XL", "2XL"] },
  { key: "hoodie-3", type: "hoodie", price: 30, image: "images/hoodie-03.svg", sizes: ["XS", "S", "M", "L", "XL", "2XL"] },
  { key: "hoodie-4", type: "hoodie", price: 30, image: "images/hoodie-04.svg", sizes: ["XS", "S", "M", "L", "XL", "2XL"] },
  { key: "hoodie-5", type: "hoodie", price: 30, image: "images/hoodie-05.svg", sizes: ["XS", "S", "M", "L", "XL", "2XL"] },
  { key: "hoodie-6", type: "hoodie", price: 30, image: "images/hoodie-06.svg", sizes: ["XS", "S", "M", "L", "XL", "2XL"] },
  { key: "mug", type: "mug", price: 6, image: "images/mug-white.png", colors: ["white", "yellow", "navy"] }
];

const BOOK_CATEGORIES = [
  "استراتيجيات التسويق",
  "الابتكار وجذب العملاء",
  "المبيعات والإقناع وسلوك المستهلك",
  "المال والاستثمار",
  "تطوير الذات وإدارة الأعمال"
];

const CART_STORAGE_KEY = "marketers-store-cart";
let cart = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
window.marketersStoreBooks = books;
window.marketersStoreProducts = products;

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function formatPrice(price) {
  return `JOD ${price.toFixed(2)}`;
}

function bookCard(book, compact = false) {
  const imagePath = `images/book-${String(book.id).padStart(2, "0")}.jpg`;
  return `<article id="book-${book.id}" class="book-card${compact ? " compact-card" : ""}">
    <div class="book-cover-wrap">
      <img class="book-cover-img" src="${imagePath}" alt="غلاف كتاب ${escapeHTML(book.title)}" loading="lazy">
      <div class="cover-placeholder" aria-hidden="true"><span>MARKETER’S STORE</span><strong>${escapeHTML(book.title)}</strong><small>كتاب رقم ${String(book.id).padStart(2, "0")}</small></div>
    </div>
    <div class="book-card-content">
      <h2>${escapeHTML(book.title)}</h2>
      <p class="book-description">${escapeHTML(book.description)}</p>
      <p class="book-author" dir="ltr">${escapeHTML(book.author)}</p>
      <div class="book-card-bottom"><strong class="book-price">${formatPrice(book.price)}</strong><button class="add-cart-button" type="button" aria-label="أضف إلى السلة" data-add-book="${book.id}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.4L22 8H6"></path><path d="M10 11h6m-3-3v6"></path><circle cx="10" cy="20" r="1"></circle><circle cx="18" cy="20" r="1"></circle></svg></button></div>
    </div>
  </article>`;
}

function renderBooks() {
  document.querySelectorAll("[data-book-categories]").forEach((shelf) => {
    shelf.innerHTML = BOOK_CATEGORIES.map((category) => {
      const categoryBooks = books.filter((book) => book.category === category);
      return `<section class="book-category" data-book-category="${escapeHTML(category)}">
        <h2 class="category-heading">${escapeHTML(category)}</h2>
        <div class="books-slider-with-arrows">
          <button type="button" class="slider-arrow" data-slide="next" aria-label="الكتب التالية في ${escapeHTML(category)}">←</button>
          <div class="book-slider" tabindex="0" aria-label="${escapeHTML(category)}">${categoryBooks.map((book) => bookCard(book)).join("")}</div>
          <button type="button" class="slider-arrow" data-slide="previous" aria-label="الكتب السابقة في ${escapeHTML(category)}">→</button>
        </div>
      </section>`;
    }).join("");
  });
  document.querySelectorAll('[data-book-shelf="featured"]').forEach((shelf) => {
    shelf.innerHTML = books.slice(0, 3).map((book) => bookCard(book, true)).join("");
  });
  document.querySelectorAll(".book-cover-img").forEach((image) => {
    image.addEventListener("error", () => {
      image.classList.add("image-missing");
      image.nextElementSibling.classList.add("visible");
    }, { once: true });
    if (image.complete && image.naturalWidth === 0) {
      image.classList.add("image-missing");
      image.nextElementSibling.classList.add("visible");
    }
  });
  document.querySelectorAll(".hero-cover img").forEach((image) => {
    image.addEventListener("error", () => image.remove(), { once: true });
  });
}

function renderProductPlaceholders() {
  document.querySelectorAll("[data-product-placeholders]").forEach((shelf) => {
    const isHomeShelf = shelf.classList.contains("featured-grid");
    const visibleProducts = isHomeShelf ? products.slice(0, 3) : products;
    shelf.innerHTML = visibleProducts.map((product) => productCard(product)).join("");
  });
}

function productCard(product) {
  if (product.type === "hoodie") {
    return `<article class="product-card hoodie-card" data-product-key="${product.key}">
      <div class="product-image-wrap">
        <img class="product-image" src="${product.image}" alt="هودي Marketer’s Store" loading="lazy">
      </div>
      <div class="product-options size-options" role="radiogroup" aria-label="اختر مقاس الهودي">
        ${product.sizes.map((size) => `<button class="product-option size-option" type="button" role="radio" aria-checked="false" data-size="${size}" aria-label="المقاس ${size}">${size}</button>`).join("")}
      </div>
      <div class="book-card-bottom">
        <strong class="book-price">JOD ${product.price.toFixed(2)}</strong>
        <button class="add-cart-button" type="button" aria-label="أضف إلى السلة" data-add-product="${product.key}" disabled>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.4L22 8H6"></path><path d="M10 11h6m-3-3v6"></path><circle cx="10" cy="20" r="1"></circle><circle cx="18" cy="20" r="1"></circle></svg>
        </button>
      </div>
    </article>`;
  }

  return `<article class="product-card mug-card" data-product-key="${product.key}">
    <div class="product-image-wrap">
      <img class="product-image mug-image" src="${product.image}" alt="كوب Marketer’s Store باللون الأبيض" loading="lazy">
    </div>
    <div class="product-options color-options" role="radiogroup" aria-label="اختر لون الكوب">
      ${product.colors.map((color, index) => `<button class="product-option color-option color-${color}${index === 0 ? " selected" : ""}" type="button" role="radio" aria-checked="${index === 0}" data-color="${color}" aria-label="اللون ${color}"></button>`).join("")}
    </div>
    <div class="book-card-bottom">
      <strong class="book-price">JOD ${product.price.toFixed(2)}</strong>
      <button class="add-cart-button" type="button" aria-label="أضف إلى السلة" data-add-product="${product.key}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.4L22 8H6"></path><path d="M10 11h6m-3-3v6"></path><circle cx="10" cy="20" r="1"></circle><circle cx="18" cy="20" r="1"></circle></svg>
      </button>
    </div>
  </article>`;
}

function saveCart() {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
}

function renderCart() {
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const total = cart.reduce((sum, item) => {
    if (item.type === "hoodie" || item.type === "mug") {
      const product = products.find((entry) => entry.key === item.productKey);
      return sum + (product ? product.price * item.quantity : 0);
    }
    const book = books.find((entry) => entry.id === item.id);
    return sum + (book ? book.price * item.quantity : 0);
  }, 0);

  document.querySelectorAll(".cart-count").forEach((counter) => {
    counter.textContent = itemCount;
    counter.setAttribute("aria-label", `${itemCount} عناصر في السلة`);
  });
  document.querySelectorAll(".cart-total strong").forEach((element) => {
    element.textContent = formatPrice(total);
  });

  document.querySelectorAll(".cart-items").forEach((container) => {
    if (!cart.length) {
      container.innerHTML = '<p class="empty-cart">سلتك فارغة حالياً.</p>';
      return;
    }
    container.innerHTML = cart.map((item) => {
      if (item.type === "hoodie" || item.type === "mug") {
        const product = products.find((entry) => entry.key === item.productKey);
        if (!product) return "";
        const variantLabel = item.type === "hoodie" ? `المقاس: ${item.variant}` : `اللون: ${item.variant}`;
        const cartKey = item.cartKey;
        return `<article class="cart-item">
          <div class="cart-item-info"><h3>${item.type === "hoodie" ? "هودي Marketer’s Store" : "كوب Marketer’s Store"}</h3><span>${variantLabel}</span><strong>${formatPrice(product.price)}</strong></div>
          <div class="cart-item-actions"><div class="quantity-control"><button type="button" data-cart-key="${cartKey}" data-change="-1" aria-label="تقليل الكمية">−</button><span>${item.quantity}</span><button type="button" data-cart-key="${cartKey}" data-change="1" aria-label="زيادة الكمية">+</button></div><button class="remove-item" type="button" data-remove-cart-key="${cartKey}">إزالة</button></div>
        </article>`;
      }
      const book = books.find((entry) => entry.id === item.id);
      if (!book) return "";
      return `<article class="cart-item">
        <div class="cart-item-info"><h3>${escapeHTML(book.title)}</h3><span>${formatPrice(book.price)}</span></div>
        <div class="cart-item-actions"><div class="quantity-control"><button type="button" data-quantity="${book.id}" data-change="-1" aria-label="تقليل الكمية">−</button><span>${item.quantity}</span><button type="button" data-quantity="${book.id}" data-change="1" aria-label="زيادة الكمية">+</button></div><button class="remove-item" type="button" data-remove="${book.id}">إزالة</button></div>
      </article>`;
    }).join("");
  });

  document.querySelectorAll(".checkout-button").forEach((button) => {
    if (!cart.length) {
      button.href = "checkout.html";
      button.setAttribute("aria-disabled", "true");
      button.classList.add("disabled");
      return;
    }
    button.href = "checkout.html";
    button.removeAttribute("aria-disabled");
    button.classList.remove("disabled");
  });

  document.querySelectorAll(".cart-footer").forEach((footer) => {
    let whatsappButton = footer.querySelector("[data-whatsapp-order]");
    if (!whatsappButton) {
      whatsappButton = document.createElement("a");
      whatsappButton.className = "whatsapp-order-button";
      whatsappButton.dataset.whatsappOrder = "true";
      whatsappButton.target = "_blank";
      whatsappButton.rel = "noopener noreferrer";
      whatsappButton.textContent = "إتمام الطلب عبر واتساب";
      footer.append(whatsappButton);
    }
    if (!cart.length) {
      whatsappButton.href = "https://wa.me/962781382701";
      whatsappButton.classList.add("disabled");
      whatsappButton.setAttribute("aria-disabled", "true");
      return;
    }
    const lines = cart.map((item) => {
      if (item.type === "hoodie" || item.type === "mug") {
        const product = products.find((entry) => entry.key === item.productKey);
        if (!product) return "";
        const title = item.type === "hoodie" ? "هودي Marketer’s Store" : "كوب Marketer’s Store";
        const variant = item.type === "hoodie" ? `المقاس: ${item.variant}` : `اللون: ${item.variant}`;
        return `- ${title} — ${variant} × ${item.quantity} — JOD ${(product.price * item.quantity).toFixed(2)}`;
      }
      const book = books.find((entry) => entry.id === item.id);
      return book ? `- ${book.title} × ${item.quantity} — JOD ${(book.price * item.quantity).toFixed(2)}` : "";
    }).filter(Boolean);
    const message = `طلب جديد من Marketer’s Store\n${lines.join("\n")}\nالمجموع: JOD ${total.toFixed(2)}`;
    whatsappButton.href = `https://wa.me/962781382701?text=${encodeURIComponent(message)}`;
    whatsappButton.classList.remove("disabled");
    whatsappButton.removeAttribute("aria-disabled");
  });
}

function addToCart(bookId) {
  const currentItem = cart.find((item) => item.id === bookId);
  if (currentItem) currentItem.quantity += 1;
  else cart.push({ id: bookId, quantity: 1 });
  saveCart();
  renderCart();
}

function addProductToCart(productKey, variant) {
  const product = products.find((entry) => entry.key === productKey);
  if (!product || !variant) return;
  const cartKey = `${productKey}:${variant}`;
  const currentItem = cart.find((item) => item.cartKey === cartKey);
  if (currentItem) currentItem.quantity += 1;
  else cart.push({
    cartKey,
    productKey,
    type: product.type,
    variant,
    quantity: 1
  });
  saveCart();
  renderCart();
}

function setDrawerOpen(open) {
  const drawer = document.querySelector(".cart-drawer");
  const backdrop = document.querySelector(".drawer-backdrop");
  drawer.classList.toggle("open", open);
  backdrop.classList.toggle("visible", open);
  drawer.setAttribute("aria-hidden", String(!open));
  document.body.classList.toggle("drawer-open", open);
}

function setSearchOpen(open) {
  const panel = document.querySelector(".search-panel");
  panel.classList.toggle("open", open);
  panel.setAttribute("aria-hidden", String(!open));
  if (open) window.setTimeout(() => document.querySelector("#site-search").focus(), 100);
  else {
    const input = document.querySelector("#site-search");
    if (input) {
      input.value = "";
      renderSearchResults("");
    }
  }
}

function updateCategorySliderControls(wrapper) {
  const slider = wrapper.querySelector(".book-slider");
  const nextButton = wrapper.querySelector('[data-slide="next"]');
  const previousButton = wrapper.querySelector('[data-slide="previous"]');
  if (!slider || !nextButton || !previousButton) return;

  const maxScroll = slider.scrollWidth - slider.clientWidth;
  const fits = maxScroll <= 1;
  const atStart = slider.scrollLeft >= -1;
  const atEnd = slider.scrollLeft <= -maxScroll + 1;
  wrapper.classList.toggle("arrows-hidden", fits);
  nextButton.hidden = fits;
  previousButton.hidden = fits;
  nextButton.disabled = fits || atEnd;
  previousButton.disabled = fits || atStart;
  nextButton.classList.toggle("is-faded", fits || atEnd);
  previousButton.classList.toggle("is-faded", fits || atStart);
}

function filterBookCategories(query) {
  const normalizedQuery = query.trim().toLocaleLowerCase();
  document.querySelectorAll("[data-book-category]").forEach((category) => {
    let visibleCount = 0;
    category.querySelectorAll(".book-card").forEach((card) => {
      const book = books.find((entry) => entry.id === Number(card.id.slice(5)));
      const matches = book && (!normalizedQuery ||
        `${book.title} ${book.author}`.toLocaleLowerCase().includes(normalizedQuery));
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });
    category.hidden = visibleCount === 0;
    const slider = category.querySelector(".book-slider");
    if (slider) slider.scrollLeft = 0;
    updateCategorySliderControls(category.querySelector(".books-slider-with-arrows"));
  });
}

function renderSearchResults(query) {
  const results = document.querySelector(".search-results");
  const normalizedQuery = query.trim().toLocaleLowerCase();
  filterBookCategories(query);
  if (!normalizedQuery) {
    results.innerHTML = "";
    return;
  }
  const matches = books.filter((book) =>
    `${book.title} ${book.author}`.toLocaleLowerCase().includes(normalizedQuery)
  ).slice(0, 8);
  if (!matches.length) {
    results.innerHTML = '<p class="no-search-results">لا توجد نتائج مطابقة.</p>';
    return;
  }
  results.innerHTML = matches.map((book) => `<div class="search-result">
    <a href="books.html#book-${book.id}"><span>${escapeHTML(book.title)}</span><small dir="ltr">${escapeHTML(book.author)}</small></a>
    <button type="button" aria-label="أضف إلى السلة" data-add-book="${book.id}">+</button>
  </div>`).join("");
}

function initializeSliderControls() {
  document.querySelectorAll(".slider-arrow").forEach((button) => {
    button.addEventListener("click", () => {
      const wrapper = button.closest(".books-slider-with-arrows");
      const slider = wrapper ? wrapper.querySelector(".book-slider") : document.querySelector(".book-slider");
      if (!slider) return;
      const card = slider.querySelector(".book-card, .product-card");
      const step = card ? card.getBoundingClientRect().width + 20 : slider.clientWidth * 0.8;
      slider.scrollBy({ left: button.dataset.slide === "next" ? -step : step, behavior: "smooth" });
    });
  });

  document.querySelectorAll(".books-slider-with-arrows").forEach((wrapper) => {
    const slider = wrapper.querySelector(".book-slider");
    slider.addEventListener("scroll", () => updateCategorySliderControls(wrapper), { passive: true });
    updateCategorySliderControls(wrapper);
  });
  window.addEventListener("resize", () => {
    document.querySelectorAll(".books-slider-with-arrows").forEach(updateCategorySliderControls);
  });

  document.querySelectorAll(".book-slider").forEach((slider) => {
    let startX = 0;
    let startScroll = 0;
    let moved = false;
    slider.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "touch" || event.target.closest("button, a")) return;
      startX = event.clientX;
      startScroll = slider.scrollLeft;
      moved = false;
      slider.setPointerCapture(event.pointerId);
      slider.classList.add("is-dragging");
    });
    slider.addEventListener("pointermove", (event) => {
      if (!slider.hasPointerCapture(event.pointerId)) return;
      const delta = event.clientX - startX;
      if (Math.abs(delta) > 4) moved = true;
      if (moved) slider.scrollLeft = startScroll - delta;
    });
    const stopDragging = (event) => {
      if (slider.hasPointerCapture(event.pointerId)) slider.releasePointerCapture(event.pointerId);
      slider.classList.remove("is-dragging");
    };
    slider.addEventListener("pointerup", stopDragging);
    slider.addEventListener("pointercancel", stopDragging);
  });
}

document.addEventListener("click", (event) => {
  const sizeButton = event.target.closest("[data-size]");
  if (sizeButton) {
    const card = sizeButton.closest(".hoodie-card");
    card.querySelectorAll("[data-size]").forEach((button) => {
      const selected = button === sizeButton;
      button.classList.toggle("selected", selected);
      button.setAttribute("aria-checked", String(selected));
    });
    card.querySelector("[data-add-product]").disabled = false;
  }

  const colorButton = event.target.closest("[data-color]");
  if (colorButton) {
    const card = colorButton.closest(".mug-card");
    card.querySelectorAll("[data-color]").forEach((button) => {
      const selected = button === colorButton;
      button.classList.toggle("selected", selected);
      button.setAttribute("aria-checked", String(selected));
    });
    const mugImage = card.querySelector(".mug-image");
    const color = colorButton.dataset.color;
    mugImage.src = `images/mug-${color}.png`;
    const colorNames = { white: "الأبيض", yellow: "الأصفر", navy: "الكحلي" };
    mugImage.alt = `كوب Marketer’s Store باللون ${colorNames[color]}`;
  }

  const productButton = event.target.closest("[data-add-product]");
  if (productButton) {
    const card = productButton.closest(".product-card");
    if (card.classList.contains("hoodie-card")) {
      const selectedSize = card.querySelector("[data-size].selected");
      if (!selectedSize) {
        card.classList.add("needs-selection");
        window.setTimeout(() => card.classList.remove("needs-selection"), 700);
        return;
      }
      addProductToCart(productButton.dataset.addProduct, selectedSize.dataset.size);
    } else {
      const selectedColor = card.querySelector("[data-color].selected");
      if (selectedColor) addProductToCart(productButton.dataset.addProduct, selectedColor.dataset.color);
    }
    productButton.classList.add("just-added");
    window.setTimeout(() => productButton.classList.remove("just-added"), 500);
  }

  const addButton = event.target.closest("[data-add-book]");
  if (addButton) {
    addToCart(Number(addButton.dataset.addBook));
    addButton.classList.add("just-added");
    window.setTimeout(() => addButton.classList.remove("just-added"), 500);
  }
  const quantityButton = event.target.closest("[data-quantity]");
  if (quantityButton) {
    const id = Number(quantityButton.dataset.quantity);
    const item = cart.find((entry) => entry.id === id);
    if (item) {
      item.quantity += Number(quantityButton.dataset.change);
      if (item.quantity <= 0) cart = cart.filter((entry) => entry.id !== id);
      saveCart();
      renderCart();
    }
  }
  const variantQuantityButton = event.target.closest("[data-cart-key]");
  if (variantQuantityButton) {
    const cartKey = variantQuantityButton.dataset.cartKey;
    const item = cart.find((entry) => entry.cartKey === cartKey);
    if (item) {
      item.quantity += Number(variantQuantityButton.dataset.change);
      if (item.quantity <= 0) cart = cart.filter((entry) => entry.cartKey !== cartKey);
      saveCart();
      renderCart();
    }
  }
  const removeButton = event.target.closest("[data-remove]");
  if (removeButton) {
    cart = cart.filter((item) => item.id !== Number(removeButton.dataset.remove));
    saveCart();
    renderCart();
  }
  const removeVariantButton = event.target.closest("[data-remove-cart-key]");
  if (removeVariantButton) {
    cart = cart.filter((item) => item.cartKey !== removeVariantButton.dataset.removeCartKey);
    saveCart();
    renderCart();
  }
  if (event.target.closest(".cart-toggle")) setDrawerOpen(true);
  if (event.target.closest(".drawer-close") || event.target.classList.contains("drawer-backdrop")) setDrawerOpen(false);
  if (event.target.closest(".search-toggle")) setSearchOpen(true);
  if (event.target.closest(".search-close")) setSearchOpen(false);
  if (event.target.closest(".menu-toggle")) {
    const menuButton = event.target.closest(".menu-toggle");
    const expanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!expanded));
    document.querySelector(".main-nav").classList.toggle("mobile-open", !expanded);
  }
});

document.querySelector("#site-search").addEventListener("input", (event) => renderSearchResults(event.target.value));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setDrawerOpen(false);
    setSearchOpen(false);
    document.querySelector(".main-nav").classList.remove("mobile-open");
    document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
  }
});

renderBooks();
renderProductPlaceholders();
renderCart();
initializeSliderControls();
