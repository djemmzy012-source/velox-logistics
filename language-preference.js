/* Velox Logistics shared language preferences and navigation translations. */
(function () {
  "use strict";
  const STORAGE_KEY = "veloxLanguage";
  const supported = ["en", "de", "fr", "ru", "zh", "ch"];
  const nav = {
    en: {home:"Home",services:"Services",freight:"Freight",customs:"Customs",logistics:"Logistics",about:"About",contact:"Contact",locations:"Locations",tracking:"Track & Trace",customsHelp:"Customs Help",track:"Track",ship:"Ship Now",quickQuote:"Quick Quote"},
    de: {home:"Startseite",services:"Dienstleistungen",freight:"Fracht",customs:"Zoll",logistics:"Logistik",about:"Über uns",contact:"Kontakt",locations:"Standorte",tracking:"Sendungsverfolgung",customsHelp:"Zollhilfe",track:"Verfolgen",ship:"Jetzt versenden",quickQuote:"Schnellangebot"},
    fr: {home:"Accueil",services:"Services",freight:"Fret",customs:"Douanes",logistics:"Logistique",about:"À propos",contact:"Contact",locations:"Agences",tracking:"Suivi",customsHelp:"Aide douanière",track:"Suivre",ship:"Envoyer",quickQuote:"Devis rapide"},
    ru: {home:"Главная",services:"Услуги",freight:"Грузоперевозки",customs:"Таможня",logistics:"Логистика",about:"О компании",contact:"Контакты",locations:"Отделения",tracking:"Отслеживание",customsHelp:"Помощь по таможне",track:"Отследить",ship:"Отправить",quickQuote:"Быстрый расчёт"},
    zh: {home:"首页",services:"服务",freight:"货运",customs:"海关",logistics:"物流",about:"关于我们",contact:"联系",locations:"网点",tracking:"货件追踪",customsHelp:"海关帮助",track:"追踪",ship:"立即寄件",quickQuote:"快速报价"}
  };
  const commonText = {
    "Contact Us":{de:"Kontakt",fr:"Contactez-nous",ru:"Связаться с нами",zh:"联系我们"},
    "We're here to help. Reach out to our team for any shipping, logistics, or customs inquiries.":{de:"Wir helfen Ihnen gerne. Kontaktieren Sie unser Team bei Fragen zu Versand, Logistik oder Zoll.",fr:"Nous sommes là pour vous aider. Contactez notre équipe pour toute question concernant l’expédition, la logistique ou les douanes.",ru:"Мы готовы помочь. Свяжитесь с нашей командой по вопросам доставки, логистики или таможни.",zh:"我们随时为您提供帮助。如有运输、物流或海关方面的问题，请联系我们。"},
    "Get in Touch":{de:"Kontakt aufnehmen",fr:"Nous contacter",ru:"Свяжитесь с нами",zh:"联系我们"},
    "Use the details below to contact the appropriate department. We respond within 24 hours.":{de:"Nutzen Sie die folgenden Angaben, um die zuständige Abteilung zu kontaktieren. Wir antworten innerhalb von 24 Stunden.",fr:"Utilisez les coordonnées ci-dessous pour contacter le service concerné. Nous répondons sous 24 heures.",ru:"Используйте приведённые ниже контакты, чтобы связаться с нужным отделом. Мы ответим в течение 24 часов.",zh:"请使用以下联系方式联系相应部门。我们将在24小时内回复。"},
    "Headquarters":{de:"Hauptsitz",fr:"Siège social",ru:"Штаб-квартира",zh:"总部"},
    "Send Us a Message":{de:"Senden Sie uns eine Nachricht",fr:"Envoyez-nous un message",ru:"Отправьте нам сообщение",zh:"给我们留言"},
    "Full Name":{de:"Vollständiger Name",fr:"Nom complet",ru:"Полное имя",zh:"姓名"},
    "Email Address":{de:"E-Mail-Adresse",fr:"Adresse e-mail",ru:"Электронная почта",zh:"电子邮箱"},
    "Department":{de:"Abteilung",fr:"Service",ru:"Отдел",zh:"部门"},
    "Customer Support":{de:"Kundendienst",fr:"Service client",ru:"Поддержка клиентов",zh:"客户支持"},
    "Sales & Quotes":{de:"Vertrieb und Angebote",fr:"Ventes et devis",ru:"Продажи и расчёты",zh:"销售与报价"},
    "Customs & Compliance":{de:"Zoll und Compliance",fr:"Douanes et conformité",ru:"Таможня и соблюдение требований",zh:"海关与合规"},
    "Logistics Solutions":{de:"Logistiklösungen",fr:"Solutions logistiques",ru:"Логистические решения",zh:"物流解决方案"},
    "Other":{de:"Sonstiges",fr:"Autre",ru:"Другое",zh:"其他"},
    "Message":{de:"Nachricht",fr:"Message",ru:"Сообщение",zh:"留言"},
    "Send Message":{de:"Nachricht senden",fr:"Envoyer le message",ru:"Отправить сообщение",zh:"发送留言"},
    "Customer Support":{de:"Kundendienst",fr:"Assistance client",ru:"Поддержка клиентов",zh:"客户支持"},
    "How Can We Help?":{de:"Wie können wir helfen?",fr:"Comment pouvons-nous vous aider ?",ru:"Чем мы можем помочь?",zh:"我们能如何帮助您？"},
    "Support Channels":{de:"Supportkanäle",fr:"Canaux d’assistance",ru:"Каналы поддержки",zh:"支持渠道"},
    "Choose the contact method that works best for your enquiry.":{de:"Wählen Sie den Kontaktweg, der am besten zu Ihrer Anfrage passt.",fr:"Choisissez le moyen de contact qui convient le mieux à votre demande.",ru:"Выберите наиболее удобный способ связи.",zh:"请选择最适合您咨询的联系方式。"},
    "Email Support":{de:"E-Mail-Support",fr:"Assistance par e-mail",ru:"Поддержка по электронной почте",zh:"电子邮件支持"},
    "Phone Support":{de:"Telefonischer Support",fr:"Assistance téléphonique",ru:"Телефонная поддержка",zh:"电话支持"},
    "Live Support Chat":{de:"Live-Support-Chat",fr:"Chat d’assistance en direct",ru:"Онлайн-чат поддержки",zh:"在线客服聊天"},
    "Start a Chat":{de:"Chat starten",fr:"Démarrer le chat",ru:"Начать чат",zh:"开始聊天"},
    "Submit a Ticket":{de:"Ticket einreichen",fr:"Soumettre un ticket",ru:"Отправить заявку",zh:"提交工单"},
    "Frequently Asked Questions":{de:"Häufig gestellte Fragen",fr:"Questions fréquentes",ru:"Часто задаваемые вопросы",zh:"常见问题"},
    "Subject":{de:"Betreff",fr:"Objet",ru:"Тема",zh:"主题"},
    "Submit Ticket":{de:"Ticket senden",fr:"Envoyer le ticket",ru:"Отправить заявку",zh:"提交工单"},
    "Quick Shipping Quote":{de:"Schnelles Versandangebot",fr:"Devis d’expédition rapide",ru:"Быстрый расчёт доставки",zh:"快速运输报价"},
    "Get an instant estimate for your shipment – no commitment, just fast numbers.":{de:"Erhalten Sie sofort eine Schätzung für Ihre Sendung – unverbindlich und schnell.",fr:"Obtenez immédiatement une estimation de votre envoi, sans engagement.",ru:"Получите предварительную оценку стоимости доставки без обязательств.",zh:"立即获取货件费用估算，无需承诺，快速便捷。"},
    "Estimate Your Cost":{de:"Kosten schätzen",fr:"Estimez vos frais",ru:"Рассчитать стоимость",zh:"估算费用"},
    "From Country":{de:"Abgangsland",fr:"Pays de départ",ru:"Страна отправления",zh:"寄件国家"},
    "From City":{de:"Abgangsstadt",fr:"Ville de départ",ru:"Город отправления",zh:"寄件城市"},
    "To Country":{de:"Zielland",fr:"Pays de destination",ru:"Страна назначения",zh:"目的地国家"},
    "To City":{de:"Zielstadt",fr:"Ville de destination",ru:"Город назначения",zh:"目的地城市"},
    "Weight (kg)":{de:"Gewicht (kg)",fr:"Poids (kg)",ru:"Вес (кг)",zh:"重量（公斤）"},
    "Package Type":{de:"Paketart",fr:"Type de colis",ru:"Тип отправления",zh:"包裹类型"},
    "Calculate Quote":{de:"Angebot berechnen",fr:"Calculer le devis",ru:"Рассчитать стоимость",zh:"计算报价"},
    "Estimated Shipping Cost":{de:"Geschätzte Versandkosten",fr:"Coût d’expédition estimé",ru:"Расчётная стоимость доставки",zh:"预估运费"},
    "Display currency":{de:"Währung anzeigen",fr:"Afficher la devise",ru:"Показать валюту",zh:"显示货币"},
    "Your Name":{de:"Ihr Name",fr:"Votre nom",ru:"Ваше имя",zh:"您的姓名"},
    "Phone (Optional)":{de:"Telefon (optional)",fr:"Téléphone (facultatif)",ru:"Телефон (необязательно)",zh:"电话（选填）"},
    "Additional Details (Optional)":{de:"Weitere Angaben (optional)",fr:"Détails supplémentaires (facultatif)",ru:"Дополнительные сведения (необязательно)",zh:"补充信息（选填）"},
    "Send Exact Quote Request":{de:"Verbindliches Angebot anfragen",fr:"Demander un devis précis",ru:"Запросить точный расчёт",zh:"提交准确报价请求"},
    "Tracking details are displayed as shipment updates are recorded in our system. The availability and timing of updates depend on the information received for each shipment.": {
      de: "Sendungsverfolgungsdetails werden angezeigt, sobald Aktualisierungen in unserem System erfasst sind. Ob und wann Aktualisierungen verfügbar sind, hängt von den Informationen ab, die wir zur jeweiligen Sendung erhalten.",
      fr: "Les détails du suivi s’affichent au fur et à mesure que les mises à jour sont enregistrées dans notre système. Leur disponibilité et leur délai dépendent des informations reçues pour chaque envoi.",
      ru: "Сведения об отслеживании отображаются по мере регистрации обновлений в нашей системе. Наличие и время появления обновлений зависят от информации, полученной по каждому отправлению.",
      zh: "系统记录货件更新后，追踪详情便会显示。更新是否可用以及显示时间取决于我们收到的每件货件信息。"
    },
    "Shipment information, clearly presented": {
      de: "Sendungsinformationen klar dargestellt",
      fr: "Informations d’expédition présentées clairement",
      ru: "Информация об отправлении в понятном виде",
      zh: "清晰呈现货件信息"
    },
    "VELOX GLOBAL ROUTE": {
      de: "VELOX GLOBALE ROUTE",
      fr: "ITINÉRAIRE MONDIAL VELOX",
      ru: "ГЛОБАЛЬНЫЙ МАРШРУТ VELOX",
      zh: "VELOX 全球路线"
    },
    "ROUTE SIMULATION": {
      de: "ROUTENSIMULATION",
      fr: "SIMULATION D’ITINÉRAIRE",
      ru: "МОДЕЛИРОВАНИЕ МАРШРУТА",
      zh: "路线模拟"
    }
  };

  const additionalText = {
  "Track Your Shipment Online": {
    "de": "Sendung online verfolgen",
    "fr": "Suivre votre envoi en ligne",
    "ru": "Отслеживайте отправление онлайн",
    "zh": "在线追踪您的货件"
  },
  "Track Your": {
    "de": "Verfolgen Sie Ihre",
    "fr": "Suivez votre",
    "ru": "Отследите вашу",
    "zh": "追踪您的"
  },
  "Shipment": {
    "de": "Sendung",
    "fr": "Envoi",
    "ru": "Отправление",
    "zh": "货件"
  },
  "Enter your Velox tracking number to view the latest shipment status and recorded tracking updates.": {
    "de": "Geben Sie Ihre Velox-Sendungsnummer ein, um den aktuellen Status und erfasste Sendungsaktualisierungen anzuzeigen.",
    "fr": "Saisissez votre numéro de suivi Velox pour consulter le statut actuel et les mises à jour enregistrées.",
    "ru": "Введите номер отслеживания Velox, чтобы просмотреть текущий статус и зарегистрированные обновления.",
    "zh": "输入您的 Velox 追踪号码，查看最新货件状态和已记录的追踪更新。"
  },
  "Searching shipment records...": {
    "de": "Sendungsdaten werden gesucht …",
    "fr": "Recherche des informations d’expédition…",
    "ru": "Поиск данных об отправлении…",
    "zh": "正在搜索货件记录…"
  },
  "Frequently Asked Questions": {
    "de": "Häufig gestellte Fragen",
    "fr": "Questions fréquentes",
    "ru": "Часто задаваемые вопросы",
    "zh": "常见问题"
  },
  "How do I track my package?": {
    "de": "Wie verfolge ich mein Paket?",
    "fr": "Comment suivre mon colis ?",
    "ru": "Как отследить посылку?",
    "zh": "如何追踪我的包裹？"
  },
  "What does a tracking number look like?": {
    "de": "Wie sieht eine Sendungsnummer aus?",
    "fr": "À quoi ressemble un numéro de suivi ?",
    "ru": "Как выглядит номер отслеживания?",
    "zh": "追踪号码是什么样的？"
  },
  "Why is my tracking number not working?": {
    "de": "Warum funktioniert meine Sendungsnummer nicht?",
    "fr": "Pourquoi mon numéro de suivi ne fonctionne-t-il pas ?",
    "ru": "Почему мой номер отслеживания не работает?",
    "zh": "为什么我的追踪号码无法使用？"
  },
  "Can I track multiple shipments at once?": {
    "de": "Kann ich mehrere Sendungen gleichzeitig verfolgen?",
    "fr": "Puis-je suivre plusieurs envois à la fois ?",
    "ru": "Можно ли одновременно отслеживать несколько отправлений?",
    "zh": "我可以同时追踪多个货件吗？"
  },
  "Search each shipment separately using its individual tracking number.": {
    "de": "Suchen Sie jede Sendung separat mit ihrer jeweiligen Sendungsnummer.",
    "fr": "Recherchez chaque envoi séparément à l’aide de son propre numéro de suivi.",
    "ru": "Ищите каждое отправление отдельно по его номеру отслеживания.",
    "zh": "请使用各自的追踪号码分别查询每件货物。"
  },
  "Shipment information, clearly presented": {
    "de": "Sendungsinformationen klar dargestellt",
    "fr": "Informations d’expédition présentées clairement",
    "ru": "Информация об отправлении в понятном виде",
    "zh": "清晰呈现货件信息"
  },
  "Quick Links": {
    "de": "Direktlinks",
    "fr": "Liens rapides",
    "ru": "Быстрые ссылки",
    "zh": "快捷链接"
  },
  "Track a Shipment": {
    "de": "Sendung verfolgen",
    "fr": "Suivre un envoi",
    "ru": "Отследить отправление",
    "zh": "追踪货件"
  },
  "Book a Shipment": {
    "de": "Sendung buchen",
    "fr": "Réserver un envoi",
    "ru": "Оформить отправление",
    "zh": "办理寄件"
  },
  "Customer Service": {
    "de": "Kundenservice",
    "fr": "Service client",
    "ru": "Служба поддержки",
    "zh": "客户服务"
  },
  "Contact Us": {
    "de": "Kontakt",
    "fr": "Contactez-nous",
    "ru": "Связаться с нами",
    "zh": "联系我们"
  },
  "Help Center": {
    "de": "Hilfe-Center",
    "fr": "Centre d’aide",
    "ru": "Центр помощи",
    "zh": "帮助中心"
  },
  "Claims & Returns": {
    "de": "Schadensmeldungen und Rücksendungen",
    "fr": "Réclamations et retours",
    "ru": "Претензии и возвраты",
    "zh": "索赔与退货"
  },
  "Submit a Ticket": {
    "de": "Ticket einreichen",
    "fr": "Soumettre un ticket",
    "ru": "Отправить заявку",
    "zh": "提交工单"
  },
  "Delivery Alerts": {
    "de": "Zustellbenachrichtigungen",
    "fr": "Alertes de livraison",
    "ru": "Уведомления о доставке",
    "zh": "配送提醒"
  },
  "Company": {
    "de": "Unternehmen",
    "fr": "Entreprise",
    "ru": "Компания",
    "zh": "公司"
  },
  "About Velox": {
    "de": "Über Velox",
    "fr": "À propos de Velox",
    "ru": "О компании Velox",
    "zh": "关于 Velox"
  },
  "Newsroom": {
    "de": "Pressebereich",
    "fr": "Actualités",
    "ru": "Новости компании",
    "zh": "新闻中心"
  },
  "Careers": {
    "de": "Karriere",
    "fr": "Carrières",
    "ru": "Карьера",
    "zh": "招聘"
  },
  "Privacy Policy": {
    "de": "Datenschutzerklärung",
    "fr": "Politique de confidentialité",
    "ru": "Политика конфиденциальности",
    "zh": "隐私政策"
  },
  "Terms of Use": {
    "de": "Nutzungsbedingungen",
    "fr": "Conditions d’utilisation",
    "ru": "Условия использования",
    "zh": "使用条款"
  },
  "Accessibility": {
    "de": "Barrierefreiheit",
    "fr": "Accessibilité",
    "ru": "Доступность",
    "zh": "无障碍访问"
  },
  "Track & Trace": {
    "de": "Sendungsverfolgung",
    "fr": "Suivi des envois",
    "ru": "Отслеживание отправлений",
    "zh": "货件追踪"
  },
  "Ship Now": {
    "de": "Jetzt versenden",
    "fr": "Expédier maintenant",
    "ru": "Отправить сейчас",
    "zh": "立即寄件"
  },
  "Quick Quote": {
    "de": "Schnellangebot",
    "fr": "Devis rapide",
    "ru": "Быстрый расчёт",
    "zh": "快速报价"
  },
  "Create Your": {
    "de": "Erstellen Sie Ihre",
    "fr": "Créez votre",
    "ru": "Создайте ваше",
    "zh": "创建您的"
  },
  "Shipment Information": {
    "de": "Sendungsinformationen",
    "fr": "Informations sur l’envoi",
    "ru": "Информация об отправлении",
    "zh": "货件信息"
  },
  "Sender Information": {
    "de": "Angaben zum Absender",
    "fr": "Informations sur l’expéditeur",
    "ru": "Данные отправителя",
    "zh": "寄件人信息"
  },
  "Receiver Information": {
    "de": "Angaben zum Empfänger",
    "fr": "Informations sur le destinataire",
    "ru": "Данные получателя",
    "zh": "收件人信息"
  },
  "Package Details": {
    "de": "Paketdetails",
    "fr": "Détails du colis",
    "ru": "Сведения о посылке",
    "zh": "包裹详情"
  },
  "Service Selection": {
    "de": "Serviceauswahl",
    "fr": "Sélection du service",
    "ru": "Выбор услуги",
    "zh": "服务选择"
  },
  "Service Type": {
    "de": "Serviceart",
    "fr": "Type de service",
    "ru": "Тип услуги",
    "zh": "服务类型"
  },
  "Delivery Speed": {
    "de": "Liefergeschwindigkeit",
    "fr": "Vitesse de livraison",
    "ru": "Скорость доставки",
    "zh": "配送速度"
  },
  "Reset": {
    "de": "Zurücksetzen",
    "fr": "Réinitialiser",
    "ru": "Сбросить",
    "zh": "重置"
  },
  "Submit Shipment Request": {
    "de": "Versandanfrage senden",
    "fr": "Envoyer la demande d’expédition",
    "ru": "Отправить запрос на отправку",
    "zh": "提交寄件请求"
  },
  "About Velox Logistics": {
    "de": "Über Velox Logistics",
    "fr": "À propos de Velox Logistics",
    "ru": "О компании Velox Logistics",
    "zh": "关于 Velox Logistics"
  },
  "Connecting the": {
    "de": "Wir verbinden die",
    "fr": "Connecter le",
    "ru": "Соединяем",
    "zh": "连接"
  },
  "World": {
    "de": "Welt",
    "fr": "monde",
    "ru": "мир",
    "zh": "世界"
  },
  "One Shipment at a Time": {
    "de": "Eine Sendung nach der anderen",
    "fr": "Un envoi à la fois",
    "ru": "Шаг за шагом, отправление за отправлением",
    "zh": "一次一件货物"
  },
  "WHO WE ARE": {
    "de": "WER WIR SIND",
    "fr": "QUI SOMMES-NOUS",
    "ru": "КТО МЫ",
    "zh": "关于我们"
  },
  "OUR VALUES": {
    "de": "UNSERE WERTE",
    "fr": "NOS VALEURS",
    "ru": "НАШИ ЦЕННОСТИ",
    "zh": "我们的价值观"
  },
  "Speed": {
    "de": "Geschwindigkeit",
    "fr": "Rapidité",
    "ru": "Скорость",
    "zh": "速度"
  },
  "Reliability": {
    "de": "Zuverlässigkeit",
    "fr": "Fiabilité",
    "ru": "Надёжность",
    "zh": "可靠性"
  },
  "Customer First": {
    "de": "Kunden zuerst",
    "fr": "Le client d’abord",
    "ru": "Клиент прежде всего",
    "zh": "客户至上"
  },
  "Sustainability": {
    "de": "Nachhaltigkeit",
    "fr": "Durabilité",
    "ru": "Устойчивое развитие",
    "zh": "可持续发展"
  },
  "OUR SERVICES": {
    "de": "UNSERE LEISTUNGEN",
    "fr": "NOS SERVICES",
    "ru": "НАШИ УСЛУГИ",
    "zh": "我们的服务"
  },
  "Complete": {
    "de": "Umfassende",
    "fr": "Des solutions",
    "ru": "Комплексные",
    "zh": "全面"
  },
  "Solutions": {
    "de": "Lösungen",
    "fr": "solutions",
    "ru": "решения",
    "zh": "解决方案"
  },
  "WHAT WE OFFER": {
    "de": "WAS WIR ANBIETEN",
    "fr": "CE QUE NOUS PROPOSONS",
    "ru": "ЧТО МЫ ПРЕДЛАГАЕМ",
    "zh": "我们的服务内容"
  },
  "Express Shipping": {
    "de": "Expressversand",
    "fr": "Expédition express",
    "ru": "Экспресс-доставка",
    "zh": "国际快递"
  },
  "Freight Forwarding": {
    "de": "Frachtspedition",
    "fr": "Transport de fret",
    "ru": "Экспедирование грузов",
    "zh": "货运代理"
  },
  "Customs Clearance": {
    "de": "Zollabfertigung",
    "fr": "Dédouanement",
    "ru": "Таможенное оформление",
    "zh": "清关服务"
  },
  "Warehousing & Distribution": {
    "de": "Lagerung und Distribution",
    "fr": "Entreposage et distribution",
    "ru": "Складирование и дистрибуция",
    "zh": "仓储与配送"
  },
  "Supply Chain Solutions": {
    "de": "Lieferkettenlösungen",
    "fr": "Solutions de chaîne logistique",
    "ru": "Решения для цепочек поставок",
    "zh": "供应链解决方案"
  },
  "Global Network": {
    "de": "Globales Netzwerk",
    "fr": "Réseau mondial",
    "ru": "Глобальная сеть",
    "zh": "全球网络"
  },
  "WHY CHOOSE VELOX": {
    "de": "WARUM VELOX",
    "fr": "POURQUOI VELOX",
    "ru": "ПОЧЕМУ VELOX",
    "zh": "选择 VELOX 的理由"
  }
};
  Object.keys(additionalText).forEach(function (key) { if (!commonText[key]) commonText[key] = additionalText[key]; });
  function normalizeLanguage(value) {
    const code = String(value || "en").toLowerCase();
    if (code === "ch" || code === "zh-cn" || code === "zh-hans") return "zh";
    return supported.includes(code) ? code : "en";
  }
  function translateCommonText(lang, root) {
    const language = normalizeLanguage(lang);
    const scope = root && root.nodeType ? root : document.body;
    if (!scope) return;
    if (scope.nodeType === Node.TEXT_NODE && scope.textContent.trim()) {
      const original = scope.__veloxOriginalText ?? scope.textContent.trim();
      scope.__veloxOriginalText = original;
      const translated = commonText[original] && commonText[original][language];
      const nextValue = scope.textContent.replace(scope.textContent.trim(), translated || original);
      if (scope.textContent !== nextValue) scope.textContent = nextValue;
      return;
    }
    const attrs = ["placeholder", "aria-label", "title"];
    const elements = [];
    if (scope.nodeType === Node.ELEMENT_NODE) elements.push(scope);
    if (scope.querySelectorAll) elements.push(...scope.querySelectorAll("*"));
    elements.forEach(function (el) {
      attrs.forEach(function (attr) {
        if (!el.hasAttribute(attr)) return;
        const dataKey = "data-velox-original-" + attr;
        const original = el.getAttribute(dataKey) ?? el.getAttribute(attr);
        if (!el.hasAttribute(dataKey)) el.setAttribute(dataKey, original);
        const translated = commonText[original] && commonText[original][language];
        const nextValue = translated || original;
        if (el.getAttribute(attr) !== nextValue) el.setAttribute(attr, nextValue);
      });
      el.childNodes.forEach(function (node) {
        if (node.nodeType !== Node.TEXT_NODE || !node.textContent.trim()) return;
        const original = node.__veloxOriginalText ?? node.textContent.trim();
        node.__veloxOriginalText = original;
        const translated = commonText[original] && commonText[original][language];
        const nextValue = node.textContent.replace(node.textContent.trim(), translated || original);
        if (node.textContent !== nextValue) node.textContent = nextValue;
      });
    });
  }
    nav.ch = nav.zh;
  const routeKeys = {
    "index.html":"home","services.html":"services","freight.html":"freight","customs.html":"customs",
    "logistics.html":"logistics","about.html":"about","support.html":"contact","contact.html":"contact",
    "locations.html":"locations","tracking.html":"tracking","quick-quote.html":"quickQuote"
  };
  function getLanguage() {
    try { const value = localStorage.getItem(STORAGE_KEY); if (supported.includes(value)) return value; } catch (_) {}
    return "en";
  }
  function ensureLanguageSelector() {
    if (document.querySelector("#langSelect,#mobileLangSelect,#mobileLanguageSelector,.country-select,.drawer-language-select,.lang-select,.velox-language-switcher")) return;
    const host = document.querySelector(".nav-actions") || document.querySelector(".main-nav .container") || document.querySelector(".navlinks") || document.querySelector("header");
    if (!host) return;
    const select = document.createElement("select");
    select.className = "velox-language-switcher lang-select";
    select.setAttribute("aria-label", "Choose website language");
    select.style.cssText = "padding:8px 9px;border:1px solid #d8e0e9;border-radius:5px;background:#fff;color:#24364b;font:600 11px Inter,Arial,sans-serif;max-width:118px";
    [["en","English"],["de","Deutsch"],["fr","Français"],["ru","Русский"],["zh","中文"]].forEach(function (item) {
      const option = document.createElement("option"); option.value = item[0]; option.textContent = item[1]; select.appendChild(option);
    });
    host.insertBefore(select, host.firstChild);
  }
  function setSelectors(lang) {
    document.querySelectorAll("#langSelect,#mobileLangSelect,#mobileLanguageSelector,.country-select,.drawer-language-select,.lang-select,.velox-language-switcher").forEach(function (select) {
      const desired = lang === "zh" && [...select.options].some(option => option.value === "ch") ? "ch" : lang === "ch" && [...select.options].some(option => option.value === "zh") ? "zh" : lang;
      if ([...select.options].some(option => option.value === desired)) select.value = desired;
    });
  }
  function translateNavigation(lang) {
    const words = nav[lang] || nav.en;
    document.querySelectorAll(".nav-links a[href],.nav-actions a[href],.navlinks a[href],.mobile-drawer-quote").forEach(function (link) {
      const href = (link.getAttribute("href") || "").split("#")[0].split("?")[0].split("/").pop();
      let key = routeKeys[href];
      if (link.classList.contains("mobile-drawer-quote")) key = href === "quick-quote.html" ? "quickQuote" : "ship";
      if (link.classList.contains("btn-track")) key = "track";
      if (link.classList.contains("btn-ship")) key = "ship";
      if (!key || !words[key]) return;
      const textNode = [...link.childNodes].find(node => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
      if (textNode) textNode.textContent = " " + words[key] + " ";
      else if (!link.querySelector("i,svg")) link.textContent = words[key];
    });
  }
  function apply(lang, persist) {
    if (!supported.includes(lang)) lang = "en";
    setSelectors(lang);
    document.documentElement.lang = normalizeLanguage(lang);
    translateNavigation(lang);
    translateCommonText(lang);
    if (persist) { try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) {} }
    if (typeof window.changeLanguage === "function") {
      try { window.changeLanguage(false, lang); } catch (_) { try { window.changeLanguage(); } catch (_) {} }
    }
  }
  document.addEventListener("change", function (event) {
    const select = event.target;
    if (!select.matches("#langSelect,#mobileLangSelect,#mobileLanguageSelector,.country-select,.drawer-language-select,.lang-select,.velox-language-switcher")) return;
    apply(select.value, true);
  });
  let translationObserverStarted = false;
  function startTranslationObserver() {
    if (translationObserverStarted || !document.body || typeof MutationObserver === "undefined") return;
    translationObserverStarted = true;
    const observer = new MutationObserver(function (records) {
      const lang = getLanguage();
      records.forEach(function (record) {
        record.addedNodes.forEach(function (node) {
          if (node.nodeType === Node.ELEMENT_NODE || node.nodeType === Node.TEXT_NODE) {
            translateCommonText(lang, node);
          }
        });
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }
  document.addEventListener("DOMContentLoaded", function () {
    ensureLanguageSelector();
    const lang = getLanguage();
    apply(lang, false);
    startTranslationObserver();
  });
  if (document.readyState !== "loading") {
    ensureLanguageSelector();
    apply(getLanguage(), false);
    startTranslationObserver();
  }
  window.veloxSetLanguage = function (lang) { apply(lang, true); };
})();