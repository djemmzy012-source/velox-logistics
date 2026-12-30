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

  Object.assign(commonText, {
    "Skip to content":{de:"Zum Inhalt springen",fr:"Aller au contenu",ru:"Перейти к содержимому",zh:"跳转到正文"},
    "Velox Logistics · Website information":{de:"Velox Logistics · Website-Informationen",fr:"Velox Logistics · Informations sur le site",ru:"Velox Logistics · Информация о сайте",zh:"Velox Logistics · 网站信息"},
    "Accessibility Statement":{de:"Erklärung zur Barrierefreiheit",fr:"Déclaration d’accessibilité",ru:"Заявление о доступности",zh:"无障碍声明"},
    "Our commitment to making the Velox Logistics website usable and accessible.":{de:"Unser Engagement für eine benutzerfreundliche und barrierefreie Velox-Logistics-Website.",fr:"Notre engagement à rendre le site Velox Logistics utilisable et accessible.",ru:"Наше стремление сделать сайт Velox Logistics удобным и доступным.",zh:"我们致力于让 Velox Logistics 网站易于使用且无障碍。"},
    "Our approach":{de:"Unser Ansatz",fr:"Notre approche",ru:"Наш подход",zh:"我们的做法"},
    "Ongoing improvements":{de:"Kontinuierliche Verbesserungen",fr:"Améliorations continues",ru:"Постоянные улучшения",zh:"持续改进"},
    "Report an accessibility issue":{de:"Ein Barrierefreiheitsproblem melden",fr:"Signaler un problème d’accessibilité",ru:"Сообщить о проблеме доступности",zh:"报告无障碍问题"},
    "Statement status":{de:"Status der Erklärung",fr:"Statut de la déclaration",ru:"Статус заявления",zh:"声明状态"},
    "Privacy":{de:"Datenschutz",fr:"Confidentialité",ru:"Конфиденциальность",zh:"隐私"},
    "Terms":{de:"Bedingungen",fr:"Conditions",ru:"Условия",zh:"条款"},
    "Accessibility":{de:"Barrierefreiheit",fr:"Accessibilité",ru:"Доступность",zh:"无障碍访问"},
    "Claims & Returns":{de:"Schadensmeldungen und Rücksendungen",fr:"Réclamations et retours",ru:"Претензии и возвраты",zh:"索赔与退货"},
    "Report,":{de:"Melden,",fr:"Signaler,",ru:"Сообщить,",zh:"报告"},
    "Return":{de:"Zurücksenden",fr:"Retourner",ru:"Вернуть",zh:"退回"},
    "& Resolve":{de:"& lösen",fr:"et résoudre",ru:"и решить",zh:"并解决"},
    "Start a Claim":{de:"Schadensfall melden",fr:"Déposer une réclamation",ru:"Подать претензию",zh:"提交索赔"},
    "See Process":{de:"Ablauf ansehen",fr:"Voir la procédure",ru:"Посмотреть порядок",zh:"查看流程"},
    "HOW IT WORKS":{de:"SO FUNKTIONIERT ES",fr:"COMMENT ÇA MARCHE",ru:"КАК ЭТО РАБОТАЕТ",zh:"操作流程"},
    "Your":{de:"Ihr",fr:"Votre",ru:"Ваш",zh:"您的"},
    "Claim":{de:"Schadensfall",fr:"Réclamation",ru:"Претензия",zh:"索赔"},
    "Process":{de:"Ablauf",fr:"Procédure",ru:"Процесс",zh:"流程"},
    "Current Step":{de:"Aktueller Schritt",fr:"Étape actuelle",ru:"Текущий этап",zh:"当前步骤"},
    "Pending":{de:"Ausstehend",fr:"En attente",ru:"Ожидает",zh:"待处理"},
    "Review":{de:"Prüfung",fr:"Examen",ru:"Проверка",zh:"审核"},
    "Resolve":{de:"Lösung",fr:"Résolution",ru:"Решение",zh:"处理"},
    "FILE A CLAIM":{de:"SCHADENSFALL MELDEN",fr:"DÉPOSER UNE RÉCLAMATION",ru:"ПОДАТЬ ПРЕТЕНЗИЮ",zh:"提交索赔"},
    "Submit Your":{de:"Reichen Sie Ihre",fr:"Soumettez votre",ru:"Отправьте вашу",zh:"提交您的"},
    "Submit your claim enquiry securely. Our support team will review the details and follow up by email.":{de:"Senden Sie Ihre Schadensanfrage sicher. Unser Support-Team prüft die Angaben und meldet sich per E-Mail.",fr:"Envoyez votre demande de réclamation en toute sécurité. Notre équipe d’assistance examinera les détails et vous répondra par e-mail.",ru:"Безопасно отправьте запрос по претензии. Наша служба поддержки рассмотрит сведения и ответит по электронной почте.",zh:"安全提交您的索赔咨询。我们的支持团队将审核详情并通过电子邮件跟进。"},
    "Your Name":{de:"Ihr Name",fr:"Votre nom",ru:"Ваше имя",zh:"您的姓名"},
    "Email Address":{de:"E-Mail-Adresse",fr:"Adresse e-mail",ru:"Адрес электронной почты",zh:"电子邮箱"},
    "Phone Number":{de:"Telefonnummer",fr:"Numéro de téléphone",ru:"Номер телефона",zh:"电话号码"},
    "Tracking Number":{de:"Sendungsnummer",fr:"Numéro de suivi",ru:"Номер отслеживания",zh:"追踪号码"},
    "Claim Type":{de:"Art des Schadensfalls",fr:"Type de réclamation",ru:"Тип претензии",zh:"索赔类型"},
    "Lost Package":{de:"Verlorenes Paket",fr:"Colis perdu",ru:"Утерянная посылка",zh:"包裹丢失"},
    "Damaged Package":{de:"Beschädigtes Paket",fr:"Colis endommagé",ru:"Повреждённая посылка",zh:"包裹损坏"},
    "Delayed Delivery":{de:"Verspätete Zustellung",fr:"Livraison retardée",ru:"Задержка доставки",zh:"延迟送达"},
    "Stolen Package":{de:"Gestohlenes Paket",fr:"Colis volé",ru:"Украденная посылка",zh:"包裹被盗"},
    "Declared Value (USD)":{de:"Deklarierter Wert (USD)",fr:"Valeur déclarée (USD)",ru:"Заявленная стоимость (USD)",zh:"申报价值（美元）"},
    "Detailed Description":{de:"Detaillierte Beschreibung",fr:"Description détaillée",ru:"Подробное описание",zh:"详细说明"},
    "Supporting Evidence (Optional)":{de:"Belege (optional)",fr:"Pièces justificatives (facultatif)",ru:"Подтверждающие документы (необязательно)",zh:"支持材料（选填）"},
    "Reset":{de:"Zurücksetzen",fr:"Réinitialiser",ru:"Сбросить",zh:"重置"},
    "View Claim Instructions":{de:"Hinweise zur Schadensmeldung anzeigen",fr:"Voir les instructions de réclamation",ru:"Посмотреть инструкции по претензии",zh:"查看索赔说明"},
    "Your claim enquiry will be sent securely to Velox Logistics Support.":{de:"Ihre Schadensanfrage wird sicher an den Velox-Logistics-Support gesendet.",fr:"Votre demande de réclamation sera envoyée en toute sécurité à l’assistance Velox Logistics.",ru:"Ваш запрос по претензии будет безопасно отправлен в службу поддержки Velox Logistics.",zh:"您的索赔咨询将安全发送至 Velox Logistics 客户支持。"},
    "Global freight forwarding":{de:"Globales Speditionswesen",fr:"Transport international de marchandises",ru:"Международная грузовая экспедиция",zh:"全球货运代理"},
    "Freight solutions for complex supply chains.":{de:"Frachtlösungen für komplexe Lieferketten.",fr:"Des solutions de fret pour les chaînes logistiques complexes.",ru:"Грузовые решения для сложных цепочек поставок.",zh:"为复杂供应链提供货运解决方案。"},
    "Request a Freight Quote":{de:"Frachtangebot anfordern",fr:"Demander un devis de fret",ru:"Запросить расчёт стоимости перевозки",zh:"申请货运报价"},
    "Air & Ocean Freight":{de:"Luft- und Seefracht",fr:"Fret aérien et maritime",ru:"Авиаперевозки и морские перевозки",zh:"空运与海运"},
    "Contract Logistics":{de:"Kontraktlogistik",fr:"Logistique contractuelle",ru:"Контрактная логистика",zh:"合同物流"},
    "Supply Chain Solutions":{de:"Lieferkettenlösungen",fr:"Solutions de chaîne logistique",ru:"Решения для цепочек поставок",zh:"供应链解决方案"},
    "Discuss your freight requirements":{de:"Besprechen Sie Ihre Frachtanforderungen",fr:"Discutez de vos besoins en transport",ru:"Обсудите ваши требования к перевозке",zh:"咨询您的货运需求"},
    "Contact Velox Support":{de:"Velox-Support kontaktieren",fr:"Contacter l’assistance Velox",ru:"Связаться со службой поддержки Velox",zh:"联系 Velox 客户支持"},
    "Logistics coordination built around your requirements.":{de:"Logistikkoordination nach Ihren Anforderungen.",fr:"Une coordination logistique adaptée à vos besoins.",ru:"Логистическая координация с учётом ваших требований.",zh:"根据您的需求协调物流。"},
    "Discuss Your Requirements":{de:"Besprechen Sie Ihre Anforderungen",fr:"Discuter de vos besoins",ru:"Обсудить ваши требования",zh:"咨询您的需求"},
    "Logistics services and coordination":{de:"Logistikdienstleistungen und -koordination",fr:"Services et coordination logistiques",ru:"Логистические услуги и координация",zh:"物流服务与协调"},
    "Warehousing & Storage":{de:"Lagerhaltung und Lagerung",fr:"Entreposage et stockage",ru:"Складирование и хранение",zh:"仓储与存储"},
    "Inventory Coordination":{de:"Bestandskoordination",fr:"Coordination des stocks",ru:"Координация запасов",zh:"库存协调"},
    "Last-Mile Delivery":{de:"Letzte-Meile-Zustellung",fr:"Livraison du dernier kilomètre",ru:"Доставка последней мили",zh:"最后一公里配送"},
    "Supply Chain Planning":{de:"Lieferkettenplanung",fr:"Planification de la chaîne logistique",ru:"Планирование цепочки поставок",zh:"供应链规划"},
    "Distribution Coordination":{de:"Distributionskoordination",fr:"Coordination de la distribution",ru:"Координация распределения",zh:"配送协调"},
    "Order Fulfilment":{de:"Auftragsabwicklung",fr:"Traitement des commandes",ru:"Выполнение заказов",zh:"订单履行"},
    "Serving customers in 50+ countries":{de:"Kunden in über 50 Ländern",fr:"Au service de clients dans plus de 50 pays",ru:"Обслуживаем клиентов более чем в 50 странах",zh:"服务遍及 50 多个国家/地区"},
    "Global shipping, trade & business news.":{de:"Nachrichten zu globalem Versand, Handel und Wirtschaft.",fr:"Actualités du transport, du commerce et des affaires à l’échelle mondiale.",ru:"Новости мировой доставки, торговли и бизнеса.",zh:"全球运输、贸易与商业新闻。"},
    "Velox resources & company updates":{de:"Velox-Ressourcen und Unternehmensmeldungen",fr:"Ressources Velox et actualités de l’entreprise",ru:"Материалы Velox и новости компании",zh:"Velox 资源与公司动态"},
    "Shipping guidance":{de:"Versandhinweise",fr:"Conseils d’expédition",ru:"Рекомендации по отправке",zh:"寄件指南"},
    "Customs guidance":{de:"Zollhinweise",fr:"Conseils douaniers",ru:"Таможенные рекомендации",zh:"海关指南"},
    "Company updates":{de:"Unternehmensmeldungen",fr:"Actualités de l’entreprise",ru:"Новости компании",zh:"公司动态"},
    "Official Service Announcements":{de:"Offizielle Serviceankündigungen",fr:"Annonces officielles de service",ru:"Официальные объявления об услугах",zh:"官方服务公告"},
    "Service Announcements":{de:"Serviceankündigungen",fr:"Annonces de service",ru:"Объявления об услугах",zh:"服务公告"},
    "Stay informed. Stay prepared.":{de:"Bleiben Sie informiert und vorbereitet.",fr:"Restez informé et préparé.",ru:"Будьте в курсе и готовы.",zh:"及时了解，做好准备。"},
    "Current Service Status":{de:"Aktueller Servicestatus",fr:"État actuel du service",ru:"Текущий статус обслуживания",zh:"当前服务状态"},
    "Privacy Policy":{de:"Datenschutzerklärung",fr:"Politique de confidentialité",ru:"Политика конфиденциальности",zh:"隐私政策"},
    "Important:":{de:"Wichtig:",fr:"Important :",ru:"Важно:",zh:"重要提示："},
    "Information you choose to provide":{de:"Informationen, die Sie freiwillig angeben",fr:"Informations que vous choisissez de fournir",ru:"Информация, которую вы предоставляете",zh:"您选择提供的信息"},
    "Website and technical information":{de:"Website- und technische Informationen",fr:"Informations sur le site et informations techniques",ru:"Информация о сайте и технические данные",zh:"网站及技术信息"},
    "Cookies and similar technologies":{de:"Cookies und ähnliche Technologien",fr:"Cookies et technologies similaires",ru:"Файлы cookie и аналогичные технологии",zh:"Cookie 及类似技术"},
    "How information is used":{de:"Verwendung der Informationen",fr:"Utilisation des informations",ru:"Использование информации",zh:"信息的使用方式"},
    "Sharing and service providers":{de:"Weitergabe und Dienstleister",fr:"Partage et prestataires de services",ru:"Передача данных и поставщики услуг",zh:"信息共享与服务提供商"},
    "Retention and your choices":{de:"Speicherung und Ihre Wahlmöglichkeiten",fr:"Conservation et vos choix",ru:"Хранение данных и ваши возможности выбора",zh:"信息保留与您的选择"},
    "Changes to this policy":{de:"Änderungen dieser Richtlinie",fr:"Modifications de cette politique",ru:"Изменения настоящей политики",zh:"本政策的变更"},
    "Create a Shipment":{de:"Sendung erstellen",fr:"Créer un envoi",ru:"Создать отправление",zh:"创建货件"},
    "Request a Quote":{de:"Angebot anfordern",fr:"Demander un devis",ru:"Запросить расчёт",zh:"申请报价"},
    "Customer Portal":{de:"Kundenportal",fr:"Portail client",ru:"Клиентский портал",zh:"客户门户"},
    "Sign In":{de:"Anmelden",fr:"Se connecter",ru:"Войти",zh:"登录"},
    "Register Now":{de:"Jetzt registrieren",fr:"S’inscrire maintenant",ru:"Зарегистрироваться",zh:"立即注册"},
    "Help Center":{de:"Hilfe-Center",fr:"Centre d’aide",ru:"Центр помощи",zh:"帮助中心"},
    "Common Questions":{de:"Häufige Fragen",fr:"Questions fréquentes",ru:"Часто задаваемые вопросы",zh:"常见问题"},
    "Find answers to common questions or contact us directly.":{de:"Finden Sie Antworten auf häufige Fragen oder kontaktieren Sie uns direkt.",fr:"Trouvez des réponses aux questions fréquentes ou contactez-nous directement.",ru:"Найдите ответы на частые вопросы или свяжитесь с нами напрямую.",zh:"查找常见问题的答案，或直接联系我们。"},
    "Headquarters & Shared Warehousing Facilities":{de:"Hauptsitz und gemeinsam genutzte Lagerstandorte",fr:"Siège social et entrepôts partagés",ru:"Штаб-квартира и совместные складские объекты",zh:"总部及共享仓储设施"},
    "Global Headquarters":{de:"Globaler Hauptsitz",fr:"Siège mondial",ru:"Глобальная штаб-квартира",zh:"全球总部"},
    "Confirmed headquarters":{de:"Bestätigter Hauptsitz",fr:"Siège confirmé",ru:"Подтверждённая штаб-квартира",zh:"已确认的总部"},
    "Shared warehouse":{de:"Gemeinschaftslager",fr:"Entrepôt partagé",ru:"Совместный склад",zh:"共享仓库"},
    "Customer portal access is not active yet.":{de:"Der Zugang zum Kundenportal ist noch nicht aktiv.",fr:"L’accès au portail client n’est pas encore actif.",ru:"Доступ к клиентскому порталу пока не активен.",zh:"客户门户访问功能尚未启用。"},
    "Don't have an account?":{de:"Sie haben noch kein Konto?",fr:"Vous n’avez pas de compte ?",ru:"Нет учётной записи?",zh:"还没有账户？"}
  });

  Object.assign(commonText, {
    "Quick Shipping Quote":{de:"Schnelles Versandangebot",fr:"Devis d’expédition rapide",ru:"Быстрый расчёт доставки",zh:"快速运输报价"},
    "Get an instant estimate for your shipment – no commitment, just fast numbers.":{de:"Erhalten Sie sofort eine unverbindliche Kostenschätzung für Ihre Sendung.",fr:"Obtenez immédiatement une estimation sans engagement du coût de votre envoi.",ru:"Получите предварительную оценку стоимости отправления без обязательств.",zh:"立即获取货件费用估算，无需承诺。"},
    "Estimate Your Cost":{de:"Kosten schätzen",fr:"Estimer vos frais",ru:"Рассчитать стоимость",zh:"估算费用"},
    "From Country":{de:"Abgangsland",fr:"Pays de départ",ru:"Страна отправления",zh:"寄件国家"},
    "From City":{de:"Abgangsstadt",fr:"Ville de départ",ru:"Город отправления",zh:"寄件城市"},
    "To Country":{de:"Zielland",fr:"Pays de destination",ru:"Страна назначения",zh:"目的地国家"},
    "To City":{de:"Zielstadt",fr:"Ville de destination",ru:"Город назначения",zh:"目的地城市"},
    "Weight (kg)":{de:"Gewicht (kg)",fr:"Poids (kg)",ru:"Вес (кг)",zh:"重量（公斤）"},
    "Package Type":{de:"Paketart",fr:"Type de colis",ru:"Тип отправления",zh:"包裹类型"},
    "Service Level":{de:"Servicestufe",fr:"Niveau de service",ru:"Уровень обслуживания",zh:"服务等级"},
    "Calculate Quote":{de:"Angebot berechnen",fr:"Calculer le devis",ru:"Рассчитать стоимость",zh:"计算报价"},
    "Estimated Shipping Cost":{de:"Geschätzte Versandkosten",fr:"Coût d’expédition estimé",ru:"Расчётная стоимость доставки",zh:"预估运费"},
    "Display currency":{de:"Währung anzeigen",fr:"Afficher la devise",ru:"Показать валюту",zh:"显示货币"},
    "Phone (Optional)":{de:"Telefon (optional)",fr:"Téléphone (facultatif)",ru:"Телефон (необязательно)",zh:"电话（选填）"},
    "Additional Details (Optional)":{de:"Weitere Angaben (optional)",fr:"Détails supplémentaires (facultatif)",ru:"Дополнительные сведения (необязательно)",zh:"补充信息（选填）"},
    "Send Exact Quote Request":{de:"Genaue Angebotsanfrage senden",fr:"Envoyer une demande de devis détaillée",ru:"Отправить запрос точного расчёта",zh:"提交准确报价请求"},
    "Why use our quote tool?":{de:"Warum unseren Angebotsrechner nutzen?",fr:"Pourquoi utiliser notre outil de devis ?",ru:"Почему стоит воспользоваться нашим калькулятором?",zh:"为什么使用我们的报价工具？"},
    "Compare service levels":{de:"Servicestufen vergleichen",fr:"Comparer les niveaux de service",ru:"Сравнить уровни обслуживания",zh:"比较服务等级"},
    "Volume discounts available":{de:"Mengenrabatte verfügbar",fr:"Remises sur volume disponibles",ru:"Доступны скидки за объём",zh:"可享批量折扣"},
    "Customs & duties estimated":{de:"Zölle und Abgaben geschätzt",fr:"Estimation des droits et taxes",ru:"Оценка пошлин и сборов",zh:"预估关税及税费"},
    "Service availability confirmed with your formal quote":{de:"Die Serviceverfügbarkeit wird mit Ihrem verbindlichen Angebot bestätigt.",fr:"La disponibilité du service sera confirmée avec votre devis officiel.",ru:"Доступность услуги подтверждается в официальном расчёте.",zh:"服务可用性将在正式报价中确认。"},
    "Get a Free Quote":{de:"Kostenloses Angebot anfordern",fr:"Obtenir un devis gratuit",ru:"Запросить бесплатный расчёт",zh:"获取免费报价"},
    "Estimate cost to share and compare.":{de:"Schätzen Sie die Kosten zum Teilen und Vergleichen.",fr:"Estimez les coûts pour les partager et les comparer.",ru:"Оцените стоимость для обмена и сравнения.",zh:"估算费用以便分享和比较。"},
    "Submitting this form sends a quote request to Velox Logistics Support for review. It is not a confirmed quote.":{de:"Mit dem Absenden dieses Formulars wird eine Angebotsanfrage zur Prüfung an den Velox-Logistics-Support gesendet. Es handelt sich nicht um ein bestätigtes Angebot.",fr:"L’envoi de ce formulaire transmet une demande de devis à l’assistance Velox Logistics pour examen. Il ne s’agit pas d’un devis confirmé.",ru:"Отправка этой формы направляет запрос расчёта в службу поддержки Velox Logistics на рассмотрение. Это не подтверждённое предложение.",zh:"提交此表单会将报价请求发送至 Velox Logistics 客户支持审核。这并非已确认的报价。"},
    "Service Type":{de:"Serviceart",fr:"Type de service",ru:"Тип услуги",zh:"服务类型"},
    "Standard Ground":{de:"Standard-Landtransport",fr:"Transport terrestre standard",ru:"Стандартная наземная доставка",zh:"标准陆运"},
    "Express Air":{de:"Express-Luftfracht",fr:"Transport aérien express",ru:"Экспресс-авиадоставка",zh:"航空特快"},
    "International Priority":{de:"Internationale Priorität",fr:"Prioritaire international",ru:"Международная приоритетная доставка",zh:"国际优先服务"},
    "Your Email":{de:"Ihre E-Mail-Adresse",fr:"Votre adresse e-mail",ru:"Ваш адрес электронной почты",zh:"您的电子邮箱"},
    "Send Quote Request":{de:"Angebotsanfrage senden",fr:"Envoyer la demande de devis",ru:"Отправить запрос расчёта",zh:"发送报价请求"},
    "Create Your Velox Account":{de:"Erstellen Sie Ihr Velox-Konto",fr:"Créez votre compte Velox",ru:"Создайте учётную запись Velox",zh:"创建您的 Velox 账户"},
    "Account Enquiries":{de:"Fragen zum Kundenkonto",fr:"Demandes concernant le compte",ru:"Вопросы по учётной записи",zh:"账户咨询"},
    "Online account registration is not available yet.":{de:"Die Online-Kontoregistrierung ist noch nicht verfügbar.",fr:"L’inscription en ligne n’est pas encore disponible.",ru:"Онлайн-регистрация пока недоступна.",zh:"在线账户注册尚未开放。"},
    "Customer Account Access":{de:"Zugang zum Kundenkonto",fr:"Accès au compte client",ru:"Доступ к клиентскому аккаунту",zh:"客户账户访问"},
    "INITIATE RETURN":{de:"RÜCKSENDUNG EINLEITEN",fr:"INITIER UN RETOUR",ru:"ОФОРМИТЬ ВОЗВРАТ",zh:"发起退货"},
    "Start Your":{de:"Starten Sie Ihre",fr:"Commencez votre",ru:"Начните ваш",zh:"开始您的"},
    "Return":{de:"Rücksendung",fr:"Retour",ru:"Возврат",zh:"退货"},
    "Start Return":{de:"Rücksendung starten",fr:"Commencer le retour",ru:"Начать возврат",zh:"开始退货"},
    "Simple":{de:"Einfacher",fr:"Simple",ru:"Простой",zh:"简单"},
    "Follow these three easy steps to return your shipment.":{de:"Befolgen Sie diese drei einfachen Schritte, um Ihre Sendung zurückzusenden.",fr:"Suivez ces trois étapes simples pour retourner votre envoi.",ru:"Выполните три простых шага, чтобы вернуть отправление.",zh:"按照以下三个简单步骤退回货件。"},
    "Request":{de:"Anfrage",fr:"Demande",ru:"Запрос",zh:"申请"},
    "Print Label":{de:"Etikett drucken",fr:"Imprimer l’étiquette",ru:"Распечатать этикетку",zh:"打印标签"},
    "Drop Off":{de:"Abgeben",fr:"Déposer",ru:"Сдать отправление",zh:"投递"},
    "REQUEST RETURN":{de:"RÜCKSENDUNG ANFRAGEN",fr:"DEMANDER UN RETOUR",ru:"ЗАПРОСИТЬ ВОЗВРАТ",zh:"申请退货"},
    "Initiate Your":{de:"Leiten Sie Ihre",fr:"Initiez votre",ru:"Оформите ваш",zh:"发起您的"},
    "Submit a return request for review. Our support team will confirm eligibility and any applicable return instructions.":{de:"Senden Sie eine Rücksendeanfrage zur Prüfung. Unser Support-Team bestätigt die Berechtigung und gegebenenfalls geltende Rücksendehinweise.",fr:"Soumettez une demande de retour pour examen. Notre équipe confirmera l’éligibilité et les instructions applicables.",ru:"Отправьте запрос на возврат для рассмотрения. Служба поддержки подтвердит возможность возврата и соответствующие инструкции.",zh:"提交退货申请以供审核。我们的支持团队将确认是否符合条件及适用的退货说明。"},
    "Additional Comments (Optional)":{de:"Zusätzliche Kommentare (optional)",fr:"Commentaires supplémentaires (facultatif)",ru:"Дополнительные комментарии (необязательно)",zh:"补充备注（选填）"},
    "Submit Return Request":{de:"Rücksendeanfrage senden",fr:"Envoyer la demande de retour",ru:"Отправить запрос на возврат",zh:"提交退货申请"},
    "RETURN LABEL":{de:"RÜCKSENDEETIKETT",fr:"ÉTIQUETTE DE RETOUR",ru:"ЭТИКЕТКА ДЛЯ ВОЗВРАТА",zh:"退货标签"},
    "Get Your":{de:"Erhalten Sie Ihr",fr:"Obtenez votre",ru:"Получите вашу",zh:"获取您的"},
    "Return Label":{de:"Rücksendeetikett",fr:"Étiquette de retour",ru:"Этикетка для возврата",zh:"退货标签"},
    "FAQ":{de:"FAQ",fr:"FAQ",ru:"Часто задаваемые вопросы",zh:"常见问题"},
    "OUR SERVICES":{de:"UNSERE DIENSTLEISTUNGEN",fr:"NOS SERVICES",ru:"НАШИ УСЛУГИ",zh:"我们的服务"},
    "Complete":{de:"Umfassende",fr:"Complètes",ru:"Комплексные",zh:"全面"},
    "Solutions":{de:"Lösungen",fr:"Solutions",ru:"Решения",zh:"解决方案"},
    "WHAT WE OFFER":{de:"UNSER ANGEBOT",fr:"CE QUE NOUS PROPOSONS",ru:"ЧТО МЫ ПРЕДЛАГАЕМ",zh:"我们的服务内容"},
    "Express Shipping":{de:"Expressversand",fr:"Expédition express",ru:"Экспресс-доставка",zh:"特快运输"},
    "Freight Forwarding":{de:"Spedition",fr:"Transport de marchandises",ru:"Экспедирование грузов",zh:"货运代理"},
    "Customs Clearance":{de:"Zollabfertigung",fr:"Dédouanement",ru:"Таможенное оформление",zh:"清关服务"},
    "Warehousing & Distribution":{de:"Lagerhaltung und Distribution",fr:"Entreposage et distribution",ru:"Складирование и дистрибуция",zh:"仓储与配送"},
    "Supply Chain Solutions":{de:"Lieferkettenlösungen",fr:"Solutions de chaîne logistique",ru:"Решения для цепочек поставок",zh:"供应链解决方案"},
    "Sustainable Logistics":{de:"Nachhaltige Logistik",fr:"Logistique durable",ru:"Устойчивая логистика",zh:"可持续物流"},
    "WHY CHOOSE VELOX":{de:"WARUM VELOX?",fr:"POURQUOI VELOX ?",ru:"ПОЧЕМУ VELOX",zh:"为何选择 VELOX"},
    "Fast & Reliable":{de:"Schnell und zuverlässig",fr:"Rapide et fiable",ru:"Быстро и надёжно",zh:"快速可靠"},
    "Global Network":{de:"Globales Netzwerk",fr:"Réseau mondial",ru:"Глобальная сеть",zh:"全球网络"},
    "INDUSTRIES WE SERVE":{de:"BRANCHEN, DIE WIR BEDIENEN",fr:"SECTEURS QUE NOUS SERVONS",ru:"ОТРАСЛИ, КОТОРЫЕ МЫ ОБСЛУЖИВАЕМ",zh:"我们服务的行业"},
    "E-Commerce":{de:"E-Commerce",fr:"Commerce électronique",ru:"Электронная коммерция",zh:"电子商务"},
    "Automotive":{de:"Automobilindustrie",fr:"Automobile",ru:"Автомобильная промышленность",zh:"汽车行业"},
    "Healthcare":{de:"Gesundheitswesen",fr:"Santé",ru:"Здравоохранение",zh:"医疗健康"},
    "Manufacturing":{de:"Fertigung",fr:"Industrie manufacturière",ru:"Производство",zh:"制造业"},
    "HOW IT WORKS":{de:"SO FUNKTIONIERT ES",fr:"COMMENT ÇA MARCHE",ru:"КАК ЭТО РАБОТАЕТ",zh:"操作流程"},
    "Request a Quote":{de:"Angebot anfordern",fr:"Demander un devis",ru:"Запросить расчёт",zh:"申请报价"},
    "Prepare Your Shipment":{de:"Bereiten Sie Ihre Sendung vor",fr:"Préparez votre envoi",ru:"Подготовьте отправление",zh:"准备您的货件"},
    "Track Your Cargo":{de:"Verfolgen Sie Ihre Fracht",fr:"Suivez votre cargaison",ru:"Отслеживайте ваш груз",zh:"追踪您的货物"},
    "Track Your Shipment":{de:"Sendung verfolgen",fr:"Suivre votre envoi",ru:"Отследить отправление",zh:"追踪货件"},
    "SHIP NOW":{de:"JETZT VERSENDEN",fr:"EXPÉDIER MAINTENANT",ru:"ОТПРАВИТЬ СЕЙЧАС",zh:"立即寄件"},
    "Create Your":{de:"Erstellen Sie Ihre",fr:"Créez votre",ru:"Создайте ваше",zh:"创建您的"},
    "Shipment":{de:"Sendung",fr:"Envoi",ru:"Отправление",zh:"货件"},
    "START SHIPPING":{de:"VERSAND STARTEN",fr:"COMMENCER L’EXPÉDITION",ru:"НАЧАТЬ ОТПРАВКУ",zh:"开始寄件"},
    "TRACK PACKAGE":{de:"PAKET VERFOLGEN",fr:"SUIVRE LE COLIS",ru:"ОТСЛЕДИТЬ ПОСЫЛКУ",zh:"追踪包裹"},
    "Sender Information":{de:"Angaben zum Absender",fr:"Informations sur l’expéditeur",ru:"Данные отправителя",zh:"寄件人信息"},
    "Receiver Information":{de:"Angaben zum Empfänger",fr:"Informations sur le destinataire",ru:"Данные получателя",zh:"收件人信息"},
    "Package Details":{de:"Paketdetails",fr:"Détails du colis",ru:"Сведения о посылке",zh:"包裹详情"},
    "Company (Optional)":{de:"Unternehmen (optional)",fr:"Entreprise (facultatif)",ru:"Компания (необязательно)",zh:"公司（选填）"},
    "City / Postal Code":{de:"Stadt / Postleitzahl",fr:"Ville / code postal",ru:"Город / почтовый индекс",zh:"城市/邮政编码"},
    "Dimensions (L x W x H cm)":{de:"Abmessungen (L x B x H cm)",fr:"Dimensions (L x l x H cm)",ru:"Размеры (Д x Ш x В, см)",zh:"尺寸（长 x 宽 x 高，厘米）"},
    "Contents Description":{de:"Inhaltsbeschreibung",fr:"Description du contenu",ru:"Описание содержимого",zh:"物品内容说明"},
    "Declared Value (USD)":{de:"Deklarierter Wert (USD)",fr:"Valeur déclarée (USD)",ru:"Заявленная стоимость (USD)",zh:"申报价值（美元）"},
    "Service Selection":{de:"Dienstauswahl",fr:"Sélection du service",ru:"Выбор услуги",zh:"服务选择"},
    "Freight / Cargo":{de:"Fracht / Ladung",fr:"Fret / cargaison",ru:"Грузоперевозка / груз",zh:"货运/货物"},
    "Delivery Speed":{de:"Zustellgeschwindigkeit",fr:"Vitesse de livraison",ru:"Скорость доставки",zh:"配送速度"},
    "Standard (2-5 days)":{de:"Standard (2–5 Tage)",fr:"Standard (2 à 5 jours)",ru:"Стандартная (2–5 дней)",zh:"标准（2–5 天）"},
    "Express (1-2 days)":{de:"Express (1–2 Tage)",fr:"Express (1 à 2 jours)",ru:"Экспресс (1–2 дня)",zh:"特快（1–2 天）"},
    "Overnight (next day)":{de:"Über Nacht (am nächsten Tag)",fr:"Nuit (livraison le lendemain)",ru:"Ночная доставка (на следующий день)",zh:"隔夜（次日送达）"},
    "Submit Shipment Request":{de:"Versandanfrage senden",fr:"Envoyer la demande d’expédition",ru:"Отправить запрос на отправку",zh:"提交寄件申请"},
    "SHIPMENT COST ESTIMATE":{de:"VERSANDKOSTENSCHÄTZUNG",fr:"ESTIMATION DES FRAIS D’EXPÉDITION",ru:"ОЦЕНКА СТОИМОСТИ ДОСТАВКИ",zh:"运费估算"},
    "ESTIMATE ONLY — NOT AN INVOICE OR BOOKING":{de:"NUR SCHÄTZUNG — KEINE RECHNUNG ODER BUCHUNG",fr:"ESTIMATION UNIQUEMENT — NI FACTURE NI RÉSERVATION",ru:"ТОЛЬКО ОЦЕНКА — НЕ СЧЁТ И НЕ БРОНИРОВАНИЕ",zh:"仅供估算——不是发票或预订"},
    "Sender":{de:"Absender",fr:"Expéditeur",ru:"Отправитель",zh:"寄件人"},
    "Receiver":{de:"Empfänger",fr:"Destinataire",ru:"Получатель",zh:"收件人"},
    "Item":{de:"Artikel",fr:"Article",ru:"Товар",zh:"物品"},
    "Description":{de:"Beschreibung",fr:"Description",ru:"Описание",zh:"描述"},
    "Quantity":{de:"Menge",fr:"Quantité",ru:"Количество",zh:"数量"},
    "Amount":{de:"Betrag",fr:"Montant",ru:"Сумма",zh:"金额"},
    "Electronics":{de:"Elektronik",fr:"Électronique",ru:"Электроника",zh:"电子产品"},
    "Submit a Support Ticket":{de:"Support-Ticket senden",fr:"Envoyer un ticket d’assistance",ru:"Отправить запрос в поддержку",zh:"提交支持工单"},
    "Support Ticket Received":{de:"Support-Ticket erhalten",fr:"Ticket d’assistance reçu",ru:"Запрос в поддержку получен",zh:"已收到支持工单"},
    "Submit Another Ticket":{de:"Weiteres Ticket senden",fr:"Envoyer un autre ticket",ru:"Отправить ещё один запрос",zh:"提交另一个工单"}
  });

  Object.assign(commonText, {
    "CUSTOMS CLEARANCE EXPERTS":{de:"ZOLLABFERTIGUNGSEXPERTEN",fr:"EXPERTS EN DÉDOUANEMENT",ru:"ЭКСПЕРТЫ ПО ТАМОЖЕННОМУ ОФОРМЛЕНИЮ",zh:"清关专家"},
    "Seamless":{de:"Nahtlos",fr:"Fluide",ru:"Беспрепятственный",zh:"顺畅"},
    "Cross-Border":{de:"Grenzüberschreitend",fr:"Transfrontalier",ru:"Трансграничный",zh:"跨境"},
    "Clearance":{de:"Abfertigung",fr:"Dédouanement",ru:"Оформление",zh:"清关"},
    "GET CUSTOMS HELP":{de:"ZOLLHILFE ANFORDERN",fr:"OBTENIR DE L’AIDE DOUANIÈRE",ru:"ПОЛУЧИТЬ ПОМОЩЬ ПО ТАМОЖНЕ",zh:"获取海关帮助"},
    "Why Velox Customs":{de:"Warum Velox Customs",fr:"Pourquoi Velox Customs",ru:"Почему Velox Customs",zh:"为何选择 Velox 海关服务"},
    "Global":{de:"Global",fr:"Mondial",ru:"Глобальный",zh:"全球"},
    "Expertise":{de:"Fachkompetenz",fr:"Expertise",ru:"Экспертиза",zh:"专业能力"},
    "How It Works":{de:"So funktioniert es",fr:"Comment ça marche",ru:"Как это работает",zh:"操作流程"},
    "Our":{de:"Unser",fr:"Notre",ru:"Наш",zh:"我们的"},
    "Documentation":{de:"Dokumentation",fr:"Documentation",ru:"Документация",zh:"文件"},
    "Classification":{de:"Klassifizierung",fr:"Classification",ru:"Классификация",zh:"分类"},
    "Declaration":{de:"Zollanmeldung",fr:"Déclaration",ru:"Декларирование",zh:"申报"},
    "Essential":{de:"Wesentliche",fr:"Essentiels",ru:"Основные",zh:"重要"},
    "Documents":{de:"Dokumente",fr:"Documents",ru:"Документы",zh:"文件"},
    "We Handle":{de:"Die wir bearbeiten",fr:"Que nous traitons",ru:"Которые мы оформляем",zh:"我们处理的"},
    "Commercial Invoice":{de:"Handelsrechnung",fr:"Facture commerciale",ru:"Коммерческий счёт",zh:"商业发票"},
    "Packing List":{de:"Packliste",fr:"Liste de colisage",ru:"Упаковочный лист",zh:"装箱单"},
    "Certificate of Origin":{de:"Ursprungszeugnis",fr:"Certificat d’origine",ru:"Сертификат происхождения",zh:"原产地证书"},
    "HS Code Classification":{de:"HS-Code-Klassifizierung",fr:"Classification des codes SH",ru:"Классификация кодов ТН ВЭД",zh:"HS 编码分类"},
    "Bill of Lading / Air Waybill":{de:"Konnossement / Luftfrachtbrief",fr:"Connaissement / lettre de transport aérien",ru:"Коносамент / авианакладная",zh:"提单/航空运单"},
    "Free Trade Agreement Forms":{de:"Formulare für Freihandelsabkommen",fr:"Formulaires d’accord de libre-échange",ru:"Формы соглашений о свободной торговле",zh:"自由贸易协定表格"},
    "Why Choose Us":{de:"Warum wir",fr:"Pourquoi nous choisir",ru:"Почему выбирают нас",zh:"为何选择我们"},
    "Advantages":{de:"Vorteile",fr:"Avantages",ru:"Преимущества",zh:"优势"},
    "Fast Clearance":{de:"Schnelle Abfertigung",fr:"Dédouanement rapide",ru:"Быстрое таможенное оформление",zh:"快速清关"},
    "Customs Compliance Support":{de:"Unterstützung bei der Zollkonformität",fr:"Assistance à la conformité douanière",ru:"Поддержка по соблюдению таможенных требований",zh:"海关合规支持"},
    "Duty Optimization":{de:"Optimierung von Zöllen",fr:"Optimisation des droits de douane",ru:"Оптимизация пошлин",zh:"关税优化"},
    "Global Coverage":{de:"Weltweite Abdeckung",fr:"Couverture mondiale",ru:"Глобальный охват",zh:"全球覆盖"},
    "Customs Documentation Guidance":{de:"Hinweise zu Zolldokumenten",fr:"Conseils sur les documents douaniers",ru:"Рекомендации по таможенным документам",zh:"海关文件指导"},
    "Beyond Clearance":{de:"Mehr als Abfertigung",fr:"Au-delà du dédouanement",ru:"Больше, чем оформление",zh:"超越清关"},
    "Practical Customs Support":{de:"Praktische Zollunterstützung",fr:"Assistance douanière pratique",ru:"Практическая таможенная поддержка",zh:"实用海关支持"},
    "Documentation Review":{de:"Prüfung der Dokumentation",fr:"Vérification des documents",ru:"Проверка документов",zh:"文件审核"},
    "Import & Export Coordination":{de:"Import- und Exportkoordination",fr:"Coordination des importations et exportations",ru:"Координация импорта и экспорта",zh:"进出口协调"},
    "Customs Query Support":{de:"Unterstützung bei Zollanfragen",fr:"Assistance pour les demandes douanières",ru:"Помощь по таможенным запросам",zh:"海关咨询支持"},
    "Release Coordination":{de:"Koordination der Freigabe",fr:"Coordination de la mainlevée",ru:"Координация выпуска",zh:"放行协调"},
    "Ready to Ship?":{de:"Bereit zum Versand?",fr:"Prêt à expédier ?",ru:"Готовы к отправке?",zh:"准备好寄件了吗？"},
    "Let Us Handle Your Customs":{de:"Überlassen Sie uns Ihre Zollabwicklung",fr:"Confiez-nous vos formalités douanières",ru:"Доверьте нам таможенное оформление",zh:"让我们处理您的清关事宜"},
    "FREIGHT SERVICES":{de:"FRACHTDIENSTLEISTUNGEN",fr:"SERVICES DE FRET",ru:"ГРУЗОВЫЕ УСЛУГИ",zh:"货运服务"},
    "Moving cargo across borders with speed, reliability, and complete visibility.":{de:"Wir transportieren Fracht grenzüberschreitend – schnell, zuverlässig und transparent.",fr:"Transport de marchandises transfrontalier, rapide, fiable et entièrement traçable.",ru:"Перевозим грузы через границы быстро, надёжно и с полной прозрачностью.",zh:"跨境运输货物，快速、可靠且全程清晰可见。"},
    "EXPLORE FREIGHT":{de:"FRACHT ENTDECKEN",fr:"DÉCOUVRIR LE FRET",ru:"ИЗУЧИТЬ ГРУЗОПЕРЕВОЗКИ",zh:"了解货运服务"},
    "OUR FREIGHT SERVICES":{de:"UNSERE FRACHTDIENSTE",fr:"NOS SERVICES DE FRET",ru:"НАШИ ГРУЗОВЫЕ УСЛУГИ",zh:"我们的货运服务"},
    "Air Freight":{de:"Luftfracht",fr:"Fret aérien",ru:"Авиаперевозки",zh:"空运"},
    "Ocean Freight":{de:"Seefracht",fr:"Fret maritime",ru:"Морские перевозки",zh:"海运"},
    "Road Freight":{de:"Straßenfracht",fr:"Fret routier",ru:"Автомобильные перевозки",zh:"公路运输"},
    "Rail Freight":{de:"Schienengüterverkehr",fr:"Fret ferroviaire",ru:"Железнодорожные перевозки",zh:"铁路运输"},
    "Multimodal Freight":{de:"Multimodale Fracht",fr:"Fret multimodal",ru:"Мультимодальные перевозки",zh:"多式联运"},
    "Project Cargo":{de:"Projektladung",fr:"Fret de projet",ru:"Проектные грузы",zh:"项目货物"},
    "FREIGHT MODES":{de:"FRACHTVERKEHRSARTEN",fr:"MODES DE TRANSPORT",ru:"ВИДЫ ГРУЗОПЕРЕВОЗОК",zh:"货运方式"},
    "Transport":{de:"Transport",fr:"Transport",ru:"Транспорт",zh:"运输"},
    "Modes":{de:"Arten",fr:"Modes",ru:"Виды",zh:"方式"},
    "We Offer":{de:"Unser Angebot",fr:"Que nous proposons",ru:"Которые мы предлагаем",zh:"我们提供的"},
    "WHY CHOOSE VELOX FREIGHT":{de:"WARUM VELOX FRACHT",fr:"POURQUOI CHOISIR VELOX FREIGHT",ru:"ПОЧЕМУ ВЫБИРАЮТ VELOX FREIGHT",zh:"为何选择 VELOX 货运"},
    "Velox":{de:"Velox",fr:"Velox",ru:"Velox",zh:"Velox"},
    "Difference":{de:"Unterschied",fr:"Différence",ru:"Отличие",zh:"优势"},
    "Fast Transit":{de:"Schneller Transport",fr:"Transit rapide",ru:"Быстрая перевозка",zh:"快速运输"},
    "Our Freight Process":{de:"Unser Frachtprozess",fr:"Notre processus de fret",ru:"Наш процесс перевозки",zh:"我们的货运流程"},
    "Request a Freight Quote":{de:"Frachtangebot anfordern",fr:"Demander un devis de fret",ru:"Запросить расчёт стоимости перевозки",zh:"申请货运报价"},
    "Prepare Your Shipment":{de:"Bereiten Sie Ihre Sendung vor",fr:"Préparez votre envoi",ru:"Подготовьте отправление",zh:"准备您的货件"},
    "Select a Freight Mode":{de:"Wählen Sie eine Frachtart",fr:"Choisissez un mode de transport",ru:"Выберите вид перевозки",zh:"选择货运方式"},
    "Freight Solutions for Every Shipment":{de:"Frachtlösungen für jede Sendung",fr:"Des solutions de fret pour chaque envoi",ru:"Грузовые решения для каждого отправления",zh:"适合每件货物的货运方案"},
    "General Cargo":{de:"Allgemeine Fracht",fr:"Marchandises générales",ru:"Генеральные грузы",zh:"普通货物"},
    "Temperature-Sensitive Cargo":{de:"Temperaturempfindliche Fracht",fr:"Marchandises sensibles à la température",ru:"Грузы, чувствительные к температуре",zh:"温控货物"},
    "Oversized & Project Cargo":{de:"Übermaß- und Projektladung",fr:"Fret hors gabarit et fret de projet",ru:"Негабаритные и проектные грузы",zh:"超大件及项目货物"},
    "Time-Critical Shipments":{de:"Zeitkritische Sendungen",fr:"Envois urgents",ru:"Срочные отправления",zh:"时效性货件"},
    "Every mile.":{de:"Jeder Kilometer.",fr:"Chaque kilomètre.",ru:"Каждый километр.",zh:"每一英里。"},
    "take the faster route.":{de:"Nehmen Sie die schnellere Route.",fr:"choisissez l’itinéraire le plus rapide.",ru:"выбирайте более быстрый маршрут.",zh:"选择更快的路线。"},
    "Global possibilities.":{de:"Globale Möglichkeiten.",fr:"Des possibilités mondiales.",ru:"Глобальные возможности.",zh:"全球机遇。"},
    "moving smoothly.":{de:"reibungslos unterwegs.",fr:"en mouvement sans accroc.",ru:"движение без препятствий.",zh:"畅行无阻。"},
    "Move business forward.":{de:"Bringen Sie Ihr Geschäft voran.",fr:"Faites avancer votre entreprise.",ru:"Двигайте бизнес вперёд.",zh:"推动业务发展。"},
    "Create a Shipment":{de:"Sendung erstellen",fr:"Créer un envoi",ru:"Создать отправление",zh:"创建货件"},
    "Get a Quote":{de:"Angebot anfordern",fr:"Obtenir un devis",ru:"Получить расчёт",zh:"获取报价"},
    "Talk to Our Team":{de:"Sprechen Sie mit unserem Team",fr:"Parlez à notre équipe",ru:"Свяжитесь с нашей командой",zh:"联系团队"},
    "For All Shippers":{de:"Für alle Versender",fr:"Pour tous les expéditeurs",ru:"Для всех отправителей",zh:"适合所有寄件人"},
    "Document & Parcel Shipping":{de:"Dokumenten- und Paketversand",fr:"Envoi de documents et colis",ru:"Отправка документов и посылок",zh:"文件与包裹寄送"},
    "Business Only":{de:"Nur für Unternehmen",fr:"Réservé aux entreprises",ru:"Только для бизнеса",zh:"仅限企业客户"},
    "Cargo & Freight Shipping":{de:"Fracht- und Gütertransport",fr:"Transport de marchandises et de fret",ru:"Перевозка грузов",zh:"货物与货运运输"},
    "Explore Freight Services":{de:"Frachtdienste entdecken",fr:"Découvrir les services de fret",ru:"Изучить грузовые услуги",zh:"了解货运服务"},
    "What We Offer":{de:"Unser Angebot",fr:"Ce que nous proposons",ru:"Что мы предлагаем",zh:"我们的服务"},
    "Available":{de:"Verfügbar",fr:"Disponible",ru:"Доступно",zh:"可用"},
    "End-to-end logistics solutions tailored to your business needs — from small parcels to global freight.":{de:"Durchgängige Logistiklösungen für Ihre Geschäftsanforderungen – von kleinen Paketen bis zur globalen Fracht.",fr:"Des solutions logistiques complètes adaptées à vos besoins professionnels, des petits colis au fret mondial.",ru:"Комплексные логистические решения для вашего бизнеса — от небольших посылок до международных грузов.",zh:"为您的业务量身定制端到端物流解决方案，涵盖小包裹至全球货运。"},
    "Velox for Business":{de:"Velox für Unternehmen",fr:"Velox pour les entreprises",ru:"Velox для бизнеса",zh:"Velox 企业服务"},
    "Our Fleet":{de:"Unsere Flotte",fr:"Notre flotte",ru:"Наш автопарк",zh:"我们的车队"},
    "Modern Fleet,":{de:"Moderne Flotte,",fr:"Une flotte moderne,",ru:"Современный автопарк,",zh:"现代化车队，"},
    "Global Reach":{de:"Globale Reichweite",fr:"Une portée mondiale",ru:"Глобальный охват",zh:"全球覆盖"},
    "Heavy Duty Fleet":{de:"Schwerlastflotte",fr:"Flotte poids lourds",ru:"Тяжёлый автопарк",zh:"重型车队"},
    "Express Delivery":{de:"Expresszustellung",fr:"Livraison express",ru:"Экспресс-доставка",zh:"特快配送"},
    "Refrigerated Transport":{de:"Kühltransport",fr:"Transport réfrigéré",ru:"Рефрижераторные перевозки",zh:"冷藏运输"},
    "Customs Clearance":{de:"Zollabfertigung",fr:"Dédouanement",ru:"Таможенное оформление",zh:"清关服务"},
    "Integrated Supply Chain":{de:"Integrierte Lieferkette",fr:"Chaîne logistique intégrée",ru:"Интегрированная цепочка поставок",zh:"综合供应链"},
    "Streamline your supply chain with our comprehensive logistics services.":{de:"Optimieren Sie Ihre Lieferkette mit unseren umfassenden Logistikdienstleistungen.",fr:"Optimisez votre chaîne logistique grâce à nos services complets.",ru:"Оптимизируйте цепочку поставок с помощью наших комплексных логистических услуг.",zh:"通过我们的综合物流服务优化您的供应链。"},
    "Warehousing":{de:"Lagerhaltung",fr:"Entreposage",ru:"Складирование",zh:"仓储"}
  });

  Object.assign(commonText, {
    "Terms of Use":{de:"Nutzungsbedingungen",fr:"Conditions d’utilisation",ru:"Условия использования",zh:"使用条款"},
    "Conditions for accessing and using the Velox Logistics website.":{de:"Bedingungen für den Zugriff auf die Website von Velox Logistics und deren Nutzung.",fr:"Conditions d’accès et d’utilisation du site Velox Logistics.",ru:"Условия доступа к сайту Velox Logistics и его использования.",zh:"访问和使用 Velox Logistics 网站的条件。"},
    "Website notice:":{de:"Website-Hinweis:",fr:"Avis relatif au site :",ru:"Уведомление о сайте:",zh:"网站声明："},
    "Using this website":{de:"Nutzung dieser Website",fr:"Utilisation de ce site",ru:"Использование этого сайта",zh:"使用本网站"},
    "Information and estimates":{de:"Informationen und Schätzungen",fr:"Informations et estimations",ru:"Информация и расчёты",zh:"信息与估算"},
    "Shipment acceptance and restricted goods":{de:"Annahme von Sendungen und eingeschränkte Güter",fr:"Acceptation des envois et marchandises réglementées",ru:"Приём отправлений и товары с ограничениями",zh:"货件接收与限制物品"},
    "Third-party services and links":{de:"Drittanbieterdienste und Links",fr:"Services et liens tiers",ru:"Сторонние сервисы и ссылки",zh:"第三方服务与链接"},
    "Website availability and content":{de:"Verfügbarkeit und Inhalte der Website",fr:"Disponibilité et contenu du site",ru:"Доступность и содержание сайта",zh:"网站可用性与内容"},
    "Questions about these website terms can be sent to":{de:"Fragen zu diesen Website-Bedingungen können gesendet werden an",fr:"Les questions concernant les présentes conditions peuvent être envoyées à",ru:"Вопросы об условиях использования сайта можно направлять по адресу",zh:"有关本网站条款的问题可发送至"},
    "Delivery Notifications & Shipment Updates":{de:"Zustellbenachrichtigungen und Sendungsaktualisierungen",fr:"Notifications de livraison et mises à jour des envois",ru:"Уведомления о доставке и обновления отправлений",zh:"配送通知与货件更新"},
    "Shipment tracking and delivery information from Velox Logistics.":{de:"Sendungsverfolgung und Zustellinformationen von Velox Logistics.",fr:"Suivi des envois et informations de livraison de Velox Logistics.",ru:"Отслеживание отправлений и информация о доставке от Velox Logistics.",zh:"Velox Logistics 提供的货件追踪和配送信息。"},
    "Know Before You Open":{de:"Vor dem Öffnen informieren",fr:"À savoir avant d’ouvrir",ru:"Узнайте до открытия",zh:"打开前先了解"},
    "Shipment Tracking & Delivery Updates":{de:"Sendungsverfolgung und Zustellaktualisierungen",fr:"Suivi des envois et mises à jour de livraison",ru:"Отслеживание отправлений и обновления доставки",zh:"货件追踪与配送更新"},
    "Mail Preview":{de:"E-Mail-Vorschau",fr:"Aperçu de l’e-mail",ru:"Предварительный просмотр письма",zh:"邮件预览"},
    "Package Tracking":{de:"Paketverfolgung",fr:"Suivi des colis",ru:"Отслеживание посылок",zh:"包裹追踪"},
    "Mobile Ready":{de:"Für Mobilgeräte geeignet",fr:"Compatible avec les mobiles",ru:"Поддержка мобильных устройств",zh:"支持移动设备"},
    "Secure & Free":{de:"Sicher und kostenlos",fr:"Sécurisé et gratuit",ru:"Безопасно и бесплатно",zh:"安全且免费"},
    "Online Delivery Alert Enrollment":{de:"Online-Anmeldung für Zustellbenachrichtigungen",fr:"Inscription en ligne aux alertes de livraison",ru:"Онлайн-подписка на уведомления о доставке",zh:"在线注册配送提醒"},
    "Can I enroll in Delivery Alerts?":{de:"Kann ich mich für Zustellbenachrichtigungen anmelden?",fr:"Puis-je m’inscrire aux alertes de livraison ?",ru:"Могу ли я подписаться на уведомления о доставке?",zh:"我可以注册配送提醒吗？"},
    "Online enrollment is not currently available.":{de:"Eine Online-Anmeldung ist derzeit nicht verfügbar.",fr:"L’inscription en ligne n’est pas disponible actuellement.",ru:"Онлайн-регистрация в настоящее время недоступна.",zh:"目前无法在线注册。"},
    "How can I check a shipment?":{de:"Wie kann ich eine Sendung prüfen?",fr:"Comment consulter un envoi ?",ru:"Как проверить отправление?",zh:"如何查询货件？"},
    "Do I need to provide my street address?":{de:"Muss ich meine Straßenadresse angeben?",fr:"Dois-je fournir mon adresse postale ?",ru:"Нужно ли указывать свой почтовый адрес?",zh:"我需要提供街道地址吗？"},
    "Need help with a delivery?":{de:"Benötigen Sie Hilfe bei einer Zustellung?",fr:"Besoin d’aide pour une livraison ?",ru:"Нужна помощь с доставкой?",zh:"需要配送帮助吗？"},
    "Create Your Velox Account":{de:"Erstellen Sie Ihr Velox-Konto",fr:"Créez votre compte Velox",ru:"Создайте учётную запись Velox",zh:"创建您的 Velox 账户"},
    "Contact our team to ask about customer account access. Online registration is not currently available.":{de:"Kontaktieren Sie unser Team, um Zugang zu einem Kundenkonto anzufragen. Die Online-Registrierung ist derzeit nicht verfügbar.",fr:"Contactez notre équipe pour demander l’accès à un compte client. L’inscription en ligne n’est pas disponible actuellement.",ru:"Свяжитесь с нашей командой, чтобы узнать о доступе к клиентскому аккаунту. Онлайн-регистрация сейчас недоступна.",zh:"请联系我们的团队咨询客户账户访问事宜。目前无法在线注册。"},
    "Account Enquiries":{de:"Fragen zum Kundenkonto",fr:"Demandes concernant le compte",ru:"Вопросы по учётной записи",zh:"账户咨询"},
    "Please do not enter passwords or sensitive account information on this page. No account will be created here.":{de:"Geben Sie auf dieser Seite keine Passwörter oder vertraulichen Kontoinformationen ein. Hier wird kein Konto erstellt.",fr:"Ne saisissez pas de mot de passe ni d’informations sensibles sur cette page. Aucun compte ne sera créé ici.",ru:"Не вводите пароли или конфиденциальные данные аккаунта на этой странице. Здесь учётная запись не создаётся.",zh:"请勿在此页面输入密码或敏感账户信息。此处不会创建账户。"},
    "Customer portal access is not currently available online.":{de:"Der Zugang zum Kundenportal ist derzeit online nicht verfügbar.",fr:"L’accès au portail client n’est actuellement pas disponible en ligne.",ru:"Доступ к клиентскому порталу сейчас недоступен онлайн.",zh:"目前无法在线访问客户门户。"},
    "Customer account registration and portal features are not currently available online.":{de:"Die Registrierung von Kundenkonten und Portal-Funktionen sind derzeit online nicht verfügbar.",fr:"L’inscription au compte client et les fonctions du portail ne sont actuellement pas disponibles en ligne.",ru:"Регистрация клиентских аккаунтов и функции портала сейчас недоступны онлайн.",zh:"目前无法在线注册客户账户或使用门户功能。"},
    "Customer portal access is not active yet.":{de:"Der Zugang zum Kundenportal ist noch nicht aktiv.",fr:"L’accès au portail client n’est pas encore actif.",ru:"Доступ к клиентскому порталу пока не активен.",zh:"客户门户访问功能尚未启用。"},
    "Online sign-in is not available. Do not enter your password on this page.":{de:"Die Online-Anmeldung ist nicht verfügbar. Geben Sie Ihr Passwort nicht auf dieser Seite ein.",fr:"La connexion en ligne n’est pas disponible. Ne saisissez pas votre mot de passe sur cette page.",ru:"Онлайн-вход недоступен. Не вводите пароль на этой странице.",zh:"目前无法在线登录。请勿在此页面输入密码。"},
    "Account registration is also not available online at this time.":{de:"Die Online-Kontoregistrierung ist derzeit ebenfalls nicht verfügbar.",fr:"L’inscription en ligne n’est pas disponible pour le moment non plus.",ru:"Онлайн-регистрация аккаунта в настоящее время также недоступна.",zh:"目前也无法在线注册账户。"},
    "Customer Support":{de:"Kundendienst",fr:"Service client",ru:"Служба поддержки",zh:"客户支持"},
    "For shipment questions, documentation guidance, and account enquiries, contact our support team.":{de:"Bei Fragen zu Sendungen, Dokumenten und Kundenkonten wenden Sie sich bitte an unser Support-Team.",fr:"Pour toute question sur les envois, les documents ou les comptes, contactez notre équipe d’assistance.",ru:"По вопросам отправлений, документации и клиентских аккаунтов обращайтесь в нашу службу поддержки.",zh:"如有货件、文件或账户相关问题，请联系我们的支持团队。"},
    "How Can We Help?":{de:"Wie können wir helfen?",fr:"Comment pouvons-nous vous aider ?",ru:"Чем мы можем помочь?",zh:"我们能如何帮助您？"},
    "Support Channels":{de:"Supportkanäle",fr:"Canaux d’assistance",ru:"Каналы поддержки",zh:"支持渠道"},
    "Choose the contact method that works best for your enquiry.":{de:"Wählen Sie den Kontaktweg, der am besten zu Ihrer Anfrage passt.",fr:"Choisissez le moyen de contact le mieux adapté à votre demande.",ru:"Выберите наиболее удобный способ связи.",zh:"请选择最适合您咨询的联系方式。"},
    "Email Support":{de:"E-Mail-Support",fr:"Assistance par e-mail",ru:"Поддержка по электронной почте",zh:"电子邮件支持"},
    "Phone Support":{de:"Telefonischer Support",fr:"Assistance téléphonique",ru:"Телефонная поддержка",zh:"电话支持"},
    "Live Support Chat":{de:"Live-Support-Chat",fr:"Chat d’assistance en direct",ru:"Онлайн-чат поддержки",zh:"在线客服聊天"},
    "Start a Chat":{de:"Chat starten",fr:"Démarrer le chat",ru:"Начать чат",zh:"开始聊天"},
    "Submit a Ticket":{de:"Ticket einreichen",fr:"Soumettre un ticket",ru:"Отправить заявку",zh:"提交工单"},
    "Submit this form to create a secure support ticket.":{de:"Senden Sie dieses Formular, um ein sicheres Support-Ticket zu erstellen.",fr:"Envoyez ce formulaire pour créer un ticket d’assistance sécurisé.",ru:"Отправьте эту форму, чтобы создать защищённый запрос в поддержку.",zh:"提交此表单以创建安全的支持工单。"},
    "Support Ticket Received":{de:"Support-Ticket erhalten",fr:"Ticket d’assistance reçu",ru:"Запрос в поддержку получен",zh:"已收到支持工单"},
    "Your support request has been received. Check your email for your secure conversation link.":{de:"Ihre Supportanfrage ist eingegangen. Prüfen Sie Ihre E-Mail auf den sicheren Link zu Ihrer Unterhaltung.",fr:"Votre demande d’assistance a été reçue. Consultez votre e-mail pour obtenir le lien sécurisé vers votre conversation.",ru:"Ваш запрос в поддержку получен. Проверьте электронную почту — там находится защищённая ссылка на переписку.",zh:"已收到您的支持请求。请查看电子邮件中的安全对话链接。"},
    "Submit Another Ticket":{de:"Weiteres Ticket senden",fr:"Envoyer un autre ticket",ru:"Отправить ещё один запрос",zh:"提交另一个工单"},
    "Global express and freight solutions built on reliability, speed, and a commitment to sustainable supply chains. Supporting businesses with international logistics solutions.":{de:"Globale Express- und Frachtlösungen, geprägt von Zuverlässigkeit, Geschwindigkeit und dem Engagement für nachhaltige Lieferketten. Wir unterstützen Unternehmen mit internationalen Logistiklösungen.",fr:"Des solutions express et de fret mondiales fondées sur la fiabilité, la rapidité et l’engagement en faveur de chaînes logistiques durables. Nous accompagnons les entreprises avec des solutions logistiques internationales.",ru:"Глобальные экспресс- и грузовые решения, основанные на надёжности, скорости и стремлении к устойчивым цепочкам поставок. Мы помогаем компаниям с международной логистикой.",zh:"以可靠、快速和可持续供应链承诺为基础的全球快递与货运解决方案，为企业提供国际物流服务。"}
  });

  Object.assign(commonText, {
    "Velox Logistics aims to make its website usable by as many people as possible, including people who use assistive technologies, keyboard navigation, magnification, or other accessibility tools.":{de:"Velox Logistics möchte seine Website für möglichst viele Menschen zugänglich und nutzbar machen, auch für Personen, die unterstützende Technologien, Tastaturnavigation, Vergrößerungsfunktionen oder andere Barrierefreiheitshilfen verwenden.",fr:"Velox Logistics s’efforce de rendre son site utilisable par le plus grand nombre, notamment les personnes utilisant des technologies d’assistance, la navigation au clavier, l’agrandissement ou d’autres outils d’accessibilité.",ru:"Velox Logistics стремится сделать свой сайт удобным для максимально широкого круга пользователей, включая людей, использующих вспомогательные технологии, навигацию с клавиатуры, увеличение масштаба и другие средства доступности.",zh:"Velox Logistics 致力于让尽可能多的人都能使用本网站，包括使用辅助技术、键盘导航、放大功能或其他无障碍工具的人士。"},
    "We review page structure, navigation, text contrast, labels, keyboard interaction, and responsive layouts as the website is updated. Some older pages or third-party components may not yet provide a consistent experience.":{de:"Bei Aktualisierungen überprüfen wir Seitenstruktur, Navigation, Textkontraste, Beschriftungen, Tastaturbedienung und responsive Layouts. Einige ältere Seiten oder Komponenten von Drittanbietern bieten möglicherweise noch kein einheitliches Nutzungserlebnis.",fr:"Lors des mises à jour du site, nous examinons la structure des pages, la navigation, le contraste du texte, les libellés, l’utilisation au clavier et les mises en page adaptatives. Certaines anciennes pages ou certains composants tiers peuvent ne pas encore offrir une expérience homogène.",ru:"По мере обновления сайта мы проверяем структуру страниц, навигацию, контраст текста, подписи, управление с клавиатуры и адаптивную вёрстку. Некоторые старые страницы или сторонние компоненты могут пока не обеспечивать единообразный интерфейс.",zh:"网站更新时，我们会检查页面结构、导航、文本对比度、标签、键盘操作和响应式布局。部分旧页面或第三方组件可能尚未提供一致的使用体验。"},
    "If you encounter a barrier, tell us which page you were using, what you were trying to do, and what assistive technology or browser you use if you are comfortable sharing that information. Contact":{de:"Wenn Sie auf ein Hindernis stoßen, teilen Sie uns bitte mit, welche Seite Sie verwendet haben, was Sie tun wollten und – sofern Sie diese Angaben mitteilen möchten – welche unterstützende Technologie oder welchen Browser Sie nutzen. Kontaktieren Sie uns unter",fr:"Si vous rencontrez un obstacle, indiquez-nous la page utilisée, l’action que vous tentiez d’effectuer et, si vous le souhaitez, la technologie d’assistance ou le navigateur que vous utilisez. Contactez-nous à",ru:"Если вы столкнулись с препятствием, сообщите, какую страницу вы использовали, что пытались сделать и, если вам удобно, какие вспомогательные технологии или браузер применяете. Свяжитесь с нами по адресу",zh:"如果您遇到使用障碍，请告知我们您访问的页面、尝试执行的操作，以及您使用的辅助技术或浏览器（如您愿意提供）。请通过以下方式联系我们："},
    "This statement describes our current accessibility commitment; it is not a claim of formal certification or a completed independent accessibility audit. We will update it as testing and improvements progress.":{de:"Diese Erklärung beschreibt unser derzeitiges Engagement für Barrierefreiheit. Sie stellt weder eine formelle Zertifizierung noch eine abgeschlossene unabhängige Barrierefreiheitsprüfung dar. Wir werden sie im Zuge weiterer Tests und Verbesserungen aktualisieren.",fr:"Cette déclaration décrit notre engagement actuel en matière d’accessibilité ; elle ne constitue ni une certification officielle ni la confirmation d’un audit indépendant achevé. Nous la mettrons à jour au fur et à mesure des tests et des améliorations.",ru:"Это заявление описывает наши текущие обязательства в области доступности; оно не является подтверждением официальной сертификации или завершённого независимого аудита. Мы будем обновлять его по мере проведения проверок и улучшений.",zh:"本声明说明我们目前在无障碍方面的承诺，并不代表已获得正式认证或完成独立无障碍审计。随着测试和改进的推进，我们将更新本声明。"},
    "Use website forms only to provide information relevant to your enquiry or shipment request. Do not submit payment-card details, passwords or identity documents through general website forms or support chat.":{de:"Verwenden Sie Website-Formulare ausschließlich für Angaben, die für Ihre Anfrage oder Ihren Versandauftrag relevant sind. Über allgemeine Website-Formulare oder den Support-Chat dürfen keine Zahlungskartendaten, Passwörter oder Ausweisdokumente übermittelt werden.",fr:"Utilisez les formulaires du site uniquement pour fournir les informations nécessaires à votre demande ou à votre envoi. Ne transmettez pas de données de carte de paiement, de mots de passe ni de pièces d’identité via les formulaires généraux ou le chat d’assistance.",ru:"Используйте формы сайта только для передачи информации, относящейся к вашему запросу или отправлению. Не отправляйте данные платёжных карт, пароли или документы, удостоверяющие личность, через общие формы сайта или чат поддержки.",zh:"网站表单仅用于提供与您的咨询或寄件申请相关的信息。请勿通过一般网站表单或支持聊天提交银行卡信息、密码或身份证明文件。"},
    "If you submit a contact, quote, shipment or support form, or contact Velox Logistics by email or telephone, we receive the information you choose to share, such as your name, contact details, shipment details and the contents of your enquiry. Please send only information needed to respond to your request.":{de:"Wenn Sie ein Kontakt-, Angebots-, Versand- oder Supportformular absenden oder Velox Logistics per E-Mail oder Telefon kontaktieren, erhalten wir die von Ihnen angegebenen Informationen, etwa Ihren Namen, Kontaktdaten, Sendungsdetails und den Inhalt Ihrer Anfrage. Übermitteln Sie bitte nur Informationen, die zur Bearbeitung Ihrer Anfrage erforderlich sind.",fr:"Si vous envoyez un formulaire de contact, de devis, d’expédition ou d’assistance, ou contactez Velox Logistics par e-mail ou téléphone, nous recevons les informations que vous choisissez de communiquer, telles que votre nom, vos coordonnées, les détails de l’envoi et le contenu de votre demande. Veuillez ne transmettre que les informations nécessaires au traitement de votre demande.",ru:"Если вы отправляете форму обратной связи, запроса расчёта, отправления или поддержки либо связываетесь с Velox Logistics по электронной почте или телефону, мы получаем предоставленные вами сведения, например имя, контактные данные, информацию об отправлении и содержание обращения. Передавайте только сведения, необходимые для ответа на ваш запрос.",zh:"如果您提交联系、报价、寄件或支持表单，或通过电子邮件或电话联系 Velox Logistics，我们会收到您选择提供的信息，例如姓名、联系方式、货件详情和咨询内容。请仅提供处理请求所需的信息。"},
    "When you access this website, our hosting and security providers may process technical information such as your IP address, browser and device details, pages requested, and access times. This information may be used to deliver the website, maintain security, diagnose errors, and prevent misuse. The specific information collected and the period it is retained are determined by the configuration and policies of the providers we use.":{de:"Beim Zugriff auf diese Website können unsere Hosting- und Sicherheitsanbieter technische Informationen verarbeiten, beispielsweise Ihre IP-Adresse, Browser- und Gerätedaten, aufgerufene Seiten und Zugriffszeiten. Diese Informationen können zur Bereitstellung der Website, zur Sicherheit, zur Fehlerdiagnose und zur Verhinderung von Missbrauch verwendet werden. Welche Daten konkret erfasst und wie lange sie gespeichert werden, richtet sich nach der Konfiguration und den Richtlinien unserer Anbieter.",fr:"Lorsque vous consultez ce site, nos fournisseurs d’hébergement et de sécurité peuvent traiter des informations techniques telles que votre adresse IP, les informations sur votre navigateur et votre appareil, les pages consultées et les heures d’accès. Ces informations peuvent servir à fournir le site, assurer sa sécurité, diagnostiquer les erreurs et prévenir les abus. Les données précises collectées et leur durée de conservation dépendent de la configuration et des politiques de nos prestataires.",ru:"При посещении сайта наши поставщики услуг хостинга и безопасности могут обрабатывать технические сведения, такие как IP-адрес, данные браузера и устройства, запрашиваемые страницы и время доступа. Эти сведения могут использоваться для работы сайта, обеспечения безопасности, диагностики ошибок и предотвращения злоупотреблений. Конкретный состав собираемых данных и срок их хранения определяются настройками и политиками используемых поставщиков.",zh:"访问本网站时，我们的托管和安全服务提供商可能会处理技术信息，例如 IP 地址、浏览器和设备详情、访问的页面及访问时间。这些信息可用于提供网站服务、维护安全、诊断错误和防止滥用。具体收集的信息及其保留期限取决于我们所用服务提供商的配置和政策。"},
    "This website may use cookies or similar technologies required for site operation, security, and services embedded in the website. We do not currently provide a separate cookie-preference centre. You can control cookies through your browser settings; blocking them may affect some website functions.":{de:"Diese Website kann Cookies oder ähnliche Technologien verwenden, die für den Betrieb, die Sicherheit und eingebettete Dienste erforderlich sind. Derzeit bieten wir kein separates Cookie-Einstellungszentrum an. Sie können Cookies in Ihren Browsereinstellungen verwalten; deren Blockierung kann einige Website-Funktionen beeinträchtigen.",fr:"Ce site peut utiliser des cookies ou des technologies similaires nécessaires à son fonctionnement, à sa sécurité et aux services intégrés. Nous ne proposons pas actuellement de centre distinct de préférences en matière de cookies. Vous pouvez gérer les cookies dans les paramètres de votre navigateur ; leur blocage peut affecter certaines fonctions du site.",ru:"На этом сайте могут использоваться файлы cookie и аналогичные технологии, необходимые для работы сайта, безопасности и встроенных сервисов. В настоящее время отдельный центр настройки cookie не предоставляется. Вы можете управлять файлами cookie в настройках браузера; их блокировка может повлиять на работу некоторых функций сайта.",zh:"本网站可能使用网站运行、安全及嵌入式服务所需的 Cookie 或类似技术。目前我们尚未提供单独的 Cookie 偏好设置中心。您可以通过浏览器设置管理 Cookie；阻止 Cookie 可能影响部分网站功能。"},
    "You may use this website for lawful informational and business enquiries. Do not attempt to disrupt the website, bypass access controls, upload malicious code, or use the site to submit unlawful, misleading, or infringing material.":{de:"Sie dürfen diese Website für rechtmäßige Informations- und Geschäftsanfragen nutzen. Versuchen Sie nicht, die Website zu stören, Zugriffskontrollen zu umgehen, schädlichen Code hochzuladen oder rechtswidrige, irreführende oder rechtsverletzende Inhalte einzureichen.",fr:"Vous pouvez utiliser ce site pour des demandes d’information et des démarches commerciales licites. N’essayez pas de perturber le site, de contourner les contrôles d’accès, de téléverser du code malveillant ni de soumettre des contenus illégaux, trompeurs ou portant atteinte aux droits d’autrui.",ru:"Вы можете использовать этот сайт для законных информационных и деловых запросов. Не пытайтесь нарушать работу сайта, обходить средства контроля доступа, загружать вредоносный код или отправлять незаконные, вводящие в заблуждение материалы либо материалы, нарушающие права третьих лиц.",zh:"您可以将本网站用于合法的信息咨询和商业查询。请勿试图干扰网站运行、绕过访问控制、上传恶意代码，或使用本网站提交违法、误导性或侵权材料。"},
    "Website descriptions, service information, calculators, and indicative prices are provided for general information. Unless confirmed in a separate written agreement, a displayed estimate is not a binding offer, final rate, delivery commitment, or confirmation that a shipment has been accepted.":{de:"Website-Beschreibungen, Serviceinformationen, Rechner und Richtpreise dienen der allgemeinen Information. Sofern sie nicht in einer separaten schriftlichen Vereinbarung bestätigt werden, stellen angezeigte Schätzungen weder ein verbindliches Angebot noch einen endgültigen Preis, eine Lieferzusage oder eine Annahmebestätigung für eine Sendung dar.",fr:"Les descriptions du site, les informations sur les services, les calculateurs et les prix indicatifs sont fournis à titre informatif. Sauf confirmation dans un accord écrit distinct, une estimation affichée ne constitue ni une offre ferme, ni un tarif définitif, ni un engagement de livraison, ni une confirmation d’acceptation de l’envoi.",ru:"Описания на сайте, сведения об услугах, калькуляторы и ориентировочные цены предоставляются в информационных целях. Если иное не подтверждено отдельным письменным соглашением, отображаемая оценка не является обязательным предложением, окончательным тарифом, гарантией доставки или подтверждением принятия отправления.",zh:"网站说明、服务信息、计算器和参考价格仅供一般参考。除非另有书面协议确认，页面显示的估算并非具有约束力的报价、最终费率、配送承诺或货件已被接收的确认。"},
    "A shipment is not accepted merely because a visitor completes a website form or views a generated document. Acceptance, packaging, customs documentation, restricted commodities, insurance, liability, and delivery conditions must be confirmed through an authorized Velox process and applicable route-specific terms.":{de:"Eine Sendung gilt nicht allein deshalb als angenommen, weil ein Besucher ein Website-Formular ausfüllt oder ein erstelltes Dokument aufruft. Annahme, Verpackung, Zolldokumentation, eingeschränkte Waren, Versicherung, Haftung und Lieferbedingungen müssen über ein autorisiertes Velox-Verfahren und die jeweils geltenden routenspezifischen Bedingungen bestätigt werden.",fr:"Un envoi n’est pas accepté du seul fait qu’un visiteur remplit un formulaire sur le site ou consulte un document généré. L’acceptation, l’emballage, les documents douaniers, les marchandises réglementées, l’assurance, la responsabilité et les conditions de livraison doivent être confirmés par une procédure Velox autorisée et les conditions propres à l’itinéraire concerné.",ru:"Отправление не считается принятым только потому, что посетитель заполнил форму на сайте или просмотрел созданный документ. Приём, упаковка, таможенные документы, товары с ограничениями, страхование, ответственность и условия доставки должны быть подтверждены в рамках утверждённой процедуры Velox и применимых условий для конкретного маршрута.",zh:"访客仅填写网站表单或查看生成的文件，并不意味着货件已被接收。货件接收、包装、海关文件、限制类商品、保险、责任及配送条件必须通过 Velox 授权流程和适用的具体路线条款予以确认。"}
  });

  Object.assign(commonText, {
    "Explore freight options and discuss your shipping requirements with the Velox Logistics team. Service availability is confirmed individually based on route, cargo type and handling requirements.":{de:"Entdecken Sie Frachtoptionen und besprechen Sie Ihre Versandanforderungen mit dem Team von Velox Logistics. Die Verfügbarkeit wird individuell nach Route, Frachtart und Handhabungsanforderungen bestätigt.",fr:"Découvrez les options de fret et discutez de vos besoins d’expédition avec l’équipe Velox Logistics. La disponibilité est confirmée au cas par cas selon l’itinéraire, le type de cargaison et les exigences de manutention.",ru:"Изучите варианты перевозки и обсудите требования к отправке с командой Velox Logistics. Доступность подтверждается индивидуально с учётом маршрута, типа груза и требований к обработке.",zh:"了解货运选项，并与 Velox Logistics 团队讨论您的运输需求。服务可用性将根据路线、货物类型和操作要求逐项确认。"},
    "From international freight enquiries to supply-chain coordination, our team can help review your requirements and explain the available options for your shipment.":{de:"Von internationalen Frachtanfragen bis zur Koordination der Lieferkette kann unser Team Ihre Anforderungen prüfen und die verfügbaren Optionen für Ihre Sendung erläutern.",fr:"Des demandes de fret international à la coordination de la chaîne logistique, notre équipe peut examiner vos besoins et vous présenter les options disponibles pour votre envoi.",ru:"От запросов на международные перевозки до координации цепочек поставок — наша команда поможет рассмотреть ваши требования и объяснить доступные варианты отправки.",zh:"从国际货运咨询到供应链协调，我们的团队可以审核您的需求，并说明适用于您货件的可选方案。"},
    "Discuss air and ocean freight options for international cargo. Routing, schedules and capacity are confirmed for each enquiry.":{de:"Besprechen Sie Luft- und Seefrachtoptionen für internationale Güter. Routen, Fahrpläne und Kapazitäten werden für jede Anfrage bestätigt.",fr:"Discutez des options de fret aérien et maritime pour les marchandises internationales. Les itinéraires, horaires et capacités sont confirmés pour chaque demande.",ru:"Обсудите варианты авиаперевозки и морской перевозки международных грузов. Маршруты, расписание и наличие мощностей подтверждаются по каждому запросу.",zh:"咨询国际货物的空运和海运方案。路线、时刻表和运力将针对每项咨询予以确认。"},
    "Enquire about warehousing and distribution requirements. Availability is confirmed by location and service scope.":{de:"Fragen Sie Lager- und Distributionsleistungen an. Die Verfügbarkeit wird je nach Standort und Leistungsumfang bestätigt.",fr:"Renseignez-vous sur les besoins d’entreposage et de distribution. La disponibilité est confirmée selon le lieu et le périmètre du service.",ru:"Уточните требования к складированию и распределению. Доступность подтверждается с учётом местоположения и объёма услуг.",zh:"咨询仓储和配送需求。服务可用性将根据地点和服务范围确认。"},
    "Share your supply-chain requirements with our team so proposed services can be reviewed and confirmed individually.":{de:"Teilen Sie unserem Team Ihre Anforderungen an die Lieferkette mit, damit mögliche Dienstleistungen individuell geprüft und bestätigt werden können.",fr:"Présentez vos besoins en matière de chaîne logistique à notre équipe afin que les services proposés puissent être examinés et confirmés individuellement.",ru:"Сообщите нашей команде требования к цепочке поставок, чтобы предлагаемые услуги можно было рассмотреть и подтвердить индивидуально.",zh:"请向我们的团队说明您的供应链需求，以便逐项审核并确认拟提供的服务。"},
    "Submitting a quote enquiry does not itself book a shipment or confirm capacity. Our team will review the details and confirm the available service and next steps.":{de:"Das Absenden einer Angebotsanfrage bucht noch keine Sendung und bestätigt keine Kapazität. Unser Team prüft die Angaben und bestätigt den verfügbaren Service sowie die nächsten Schritte.",fr:"L’envoi d’une demande de devis ne réserve pas à lui seul un envoi et ne confirme pas la capacité. Notre équipe examinera les détails et confirmera le service disponible ainsi que les prochaines étapes.",ru:"Отправка запроса на расчёт сама по себе не оформляет отправление и не подтверждает наличие мощностей. Наша команда рассмотрит сведения и подтвердит доступную услугу и дальнейшие действия.",zh:"提交报价咨询本身并不构成货件预订，也不代表运力已确认。我们的团队将审核详情，并确认可提供的服务及后续步骤。"},
    "Contact our team or send a quote enquiry to get started.":{de:"Kontaktieren Sie unser Team oder senden Sie eine Angebotsanfrage, um zu beginnen.",fr:"Contactez notre équipe ou envoyez une demande de devis pour commencer.",ru:"Чтобы начать, свяжитесь с нашей командой или отправьте запрос на расчёт.",zh:"请联系我们的团队或提交报价咨询以开始办理。"},
    "Explore options for warehousing, inventory coordination, distribution and order fulfilment. Service scope and availability are confirmed individually by location, route and business requirements.":{de:"Entdecken Sie Optionen für Lagerhaltung, Bestandskoordination, Distribution und Auftragsabwicklung. Leistungsumfang und Verfügbarkeit werden individuell nach Standort, Route und geschäftlichen Anforderungen bestätigt.",fr:"Découvrez les options d’entreposage, de coordination des stocks, de distribution et de traitement des commandes. Le périmètre et la disponibilité des services sont confirmés au cas par cas selon le lieu, l’itinéraire et les besoins de l’entreprise.",ru:"Изучите варианты складирования, координации запасов, распределения и выполнения заказов. Объём и доступность услуг подтверждаются индивидуально с учётом местоположения, маршрута и требований бизнеса.",zh:"了解仓储、库存协调、配送和订单履行方案。服务范围和可用性将根据地点、路线及业务需求逐项确认。"},
    "Tell us what you need to move, store or coordinate. Our team can review your requirements and explain which service options may be available for your operation.":{de:"Teilen Sie uns mit, was Sie transportieren, lagern oder koordinieren möchten. Unser Team prüft Ihre Anforderungen und erläutert, welche Serviceoptionen für Ihren Betrieb verfügbar sein könnten.",fr:"Indiquez-nous ce que vous souhaitez transporter, stocker ou coordonner. Notre équipe peut examiner vos besoins et vous expliquer les options de service susceptibles d’être disponibles pour votre activité.",ru:"Расскажите, что вам нужно перевезти, хранить или скоординировать. Наша команда рассмотрит ваши требования и объяснит, какие варианты услуг могут быть доступны для вашей деятельности.",zh:"请告诉我们您需要运输、存储或协调的事项。我们的团队可以审核您的需求，并说明您的业务可能适用哪些服务方案。"},
    "Enquire about storage, handling, picking, packing and distribution requirements. Availability is confirmed by location and service scope.":{de:"Erkundigen Sie sich nach Lagerung, Warenhandling, Kommissionierung, Verpackung und Distribution. Die Verfügbarkeit wird je nach Standort und Leistungsumfang bestätigt.",fr:"Renseignez-vous sur les besoins de stockage, de manutention, de préparation, d’emballage et de distribution. La disponibilité est confirmée selon le lieu et le périmètre du service.",ru:"Уточните требования к хранению, обработке, комплектации, упаковке и распределению. Доступность подтверждается с учётом местоположения и объёма услуг.",zh:"咨询存储、装卸处理、拣货、包装和配送需求。服务可用性将根据地点和服务范围确认。"},
    "Discuss stock movement and inventory coordination needs. Automated inventory tools and customer dashboards are not provided through this page.":{de:"Besprechen Sie Warenbewegungen und Anforderungen an die Bestandskoordination. Über diese Seite werden keine automatisierten Bestandstools oder Kunden-Dashboards bereitgestellt.",fr:"Discutez des mouvements de stock et des besoins de coordination des stocks. Cette page ne propose pas d’outils automatisés de gestion des stocks ni de tableaux de bord clients.",ru:"Обсудите перемещение товаров и потребности в координации запасов. На этой странице не предоставляются автоматизированные инструменты учёта запасов или клиентские панели.",zh:"讨论库存流转和库存协调需求。此页面不提供自动化库存工具或客户仪表板。"},
    "Ask about local delivery options for your destination. Availability, delivery arrangements and any proof-of-delivery options are confirmed individually.":{de:"Fragen Sie nach lokalen Zustelloptionen für Ihr Ziel. Verfügbarkeit, Zustellvereinbarungen und mögliche Zustellnachweise werden individuell bestätigt.",fr:"Renseignez-vous sur les options de livraison locale pour votre destination. La disponibilité, les modalités de livraison et les justificatifs éventuels sont confirmés individuellement.",ru:"Уточните варианты местной доставки в пункт назначения. Доступность, условия доставки и возможность подтверждения вручения согласуются индивидуально.",zh:"咨询目的地的本地配送选项。服务可用性、配送安排及送达证明选项将逐项确认。"},
    "Share your operational requirements so our team can discuss suitable logistics and shipment coordination options.":{de:"Teilen Sie uns Ihre betrieblichen Anforderungen mit, damit unser Team geeignete Logistik- und Sendungskoordinationsoptionen besprechen kann.",fr:"Présentez vos besoins opérationnels afin que notre équipe puisse discuter des solutions logistiques et de coordination des envois adaptées.",ru:"Сообщите операционные требования, чтобы наша команда могла обсудить подходящие варианты логистики и координации отправлений.",zh:"请说明您的运营需求，以便我们的团队讨论合适的物流和货件协调方案。"},
    "Enquire about coordinating the movement of goods between suppliers, facilities and destinations. Routes and handling are subject to confirmation.":{de:"Fragen Sie nach der Koordination des Warentransports zwischen Lieferanten, Standorten und Zielorten. Routen und Handhabung müssen bestätigt werden.",fr:"Renseignez-vous sur la coordination des mouvements de marchandises entre fournisseurs, installations et destinations. Les itinéraires et la manutention restent soumis à confirmation.",ru:"Уточните возможность координации перемещения товаров между поставщиками, объектами и пунктами назначения. Маршруты и обработка требуют подтверждения.",zh:"咨询供应商、设施和目的地之间的货物流转协调。路线和操作安排须经确认。"},
    "Discuss order preparation, packing and shipping requirements. The scope of any available service is confirmed before proceeding.":{de:"Besprechen Sie Anforderungen an Auftragsvorbereitung, Verpackung und Versand. Der Umfang verfügbarer Dienstleistungen wird vor Beginn bestätigt.",fr:"Discutez des besoins de préparation des commandes, d’emballage et d’expédition. Le périmètre de tout service disponible est confirmé avant toute intervention.",ru:"Обсудите требования к подготовке заказов, упаковке и отправке. Объём доступной услуги подтверждается до начала работ.",zh:"讨论订单准备、包装和运输要求。任何可提供服务的范围均会在开始前确认。"},
    "Contact our team to discuss your logistics requirements and available next steps.":{de:"Kontaktieren Sie unser Team, um Ihre Logistikanforderungen und die möglichen nächsten Schritte zu besprechen.",fr:"Contactez notre équipe pour discuter de vos besoins logistiques et des prochaines étapes possibles.",ru:"Свяжитесь с нашей командой, чтобы обсудить логистические требования и возможные дальнейшие действия.",zh:"联系我们的团队，讨论您的物流需求和可行的后续步骤。"},
    "Follow developments across commercial shipping, ports, ocean freight, global trade, logistics and business markets, alongside official Velox Logistics announcements.":{de:"Verfolgen Sie Entwicklungen in der Handelsschifffahrt, in Häfen, der Seefracht, im Welthandel, in der Logistik und auf den Wirtschaftsmärkten sowie offizielle Mitteilungen von Velox Logistics.",fr:"Suivez l’actualité du transport maritime commercial, des ports, du fret maritime, du commerce mondial, de la logistique et des marchés économiques, ainsi que les annonces officielles de Velox Logistics.",ru:"Следите за событиями в коммерческом судоходстве, портах, морских перевозках, мировой торговле, логистике и деловых рынках, а также за официальными объявлениями Velox Logistics.",zh:"关注商业航运、港口、海运、全球贸易、物流和商业市场动态，以及 Velox Logistics 的官方公告。"},
    "Practical shipping guidance and official information from Velox Logistics.":{de:"Praktische Versandhinweise und offizielle Informationen von Velox Logistics.",fr:"Conseils pratiques d’expédition et informations officielles de Velox Logistics.",ru:"Практические рекомендации по отправке и официальная информация от Velox Logistics.",zh:"Velox Logistics 提供的实用寄件指南和官方信息。"},
    "Have accurate sender and receiver details ready. Prepare a clear description of the goods, check the packaging is suitable, and confirm any handling requirements before requesting a shipment.":{de:"Halten Sie korrekte Angaben zu Absender und Empfänger bereit. Beschreiben Sie die Waren eindeutig, prüfen Sie die Eignung der Verpackung und klären Sie besondere Handhabungsanforderungen, bevor Sie eine Sendung anfragen.",fr:"Préparez les coordonnées exactes de l’expéditeur et du destinataire. Décrivez clairement les marchandises, vérifiez que l’emballage est adapté et confirmez les exigences de manutention avant de demander un envoi.",ru:"Подготовьте точные данные отправителя и получателя. Чётко опишите товары, проверьте пригодность упаковки и уточните особые требования к обработке до оформления запроса на отправку.",zh:"请准备准确的寄件人和收件人信息。清楚描述货物，检查包装是否合适，并在申请寄件前确认任何特殊操作要求。"},
    "International shipments may require a commercial invoice, accurate item descriptions, declared values and other destination-specific documents. Requirements vary by route and goods.":{de:"Für internationale Sendungen können eine Handelsrechnung, genaue Warenbeschreibungen, deklarierte Werte und weitere zielortspezifische Dokumente erforderlich sein. Die Anforderungen variieren je nach Route und Ware.",fr:"Les envois internationaux peuvent nécessiter une facture commerciale, des descriptions précises des articles, des valeurs déclarées et d’autres documents propres à la destination. Les exigences varient selon l’itinéraire et les marchandises.",ru:"Для международных отправлений могут потребоваться коммерческий счёт, точное описание товаров, заявленная стоимость и другие документы в зависимости от страны назначения. Требования различаются в зависимости от маршрута и товаров.",zh:"国际货件可能需要商业发票、准确的物品描述、申报价值以及其他目的地特定文件。具体要求因路线和货物而异。"},
    "Velox service notices, holiday schedules and disruption information will be published here after review. Contact our team if you need confirmation about a specific shipment.":{de:"Nach Prüfung werden hier Velox-Servicehinweise, Feiertagspläne und Informationen zu Betriebsstörungen veröffentlicht. Wenn Sie eine Bestätigung zu einer bestimmten Sendung benötigen, kontaktieren Sie unser Team.",fr:"Les avis de service Velox, les horaires des jours fériés et les informations sur les perturbations seront publiés ici après vérification. Contactez notre équipe si vous avez besoin d’une confirmation concernant un envoi précis.",ru:"После проверки здесь будут публиковаться уведомления Velox об услугах, графики праздничных дней и информация о сбоях. Если вам нужно подтверждение по конкретному отправлению, свяжитесь с нашей командой.",zh:"Velox 服务通知、节假日安排和中断信息将在审核后发布于此。如需确认特定货件的情况，请联系我们的团队。"},
    "Explore reporting from established business and maritime publishers. Each link opens the publisher’s website, where its latest articles and updates are maintained.":{de:"Entdecken Sie Berichte etablierter Wirtschafts- und Schifffahrtsverlage. Jeder Link führt zur Website des jeweiligen Verlags, auf der die neuesten Artikel und Meldungen veröffentlicht werden.",fr:"Découvrez les articles de médias reconnus dans les domaines des affaires et du maritime. Chaque lien ouvre le site de l’éditeur, où sont publiés ses derniers articles et actualités.",ru:"Читайте материалы известных деловых и морских изданий. Каждая ссылка открывает сайт издателя, где размещаются последние статьи и обновления.",zh:"阅读知名商业和海事出版机构的报道。每个链接都会打开出版商网站，查看其最新文章和动态。"},
    "How Velox Logistics handles information shared through this website.":{de:"Wie Velox Logistics mit Informationen umgeht, die über diese Website übermittelt werden.",fr:"Comment Velox Logistics traite les informations communiquées via ce site.",ru:"Как Velox Logistics обрабатывает информацию, переданную через этот сайт.",zh:"Velox Logistics 如何处理通过本网站分享的信息。"},
    "We use information you provide to respond to your enquiries, communicate with you about a requested service, maintain and protect the website, and meet applicable legal requirements. Website forms transmit enquiries, quote requests, shipment requests, support tickets and feedback to the relevant Velox team. A shipment request acknowledgement is not a booking confirmation and does not mean payment has been taken or a tracking number has been created. Shipment tracking is available for shipments with a valid Velox tracking reference.":{de:"Wir verwenden Ihre Angaben, um Anfragen zu beantworten, mit Ihnen über angeforderte Dienstleistungen zu kommunizieren, die Website zu betreiben und zu schützen sowie geltende gesetzliche Anforderungen zu erfüllen. Website-Formulare übermitteln Anfragen, Angebots- und Versandwünsche, Support-Tickets und Feedback an das zuständige Velox-Team. Eine Eingangsbestätigung für eine Versandanfrage ist keine Buchungsbestätigung und bedeutet weder, dass eine Zahlung erfolgt ist, noch dass eine Sendungsnummer erstellt wurde. Die Sendungsverfolgung ist für Sendungen mit einer gültigen Velox-Referenz verfügbar.",fr:"Nous utilisons les informations que vous fournissez pour répondre à vos demandes, communiquer avec vous au sujet d’un service demandé, maintenir et protéger le site et respecter les obligations légales applicables. Les formulaires transmettent les demandes de renseignements, de devis et d’expédition, les tickets d’assistance et les commentaires à l’équipe Velox concernée. L’accusé de réception d’une demande d’expédition ne constitue pas une confirmation de réservation et ne signifie pas qu’un paiement a été effectué ni qu’un numéro de suivi a été créé. Le suivi est disponible pour les envois disposant d’une référence Velox valide.",ru:"Мы используем предоставленную вами информацию для ответа на запросы, связи с вами по поводу запрошенных услуг, поддержки и защиты сайта, а также выполнения применимых требований законодательства. Формы сайта передают запросы, заявки на расчёт и отправку, обращения в поддержку и отзывы соответствующей команде Velox. Подтверждение получения запроса на отправку не является подтверждением бронирования, не означает списание оплаты или создание номера отслеживания. Отслеживание доступно для отправлений с действительным номером Velox.",zh:"我们使用您提供的信息来回复咨询、就所请求的服务与您联系、维护和保护网站，并遵守适用的法律要求。网站表单会将咨询、报价请求、寄件请求、支持工单和反馈发送给相关 Velox 团队。寄件请求的收件确认并非预订确认，也不表示已收取款项或已创建追踪号码。持有有效 Velox 追踪编号的货件可进行追踪。"},
    "We may share relevant information with service providers that support our website hosting, business email, security, and technical operations. These providers may process information only as needed to provide their services to us. We do not describe analytics, advertising, payment processing, or customer-management services as active unless and until they are implemented.":{de:"Wir können relevante Informationen an Dienstleister weitergeben, die Website-Hosting, geschäftliche E-Mail-Dienste, Sicherheit und technische Abläufe unterstützen. Diese Anbieter dürfen Informationen nur verarbeiten, soweit dies für die Erbringung ihrer Dienstleistungen erforderlich ist. Analyse-, Werbe-, Zahlungsabwicklungs- oder Kundenverwaltungssysteme werden nicht als aktiv dargestellt, solange sie nicht tatsächlich eingerichtet sind.",fr:"Nous pouvons partager les informations pertinentes avec les prestataires qui assurent l’hébergement du site, la messagerie professionnelle, la sécurité et les opérations techniques. Ces prestataires ne peuvent traiter les informations que dans la mesure nécessaire à la fourniture de leurs services. Nous ne présentons pas les services d’analyse, de publicité, de traitement des paiements ou de gestion de la clientèle comme actifs tant qu’ils ne sont pas effectivement mis en place.",ru:"Мы можем передавать соответствующую информацию поставщикам услуг, обеспечивающим хостинг сайта, корпоративную электронную почту, безопасность и техническую работу. Такие поставщики могут обрабатывать информацию только в объёме, необходимом для оказания нам услуг. Мы не заявляем, что аналитика, реклама, обработка платежей или системы управления клиентами действуют, пока они фактически не внедрены.",zh:"我们可能会与支持网站托管、商务电子邮件、安全和技术运营的服务提供商共享相关信息。这些提供商仅可在提供服务所需的范围内处理信息。除非相关服务已实际部署，否则我们不会将分析、广告、支付处理或客户管理服务描述为已启用。"},
    "We retain enquiries and related business correspondence for as long as reasonably necessary to respond, manage our business records, resolve issues, and meet applicable legal obligations. You may contact us to ask about personal information you have provided, or to request an appropriate correction, by emailing":{de:"我们会在合理必要的期限内保留咨询及相关业务通信，以便回复、管理业务记录、解决问题并履行适用的法律义务。您可以通过电子邮件联系我们，询问您提供的个人信息或申请适当更正：",fr:"Nous conservons les demandes et les échanges commerciaux associés aussi longtemps que raisonnablement nécessaire pour y répondre, gérer nos dossiers, résoudre les problèmes et respecter les obligations légales applicables. Vous pouvez nous contacter par e-mail pour poser des questions sur les informations personnelles que vous avez fournies ou demander une correction appropriée :",ru:"Мы храним запросы и связанную деловую переписку в течение разумно необходимого срока для ответа, ведения деловой документации, решения вопросов и соблюдения применимых юридических обязательств. Вы можете написать нам по электронной почте, чтобы узнать о предоставленных вами персональных данных или запросить их исправление:",zh:"我们会在合理必要的期限内保留咨询及相关业务通信，以便回复、管理业务记录、解决问题并履行适用的法律义务。您可以发送电子邮件联系我们，询问您提供的个人信息或申请适当更正："},
    "We may revise this Privacy Policy when our website, services, or information practices change. The latest revision date is shown at the top of this page. Please review this page periodically for updates.":{de:"Wenn sich unsere Website, Dienstleistungen oder Informationspraktiken ändern, können wir diese Datenschutzerklärung überarbeiten. Das Datum der letzten Überarbeitung steht oben auf dieser Seite. Bitte prüfen Sie diese Seite regelmäßig auf Aktualisierungen.",fr:"Nous pouvons réviser la présente politique de confidentialité lorsque notre site, nos services ou nos pratiques en matière d’informations évoluent. La date de la dernière révision figure en haut de cette page. Veuillez consulter régulièrement cette page pour prendre connaissance des mises à jour.",ru:"Мы можем пересматривать настоящую Политику конфиденциальности при изменении сайта, услуг или практики обработки информации. Дата последнего обновления указана вверху страницы. Периодически проверяйте эту страницу на наличие изменений.",zh:"当我们的网站、服务或信息处理方式发生变化时，我们可能会修订本隐私政策。最新修订日期显示在本页顶部。请定期查看本页以了解更新。"}
  });

  Object.assign(commonText, {
    "Our Divisions":{de:"Unsere Geschäftsbereiche",fr:"Nos divisions",ru:"Наши подразделения",zh:"我们的业务部门"},
    "Comprehensive logistics solutions tailored to your needs.":{de:"Umfassende Logistiklösungen, die auf Ihre Bedürfnisse zugeschnitten sind.",fr:"Des solutions logistiques complètes adaptées à vos besoins.",ru:"Комплексные логистические решения с учётом ваших потребностей.",zh:"根据您的需求量身定制的综合物流解决方案。"},
    "Velox Express":{de:"Velox Express",fr:"Velox Express",ru:"Velox Express",zh:"Velox Express"},
    "Express parcel and document shipping options, subject to route and service availability. Ask our team about available services for your origin, destination, and shipment.":{de:"Expressversand von Paketen und Dokumenten, abhängig von Route und Serviceverfügbarkeit. Fragen Sie unser Team nach verfügbaren Leistungen für Absenderort, Zielort und Sendung.",fr:"Options d’expédition express de colis et de documents, sous réserve de disponibilité selon l’itinéraire. Contactez notre équipe pour connaître les services disponibles pour votre origine, destination et envoi.",ru:"Варианты экспресс-доставки посылок и документов зависят от маршрута и доступности услуги. Уточните у нашей команды доступные услуги для вашего пункта отправления, назначения и отправления.",zh:"提供包裹和文件特快寄送选项，具体取决于路线和服务可用性。请向我们的团队咨询适用于寄件地、目的地和货件的服务。"},
    "Velox Global Forwarding":{de:"Velox Global Forwarding",fr:"Velox Global Forwarding",ru:"Velox Global Forwarding",zh:"Velox Global Forwarding"},
    "Business-only shipping and logistics service options. Ask about freight options for your cargo, route, and destination.":{de:"Versand- und Logistikdienstleistungen ausschließlich für Unternehmen. Fragen Sie nach Frachtoptionen für Ihre Güter, Route und Ihr Ziel.",fr:"Options de transport et de logistique réservées aux entreprises. Renseignez-vous sur les solutions de fret adaptées à vos marchandises, votre itinéraire et votre destination.",ru:"Варианты доставки и логистических услуг только для бизнеса. Уточните варианты перевозки для вашего груза, маршрута и пункта назначения.",zh:"仅面向企业提供运输和物流服务选项。请咨询适合您的货物、路线和目的地的货运方案。"},
    "Find a Service Point":{de:"Servicestelle finden",fr:"Trouver un point de service",ru:"Найти пункт обслуживания",zh:"查找服务网点"},
    "Shipping Help Center":{de:"Versand-Hilfe-Center",fr:"Centre d’aide à l’expédition",ru:"Справочный центр по отправке",zh:"寄件帮助中心"},
    "Back to Home":{de:"Zurück zur Startseite",fr:"Retour à l’accueil",ru:"Вернуться на главную",zh:"返回首页"},
    "How do I track my shipment?":{de:"Wie verfolge ich meine Sendung?",fr:"Comment suivre mon envoi ?",ru:"Как отследить отправление?",zh:"如何追踪我的货件？"},
    "Enter your tracking number in the \"Track\" section on our homepage or use the link provided in your confirmation email.":{de:"Geben Sie Ihre Sendungsnummer im Bereich „Verfolgen“ auf unserer Startseite ein oder nutzen Sie den Link in Ihrer Bestätigungs-E-Mail.",fr:"Saisissez votre numéro de suivi dans la rubrique « Suivi » de notre page d’accueil ou utilisez le lien figurant dans votre e-mail de confirmation.",ru:"Введите номер отслеживания в разделе «Отследить» на главной странице или воспользуйтесь ссылкой из письма с подтверждением.",zh:"在首页的“追踪”区域输入追踪号码，或使用确认邮件中提供的链接。"},
    "What are your operating hours?":{de:"Wie sind Ihre Geschäftszeiten?",fr:"Quels sont vos horaires d’ouverture ?",ru:"Каковы часы работы?",zh:"你们的营业时间是什么？"},
    "Customer support hours: Monday to Friday, 8:00 AM to 6:00 PM GMT; Saturday, 9:00 AM to 1:00 PM GMT.":{de:"Kundendienstzeiten: Montag bis Freitag von 8:00 bis 18:00 Uhr GMT; Samstag von 9:00 bis 13:00 Uhr GMT.",fr:"Horaires du service client : du lundi au vendredi, de 8 h à 18 h GMT ; le samedi, de 9 h à 13 h GMT.",ru:"Часы работы службы поддержки: с понедельника по пятницу с 8:00 до 18:00 GMT; в субботу с 9:00 до 13:00 GMT.",zh:"客户支持时间：周一至周五 GMT 8:00–18:00；周六 GMT 9:00–13:00。"},
    "How long does delivery take?":{de:"Wie lange dauert die Zustellung?",fr:"Combien de temps prend la livraison ?",ru:"Сколько времени занимает доставка?",zh:"配送需要多长时间？"},
    "Delivery times depend on the selected service, route, customs processing and shipment details. Available options and estimated transit times are confirmed for each enquiry.":{de:"Die Zustellzeiten hängen vom gewählten Service, der Route, der Zollabfertigung und den Sendungsdetails ab. Verfügbare Optionen und geschätzte Laufzeiten werden für jede Anfrage bestätigt.",fr:"Les délais de livraison dépendent du service choisi, de l’itinéraire, du traitement douanier et des détails de l’envoi. Les options disponibles et les délais estimés sont confirmés pour chaque demande.",ru:"Сроки доставки зависят от выбранной услуги, маршрута, таможенного оформления и сведений об отправлении. Доступные варианты и расчётные сроки подтверждаются по каждому запросу.",zh:"配送时间取决于所选服务、路线、海关处理和货件详情。可选方案及预计运输时间将针对每项咨询予以确认。"},
    "Our Shared Warehouse Network.":{de:"Unser Netzwerk gemeinschaftlich genutzter Lager.",fr:"Notre réseau d’entrepôts partagés.",ru:"Наша сеть совместных складов.",zh:"我们的共享仓储网络。"},
    "United States":{de:"Vereinigte Staaten",fr:"États-Unis",ru:"США",zh:"美国"},
    "Global Headquarters":{de:"Globaler Hauptsitz",fr:"Siège mondial",ru:"Глобальная штаб-квартира",zh:"全球总部"},
    "Velox Logistics headquarters.":{de:"Hauptsitz von Velox Logistics.",fr:"Siège de Velox Logistics.",ru:"Штаб-квартира Velox Logistics.",zh:"Velox Logistics 总部。"},
    "United Kingdom":{de:"Vereinigtes Königreich",fr:"Royaume-Uni",ru:"Великобритания",zh:"英国"},
    "Liverpool — Shared Warehouse":{de:"Liverpool – Gemeinschaftslager",fr:"Liverpool — Entrepôt partagé",ru:"Ливерпуль — совместный склад",zh:"利物浦—共享仓库"},
    "Shared warehouse location. Contact Velox Logistics to confirm access and handling arrangements.":{de:"Standort eines Gemeinschaftslagers. Kontaktieren Sie Velox Logistics, um Zugang und Handhabung zu bestätigen.",fr:"Emplacement d’un entrepôt partagé. Contactez Velox Logistics pour confirmer l’accès et les modalités de manutention.",ru:"Местоположение совместного склада. Свяжитесь с Velox Logistics, чтобы подтвердить доступ и условия обработки.",zh:"共享仓库地点。请联系 Velox Logistics 确认访问和操作安排。"},
    "Russia":{de:"Russland",fr:"Russie",ru:"Россия",zh:"俄罗斯"},
    "Moscow — Shared Warehouse":{de:"Moskau – Gemeinschaftslager",fr:"Moscou — Entrepôt partagé",ru:"Москва — совместный склад",zh:"莫斯科—共享仓库"},
    "Germany":{de:"Deutschland",fr:"Allemagne",ru:"Германия",zh:"德国"},
    "Frankfurt — Shared Warehouse":{de:"Frankfurt – Gemeinschaftslager",fr:"Francfort — Entrepôt partagé",ru:"Франкфурт — совместный склад",zh:"法兰克福—共享仓库"},
    "China":{de:"China",fr:"Chine",ru:"Китай",zh:"中国"},
    "Beijing — Shared Warehouse":{de:"Peking – Gemeinschaftslager",fr:"Pékin — Entrepôt partagé",ru:"Пекин — совместный склад",zh:"北京—共享仓库"},
    "Shared Warehousing Facilities":{de:"Gemeinschaftlich genutzte Lagerstandorte",fr:"Installations d’entreposage partagé",ru:"Объекты совместного складирования",zh:"共享仓储设施"},
    "This page does not sign customers in or store account credentials. Please contact":{de:"Auf dieser Seite können sich Kunden nicht anmelden und es werden keine Zugangsdaten gespeichert. Bitte kontaktieren Sie",fr:"Cette page ne permet pas aux clients de se connecter et ne stocke pas les identifiants. Veuillez contacter",ru:"На этой странице клиенты не могут войти в систему, и данные учётных записей не сохраняются. Свяжитесь с",zh:"此页面不提供客户登录功能，也不会存储账户凭据。请联系"},
    "for assistance.":{de:"für Unterstützung.",fr:"pour obtenir de l’aide.",ru:"для получения помощи.",zh:"以获取帮助。"},
    "Velox Logistics customer portal":{de:"Kundenportal von Velox Logistics",fr:"Portail client Velox Logistics",ru:"Клиентский портал Velox Logistics",zh:"Velox Logistics 客户门户"},
    "Online account registration is not available yet.":{de:"Die Online-Kontoregistrierung ist noch nicht verfügbar.",fr:"L’inscription en ligne n’est pas encore disponible.",ru:"Онлайн-регистрация пока недоступна.",zh:"在线账户注册尚未开放。"},
    "Contact our support team for assistance with account enquiries.":{de:"Wenden Sie sich bei Fragen zum Kundenkonto an unser Support-Team.",fr:"Contactez notre équipe d’assistance pour toute question concernant votre compte.",ru:"По вопросам клиентского аккаунта обратитесь в нашу службу поддержки.",zh:"如有账户咨询，请联系我们的支持团队。"},
    "Please do not enter passwords or sensitive account information on this page. No account will be created here.":{de:"Geben Sie auf dieser Seite keine Passwörter oder vertraulichen Kontoinformationen ein. Hier wird kein Konto erstellt.",fr:"Ne saisissez pas de mot de passe ni d’informations sensibles sur cette page. Aucun compte ne sera créé ici.",ru:"Не вводите пароли или конфиденциальные данные аккаунта на этой странице. Здесь учётная запись не создаётся.",zh:"请勿在此页面输入密码或敏感账户信息。此处不会创建账户。"}
  });

  Object.assign(commonText, {
    "GLOBAL LOGISTICS NETWORK":{de:"GLOBALES LOGISTIKNETZWERK",fr:"RÉSEAU LOGISTIQUE MONDIAL",ru:"ГЛОБАЛЬНАЯ ЛОГИСТИЧЕСКАЯ СЕТЬ",zh:"全球物流网络"},
    "SHIPMENT STATUS & SERVICE INFORMATION":{de:"SENDUNGSSTATUS UND SERVICEINFORMATIONEN",fr:"STATUT DES ENVOIS ET INFORMATIONS SUR LES SERVICES",ru:"СТАТУС ОТПРАВЛЕНИЙ И ИНФОРМАЦИЯ ОБ УСЛУГАХ",zh:"货件状态与服务信息"},
    "CLEAR GUIDANCE • SHIPMENT SUPPORT":{de:"KLARE INFORMATIONEN · SENDUNGSUNTERSTÜTZUNG",fr:"INFORMATIONS CLAIRES · ASSISTANCE AUX ENVOIS",ru:"ПОНЯТНЫЕ ИНСТРУКЦИИ · ПОДДЕРЖКА ОТПРАВЛЕНИЙ",zh:"清晰指引 · 货件支持"},
    "ROAD FREIGHT":{de:"STRASSENFRACHT",fr:"FRET ROUTIER",ru:"АВТОМОБИЛЬНЫЕ ПЕРЕВОЗКИ",zh:"公路货运"},
    "Road freight solutions for shipments that need dependable movement across local and regional routes.":{de:"Straßenfrachtlösungen für Sendungen, die zuverlässige Transporte auf lokalen und regionalen Routen benötigen.",fr:"Des solutions de fret routier pour les envois nécessitant un transport fiable sur des itinéraires locaux et régionaux.",ru:"Решения по автомобильным перевозкам для отправлений, которым требуется надёжная доставка по местным и региональным маршрутам.",zh:"为需要在本地和区域路线可靠运输的货件提供公路货运方案。"},
    "Road Transport":{de:"Straßentransport",fr:"Transport routier",ru:"Автомобильный транспорт",zh:"公路运输"},
    "Velox Express is a global leader in international express shipping — fast, reliable, and fully trackable. Same-day and next-day options available.":{de:"Velox Express ist ein globaler Anbieter für internationalen Expressversand – schnell, zuverlässig und vollständig nachverfolgbar. Optionen für Zustellung am selben oder nächsten Tag sind verfügbar.",fr:"Velox Express est un acteur mondial de l’expédition express internationale : rapide, fiable et entièrement traçable. Des options de livraison le jour même ou le lendemain sont disponibles.",ru:"Velox Express — международный экспресс-перевозчик, предлагающий быструю, надёжную доставку с возможностью отслеживания. Доступны варианты доставки в тот же или на следующий день.",zh:"Velox Express 提供国际特快寄送服务，快速、可靠且可全程追踪。可选当日或次日送达服务。"},
    "Explore Velox Express":{de:"了解 Velox Express",fr:"Découvrir Velox Express",ru:"Узнать о Velox Express",zh:"了解 Velox Express"},
    "Discover full-service logistics from Velox Global Forwarding — air, ocean, road, and rail freight for businesses of all sizes.":{de:"Entdecken Sie umfassende Logistikdienstleistungen von Velox Global Forwarding – Luft-, See-, Straßen- und Schienengüterverkehr für Unternehmen jeder Größe.",fr:"Découvrez les services logistiques complets de Velox Global Forwarding : fret aérien, maritime, routier et ferroviaire pour les entreprises de toutes tailles.",ru:"Ознакомьтесь с комплексными логистическими услугами Velox Global Forwarding — авиаперевозки, морские, автомобильные и железнодорожные перевозки для компаний любого масштаба.",zh:"了解 Velox Global Forwarding 的综合物流服务——为各种规模的企业提供空运、海运、公路和铁路货运。"},
    "Frequent shippers enjoy volume discounts, dedicated account managers, and streamlined billing. Open an account today.":{de:"Постоянные отправители получают скидки за объём, персональных менеджеров и упрощённый расчёт. Откройте счёт сегодня.",fr:"Les expéditeurs réguliers bénéficient de remises sur volume, de gestionnaires de compte dédiés et d’une facturation simplifiée. Ouvrez un compte dès aujourd’hui.",ru:"Expéditeurs réguliers : profitez de remises sur volume, de responsables de compte dédiés et d’une facturation simplifiée. Ouvrez un compte dès aujourd’hui.",zh:"经常寄件的客户可享受批量折扣、专属客户经理和简化账单服务。立即开设账户。"},
    "Moving cargo across borders with speed, reliability, and complete visibility. From air to ocean, road to rail — we have the right solution for your business.":{de:"Wir transportieren Fracht schnell, zuverlässig und transparent über Grenzen hinweg. Von Luft- und Seefracht bis Straße und Schiene – wir bieten passende Lösungen für Ihr Unternehmen.",fr:"Transportez vos marchandises au-delà des frontières avec rapidité, fiabilité et visibilité. De l’aérien au maritime, de la route au rail, nous proposons une solution adaptée à votre entreprise.",ru:"Перевозим грузы через границы быстро, надёжно и прозрачно. От авиаперевозок до морских, автомобильных и железнодорожных — мы предлагаем решение для вашего бизнеса.",zh:"跨境货运快速、可靠且透明。从空运、海运到公路和铁路，我们为您的企业提供合适的解决方案。"},
    "GET A QUOTE":{de:"ANGEBOT ANFORDERN",fr:"DEMANDER UN DEVIS",ru:"ЗАПРОСИТЬ РАСЧЁТ",zh:"获取报价"},
    "Comprehensive":{de:"Umfassend",fr:"Complet",ru:"Комплексный",zh:"全面"},
    "We offer a full spectrum of freight services designed to move your cargo efficiently and reliably across the globe.":{de:"Wir bieten ein umfassendes Spektrum an Frachtservices, damit Ihre Güter weltweit effizient und zuverlässig transportiert werden.",fr:"Nous proposons une gamme complète de services de fret pour transporter vos marchandises efficacement et de manière fiable dans le monde entier.",ru:"Мы предлагаем полный спектр грузовых услуг для эффективной и надёжной перевозки ваших грузов по всему миру.",zh:"我们提供全面的货运服务，旨在高效、可靠地将您的货物运往全球各地。"},
    "Fast and reliable air cargo services for time-sensitive shipments. Priority handling, shipment tracking, and global network coverage for urgent deliveries.":{de:"Schnelle und zuverlässige Luftfrachtdienste für zeitkritische Sendungen. Bevorzugte Bearbeitung, Sendungsverfolgung und globale Netzwerkabdeckung für dringende Lieferungen.",fr:"Des services de fret aérien rapides et fiables pour les envois urgents. Traitement prioritaire, suivi des envois et couverture du réseau mondial.",ru:"Быстрые и надёжные авиаперевозки для срочных отправлений. Приоритетная обработка, отслеживание и глобальная сеть для срочной доставки.",zh:"为时效性货件提供快速可靠的空运服务。包括优先处理、货件追踪和全球网络覆盖。"},
    "Cost-effective ocean freight solutions for large volumes. FCL, LCL, and breakbulk services worldwide with reliable transit times and complete visibility.":{de:"Kosteneffiziente Seefrachtlösungen für große Volumen. FCL-, LCL- und Stückgutdienste weltweit mit zuverlässigen Laufzeiten und transparenter Sendungsverfolgung.",fr:"Des solutions de fret maritime économiques pour les grands volumes. Services FCL, LCL et marchandises diverses dans le monde entier, avec des délais fiables et une visibilité complète.",ru:"Экономичные решения морских перевозок для крупных партий. Услуги FCL, LCL и перевозка генеральных грузов по всему миру с надёжными сроками и полной прозрачностью.",zh:"为大批量货物提供高性价比海运方案。全球 FCL、LCL 和杂货运输服务，运输时间可靠且全程清晰可见。"},
    "Overland freight services across Europe, North America, and Asia. Full truckload (FTL) and less than truckload (LTL) options with shipment tracking.":{de:"覆盖欧洲、北美和亚洲的陆路货运服务。提供整车（FTL）和零担（LTL）选项，并可查看货件追踪信息。",fr:"Services de fret terrestre en Europe, en Amérique du Nord et en Asie. Options de chargement complet (FTL) et partiel (LTL), avec suivi des envois.",ru:"Наземные грузоперевозки по Европе, Северной Америке и Азии. Доступны полная загрузка автомобиля (FTL) и сборные грузы (LTL) с отслеживанием.",zh:"覆盖欧洲、北美和亚洲的陆路货运服务。提供整车（FTL）和零担（LTL）选项，并可追踪货件。"},
    "Sustainable rail freight solutions for heavy cargo. Landbridge routes connecting continents efficiently with lower carbon emissions and reliable schedules.":{de:"Nachhaltige Schienengüterverkehrslösungen für schwere Fracht. Landbrückenrouten verbinden Kontinente effizient, emissionsärmer und mit zuverlässigen Fahrplänen.",fr:"Des solutions ferroviaires durables pour les marchandises lourdes. Des itinéraires terrestres relient efficacement les continents avec moins d’émissions et des horaires fiables.",ru:"Экологичные железнодорожные перевозки тяжёлых грузов. Наземные маршруты эффективно соединяют континенты с меньшими выбросами и надёжным расписанием.",zh:"为重型货物提供可持续铁路货运方案。陆桥路线高效连接各大洲，碳排放更低且时刻安排可靠。"},
    "Combine the best of air, ocean, road, and rail for optimized cost and transit time. Customized solutions for complex supply chain requirements.":{de:"Kombinieren Sie Luft-, See-, Straßen- und Schienentransport, um Kosten und Laufzeiten zu optimieren. Individuelle Lösungen für komplexe Anforderungen an die Lieferkette.",fr:"Combinez les avantages du transport aérien, maritime, routier et ferroviaire pour optimiser les coûts et les délais. Des solutions personnalisées pour les chaînes logistiques complexes.",ru:"Сочетайте преимущества авиа-, морских, автомобильных и железнодорожных перевозок для оптимизации стоимости и сроков. Индивидуальные решения для сложных цепочек поставок.",zh:"结合空运、海运、公路和铁路运输的优势，优化成本和运输时间。为复杂供应链需求提供定制方案。"},
    "Specialized handling for oversized, heavy, or complex shipments. Engineering, route planning, and execution for large-scale projects.":{de:"Spezielle Handhabung für übergroße, schwere oder komplexe Sendungen. Technische Planung, Routenplanung und Durchführung von Großprojekten.",fr:"Manutention spécialisée pour les envois volumineux, lourds ou complexes. Ingénierie, planification des itinéraires et exécution de projets de grande envergure.",ru:"Специальная обработка крупногабаритных, тяжёлых и сложных отправлений. Инженерная подготовка, планирование маршрутов и реализация масштабных проектов.",zh:"为超大、重型或复杂货件提供专业操作。包括大型项目的工程规划、路线规划和执行。"},
    "Choose the right mode of transport for your cargo, or let us design a multimodal solution for you.":{de:"Wählen Sie die passende Transportart für Ihre Fracht oder lassen Sie uns eine multimodale Lösung für Sie entwickeln.",fr:"Choisissez le mode de transport adapté à votre cargaison ou laissez-nous concevoir une solution multimodale.",ru:"Выберите подходящий вид транспорта для вашего груза или поручите нам разработать мультимодальное решение.",zh:"为您的货物选择合适的运输方式，或让我们为您设计多式联运方案。"},
    "Fastest delivery for time-critical shipments. Priority handling and shipment tracking.":{de:"Schnellste Zustellung für zeitkritische Sendungen. Priorisierte Bearbeitung und Sendungsverfolgung.",fr:"Livraison la plus rapide pour les envois urgents. Traitement prioritaire et suivi des envois.",ru:"Самая быстрая доставка срочных отправлений. Приоритетная обработка и отслеживание.",zh:"为时效性货件提供最快配送。优先处理并支持货件追踪。"},
    "Cost-effective for large volumes. FCL, LCL, and breakbulk services worldwide.":{de:"Kosteneffizient für große Mengen. Weltweite FCL-, LCL- und Stückgutdienste.",fr:"Solution économique pour les grands volumes. Services FCL, LCL et marchandises diverses dans le monde entier.",ru:"Экономичный вариант для крупных партий. Услуги FCL, LCL и перевозка генеральных грузов по всему миру.",zh:"适合大批量货物的高性价比方案。提供全球 FCL、LCL 和杂货运输服务。"},
    "Customs Clearance Experts":{de:"Zollabfertigungsexperten",fr:"Experts en dédouanement",ru:"Эксперты по таможенному оформлению",zh:"清关专家"},
    "Shipment Tracking":{de:"Sendungsverfolgung",fr:"Suivi des envois",ru:"Отслеживание отправлений",zh:"货件追踪"},
    "Sustainable Supply Chains":{de:"Nachhaltige Lieferketten",fr:"Chaînes logistiques durables",ru:"Устойчивые цепочки поставок",zh:"可持续供应链"}
  });

  Object.assign(commonText, {
    "Accessibility Statement | Velox Logistics":{de:"Erklärung zur Barrierefreiheit | Velox Logistics",fr:"Déclaration d’accessibilité | Velox Logistics",ru:"Заявление о доступности | Velox Logistics",zh:"无障碍声明 | Velox Logistics"},
    "Shipment Claims & Returns Support | Velox Logistics":{de:"Unterstützung bei Schadensfällen und Rücksendungen | Velox Logistics",fr:"Assistance pour les réclamations et les retours | Velox Logistics",ru:"Поддержка по претензиям и возвратам | Velox Logistics",zh:"索赔与退货支持 | Velox Logistics"},
    "Contact Velox Logistics | Get in Touch":{de:"Kontakt zu Velox Logistics | Kontakt aufnehmen",fr:"Contacter Velox Logistics | Nous joindre",ru:"Связаться с Velox Logistics",zh:"联系 Velox Logistics"},
    "Global Freight Forwarding | Velox Logistics":{de:"Globale Spedition | Velox Logistics",fr:"Transport international de marchandises | Velox Logistics",ru:"Международная экспедиция грузов | Velox Logistics",zh:"全球货运代理 | Velox Logistics"},
    "Delivery Notifications & Shipment Updates | Velox Logistics":{de:"Zustellbenachrichtigungen und Sendungsaktualisierungen | Velox Logistics",fr:"Notifications de livraison et mises à jour des envois | Velox Logistics",ru:"Уведомления о доставке и обновления отправлений | Velox Logistics",zh:"配送通知与货件更新 | Velox Logistics"},
    "Logistics Solutions & Coordination | Velox Logistics":{de:"Logistiklösungen und -koordination | Velox Logistics",fr:"Solutions et coordination logistiques | Velox Logistics",ru:"Логистические решения и координация | Velox Logistics",zh:"物流解决方案与协调 | Velox Logistics"},
    "Velox Logistics News & Company Updates":{de:"Nachrichten und Unternehmensmeldungen von Velox Logistics",fr:"Actualités et informations de Velox Logistics",ru:"Новости и обновления компании Velox Logistics",zh:"Velox Logistics 新闻与公司动态"},
    "Privacy Policy | Velox Logistics":{de:"Datenschutzerklärung | Velox Logistics",fr:"Politique de confidentialité | Velox Logistics",ru:"Политика конфиденциальности | Velox Logistics",zh:"隐私政策 | Velox Logistics"},
    "Terms of Use | Velox Logistics":{de:"Nutzungsbedingungen | Velox Logistics",fr:"Conditions d’utilisation | Velox Logistics",ru:"Условия использования | Velox Logistics",zh:"使用条款 | Velox Logistics"},
    "Shipping Help Center | Velox Logistics":{de:"Versand-Hilfe-Center | Velox Logistics",fr:"Centre d’aide à l’expédition | Velox Logistics",ru:"Справочный центр по отправке | Velox Logistics",zh:"寄件帮助中心 | Velox Logistics"},
    "Freight Services | Velox Logistics":{de:"Frachtdienstleistungen | Velox Logistics",fr:"Services de fret | Velox Logistics",ru:"Грузовые услуги | Velox Logistics",zh:"货运服务 | Velox Logistics"},
    "Customs Clearance Services | Velox Logistics":{de:"Zollabfertigungsdienste | Velox Logistics",fr:"Services de dédouanement | Velox Logistics",ru:"Услуги таможенного оформления | Velox Logistics",zh:"清关服务 | Velox Logistics"},
    "Velox Logistics Services & Divisions":{de:"Dienstleistungen und Geschäftsbereiche von Velox Logistics",fr:"Services et divisions de Velox Logistics",ru:"Услуги и подразделения Velox Logistics",zh:"Velox Logistics 服务与业务部门"},
    "Velox Logistics Customer Portal Access":{de:"Zugang zum Kundenportal von Velox Logistics",fr:"Accès au portail client Velox Logistics",ru:"Доступ к клиентскому порталу Velox Logistics",zh:"Velox Logistics 客户门户访问"},
    "Velox Logistics Return Label Requests":{de:"Anfragen für Rücksendeetiketten | Velox Logistics",fr:"Demandes d’étiquettes de retour | Velox Logistics",ru:"Запросы этикеток для возврата | Velox Logistics",zh:"Velox Logistics 退货标签申请"},
    "Velox Logistics Account Registration":{de:"Kontoregistrierung bei Velox Logistics",fr:"Inscription au compte Velox Logistics",ru:"Регистрация аккаунта Velox Logistics",zh:"Velox Logistics 账户注册"},
    "Velox Logistics Customer Sign In":{de:"Kundenanmeldung bei Velox Logistics",fr:"Connexion client Velox Logistics",ru:"Вход клиента Velox Logistics",zh:"Velox Logistics 客户登录"},
    "Velox Logistics Customer Support":{de:"Kundendienst von Velox Logistics",fr:"Assistance client Velox Logistics",ru:"Служба поддержки Velox Logistics",zh:"Velox Logistics 客户支持"},
    "Velox Logistics | Global Logistics & Freight Services":{de:"Velox Logistics | Globale Logistik- und Frachtdienste",fr:"Velox Logistics | Services logistiques et de fret mondiaux",ru:"Velox Logistics | Глобальные логистические и грузовые услуги",zh:"Velox Logistics | 全球物流与货运服务"}
  });

  Object.assign(commonText, {
    "Business Shipping & Freight Solutions | Velox Logistics":{de:"Geschäftlicher Versand und Frachtlösungen | Velox Logistics",fr:"Solutions d’expédition et de fret pour les entreprises | Velox Logistics",ru:"Деловые перевозки и грузовые решения | Velox Logistics",zh:"企业运输与货运解决方案 | Velox Logistics"},
    "Business shipping and freight enquiries":{de:"Anfragen zu Geschäftsversand und Fracht",fr:"Demandes d’expédition et de fret pour les entreprises",ru:"Запросы по деловым перевозкам и грузам",zh:"企业运输与货运咨询"},
    "Business shipping support":{de:"Unterstützung für Geschäftsversand",fr:"Assistance à l’expédition professionnelle",ru:"Поддержка деловых перевозок",zh:"企业运输支持"},
    "Account & payment enquiries":{de:"Fragen zu Konto und Zahlung",fr:"Demandes concernant les comptes et paiements",ru:"Вопросы по аккаунтам и оплате",zh:"账户与付款咨询"},
    "Discuss billing arrangements with our team. Any credit terms require separate approval.":{de:"Besprechen Sie Abrechnungsvereinbarungen mit unserem Team. Kreditbedingungen bedürfen einer gesonderten Genehmigung.",fr:"Discutez des modalités de facturation avec notre équipe. Toute condition de crédit nécessite une approbation distincte.",ru:"Обсудите условия расчётов с нашей командой. Любые кредитные условия требуют отдельного согласования.",zh:"请与我们的团队讨论账单安排。任何信用账期均需另行批准。"},
    "Route-based pricing":{de:"Routenabhängige Preise",fr:"Tarification selon l’itinéraire",ru:"Стоимость в зависимости от маршрута",zh:"按路线定价"},
    "Request a quote for your route and shipment details. Rates are confirmed individually.":{de:"Fordern Sie ein Angebot für Ihre Route und Sendungsdetails an. Die Preise werden individuell bestätigt.",fr:"Demandez un devis en indiquant votre itinéraire et les détails de l’envoi. Les tarifs sont confirmés individuellement.",ru:"Запросите расчёт, указав маршрут и сведения об отправлении. Тарифы подтверждаются индивидуально.",zh:"请根据路线和货件详情申请报价。费率将逐项确认。"},
    "Shipment support":{de:"Sendungsunterstützung",fr:"Assistance aux envois",ru:"Поддержка отправлений",zh:"货件支持"},
    "Contact our team for help with a shipment or logistics enquiry.":{de:"Kontaktieren Sie unser Team, wenn Sie Hilfe zu einer Sendung oder Logistikanfrage benötigen.",fr:"Contactez notre équipe pour toute aide concernant un envoi ou une demande logistique.",ru:"Свяжитесь с нашей командой, если вам нужна помощь с отправлением или логистическим запросом.",zh:"如需货件或物流咨询方面的帮助，请联系我们的团队。"},
    "Shipping documentation":{de:"Versanddokumentation",fr:"Documents d’expédition",ru:"Документы для отправки",zh:"运输文件"},
    "Ask about the documents and shipment information available for your service.":{de:"Fragen Sie nach den für Ihren Service verfügbaren Dokumenten und Sendungsinformationen.",fr:"Renseignez-vous sur les documents et les informations d’expédition disponibles pour votre service.",ru:"Уточните, какие документы и сведения об отправлении доступны для вашей услуги.",zh:"咨询您所选服务可提供的文件和货件信息。"},
    "Ready to Scale Your Operations?":{de:"Bereit, Ihre Abläufe auszubauen?",fr:"Prêt à développer vos activités ?",ru:"Готовы расширить свои операции?",zh:"准备扩大业务规模了吗？"},
    "Tell us about your shipping needs and we’ll explain which services may be available.":{de:"Teilen Sie uns Ihre Versandanforderungen mit. Wir erläutern Ihnen, welche Dienstleistungen verfügbar sein könnten.",fr:"Présentez-nous vos besoins d’expédition et nous vous expliquerons les services susceptibles d’être disponibles.",ru:"Расскажите о своих потребностях в перевозке, и мы объясним, какие услуги могут быть доступны.",zh:"请告诉我们您的运输需求，我们将说明可能提供的服务。"},
    "Careers at Velox Logistics":{de:"Karriere bei Velox Logistics",fr:"Carrières chez Velox Logistics",ru:"Карьера в Velox Logistics",zh:"Velox Logistics 职业发展"},
    "Join Our Team":{de:"Werden Sie Teil unseres Teams",fr:"Rejoignez notre équipe",ru:"Присоединяйтесь к нашей команде",zh:"加入我们的团队"},
    "Build your career with Velox Logistics.":{de:"Gestalten Sie Ihre Karriere bei Velox Logistics.",fr:"Construisez votre carrière avec Velox Logistics.",ru:"Стройте карьеру в Velox Logistics.",zh:"在 Velox Logistics 开启您的职业发展。"},
    "Current Opportunities":{de:"Aktuelle Stellenangebote",fr:"Postes actuellement disponibles",ru:"Текущие вакансии",zh:"当前职位机会"},
    "There are no verified vacancies published yet.":{de:"Derzeit sind keine bestätigten Stellenangebote veröffentlicht.",fr:"Aucune offre d’emploi vérifiée n’est actuellement publiée.",ru:"Подтверждённые вакансии пока не опубликованы.",zh:"目前尚未发布经确认的职位空缺。"},
    "New positions will be listed here after they are approved and confirmed.":{de:"Neue Stellen werden hier veröffentlicht, sobald sie genehmigt und bestätigt wurden.",fr:"Les nouveaux postes seront publiés ici après leur approbation et confirmation.",ru:"Новые вакансии будут опубликованы здесь после утверждения и подтверждения.",zh:"新职位将在获批并确认后发布于此。"},
    "For employment enquiries, email":{de:"Bei Fragen zu Beschäftigungsmöglichkeiten schreiben Sie an",fr:"Pour toute question concernant l’emploi, écrivez à",ru:"По вопросам трудоустройства пишите на адрес",zh:"如有招聘相关咨询，请发送邮件至"},
    "and attach your CV. New vacancies will be published here once they are approved.":{de:"und fügen Sie Ihren Lebenslauf bei. Neue Stellenangebote werden hier nach Genehmigung veröffentlicht.",fr:"et joignez votre CV. Les nouvelles offres seront publiées ici après approbation.",ru:"и приложите резюме. Новые вакансии будут опубликованы здесь после утверждения.",zh:"并附上您的简历。新职位获批后将在此发布。"},
    "Apply for Position":{de:"Auf Stelle bewerben",fr:"Postuler à ce poste",ru:"Откликнуться на вакансию",zh:"申请职位"},
    "Online applications are not connected yet. Submitting this form will not send your CV to Velox. Please email careers@veloxlogist.com and attach your CV if you wish to enquire.":{de:"Online-Bewerbungen sind noch nicht angebunden. Wenn Sie dieses Formular absenden, wird Ihr Lebenslauf nicht an Velox übermittelt. Senden Sie Ihre Anfrage bitte per E-Mail an careers@veloxlogist.com und fügen Sie Ihren Lebenslauf bei.",fr:"Les candidatures en ligne ne sont pas encore connectées. L’envoi de ce formulaire ne transmettra pas votre CV à Velox. Pour toute demande, écrivez à careers@veloxlogist.com en joignant votre CV.",ru:"Онлайн-подача заявок пока не подключена. Отправка этой формы не передаст ваше резюме в Velox. Для обращения отправьте письмо на careers@veloxlogist.com и приложите резюме.",zh:"在线申请功能尚未接通。提交此表单不会将您的简历发送给 Velox。如需咨询，请发送邮件至 careers@veloxlogist.com 并附上简历。"},
    "Resume / CV (PDF)":{de:"Lebenslauf (PDF)",fr:"CV (PDF)",ru:"Резюме (PDF)",zh:"简历（PDF）"},
    "Cover Letter":{de:"Anschreiben",fr:"Lettre de motivation",ru:"Сопроводительное письмо",zh:"求职信"},
    "Send Application":{de:"Bewerbung senden",fr:"Envoyer la candidature",ru:"Отправить заявку",zh:"提交申请"},
    "Application Received! We will contact you shortly.":{de:"Bewerbung eingegangen! Wir werden uns in Kürze bei Ihnen melden.",fr:"Candidature reçue ! Nous vous contacterons prochainement.",ru:"Заявка получена! Мы свяжемся с вами в ближайшее время.",zh:"已收到申请！我们会尽快与您联系。"},
    "CUSTOMER SERVICE":{de:"KUNDENSERVICE",fr:"SERVICE CLIENT",ru:"ОБСЛУЖИВАНИЕ КЛИЕНТОВ",zh:"客户服务"},
    "How Can":{de:"Wie können",fr:"Comment pouvons-nous",ru:"Чем мы можем",zh:"我们能如何"},
    "We Help":{de:"wir helfen",fr:"vous aider",ru:"помочь",zh:"帮助"},
    "You?":{de:"Ihnen?",fr:"?",ru:"вам?",zh:"您？"},
    "Browse our help topics, submit a ticket, or give us your feedback. We're here to support you every step of the way.":{de:"Durchsuchen Sie unsere Hilfethemen, senden Sie ein Ticket oder geben Sie uns Feedback. Wir unterstützen Sie bei jedem Schritt.",fr:"Parcourez nos rubriques d’aide, soumettez un ticket ou partagez vos commentaires. Nous sommes là pour vous accompagner à chaque étape.",ru:"Изучите разделы помощи, отправьте заявку или оставьте отзыв. Мы готовы поддерживать вас на каждом этапе.",zh:"浏览帮助主题、提交工单或提供反馈。我们将在每一步为您提供支持。"},
    "Search":{de:"Suchen",fr:"Rechercher",ru:"Поиск",zh:"搜索"},
    "Find answers to the most common questions about tracking, shipping, billing, and more.":{de:"Finden Sie Antworten auf häufige Fragen zu Sendungsverfolgung, Versand, Abrechnung und mehr.",fr:"Trouvez des réponses aux questions fréquentes sur le suivi, l’expédition, la facturation et plus encore.",ru:"Найдите ответы на частые вопросы об отслеживании, доставке, оплате и многом другом.",zh:"查找有关追踪、运输、账单等常见问题的答案。"},
    "Tracking & Delivery":{de:"Sendungsverfolgung und Zustellung",fr:"Suivi et livraison",ru:"Отслеживание и доставка",zh:"追踪与配送"},
    "Shipping Rates":{de:"Versandkosten",fr:"Tarifs d’expédition",ru:"Тарифы на доставку",zh:"运费"},
    "Customs & Duties":{de:"Zoll und Abgaben",fr:"Douanes et droits",ru:"Таможня и пошлины",zh:"海关与关税"},
    "Billing & Invoices":{de:"Abrechnung und Rechnungen",fr:"Facturation et factures",ru:"Оплата и счета",zh:"账单与发票"},
    "View All FAQs":{de:"Alle FAQs anzeigen",fr:"Voir toutes les FAQ",ru:"Посмотреть все вопросы",zh:"查看全部常见问题"},
    "Enter shipment details for reference only. This page does not submit a booking or issue a shipping label.":{de:"Geben Sie Sendungsdetails nur zu Referenzzwecken ein. Diese Seite übermittelt keine Buchung und stellt kein Versandetikett aus.",fr:"Saisissez les détails de l’envoi à titre indicatif uniquement. Cette page ne réserve pas d’expédition et ne délivre pas d’étiquette.",ru:"Введите сведения об отправлении только для справки. Эта страница не оформляет бронирование и не выдаёт транспортную этикетку.",zh:"输入货件详情仅供参考。此页面不会提交预订或签发运输标签。"},
    "Enter your sender, receiver and package details below.":{de:"Geben Sie unten die Angaben zu Absender, Empfänger und Paket ein.",fr:"Saisissez ci-dessous les informations relatives à l’expéditeur, au destinataire et au colis.",ru:"Введите ниже данные отправителя, получателя и посылки.",zh:"请在下方填写寄件人、收件人和包裹信息。"},
    "ESTIMATE ONLY — This document is for planning purposes. It is not a booking confirmation, tax invoice or payment request.":{de:"NUR SCHÄTZUNG – Dieses Dokument dient der Planung. Es ist weder eine Buchungsbestätigung noch eine Steuerrechnung oder Zahlungsaufforderung.",fr:"ESTIMATION UNIQUEMENT — Ce document est fourni à des fins de planification. Il ne constitue ni une confirmation de réservation, ni une facture fiscale, ni une demande de paiement.",ru:"ТОЛЬКО ОЦЕНКА — этот документ предназначен для планирования. Он не является подтверждением бронирования, налоговым счётом или требованием об оплате.",zh:"仅供估算——本文件用于规划，不构成预订确认、税务发票或付款请求。"},
    "Simply enter your tracking number in the search box above and click Track. You'll see the latest tracking updates recorded for your shipment, including available dates, locations and status information.":{de:"Geben Sie einfach Ihre Sendungsnummer in das Suchfeld oben ein und klicken Sie auf „Verfolgen“. Sie sehen die neuesten für Ihre Sendung erfassten Aktualisierungen, einschließlich verfügbarer Daten, Orte und Statusinformationen.",fr:"Saisissez simplement votre numéro de suivi dans le champ de recherche ci-dessus et cliquez sur « Suivre ». Vous verrez les dernières mises à jour enregistrées pour votre envoi, notamment les dates, lieux et statuts disponibles.",ru:"Введите номер отслеживания в поле поиска выше и нажмите «Отследить». Вы увидите последние зарегистрированные обновления по отправлению, включая доступные даты, местоположения и сведения о статусе.",zh:"只需在上方搜索框中输入追踪号码并点击“追踪”。您将看到该货件最新记录的追踪更新，包括可用日期、地点和状态信息。"},
    "If your tracking number isn't recognized, it may not have been scanned into our system yet. Please wait 24-48 hours after shipping and try again. If the issue persists, contact our support team.":{de:"Wenn Ihre Sendungsnummer nicht erkannt wird, wurde sie möglicherweise noch nicht in unser System eingelesen. Warten Sie nach dem Versand 24–48 Stunden und versuchen Sie es erneut. Wenn das Problem weiterhin besteht, kontaktieren Sie unser Support-Team.",fr:"Si votre numéro de suivi n’est pas reconnu, il se peut qu’il n’ait pas encore été enregistré dans notre système. Veuillez patienter 24 à 48 heures après l’expédition, puis réessayez. Si le problème persiste, contactez notre assistance.",ru:"Если номер отслеживания не распознаётся, возможно, он ещё не был зарегистрирован в нашей системе. Подождите 24–48 часов после отправки и повторите попытку. Если проблема сохраняется, обратитесь в службу поддержки.",zh:"如果系统无法识别您的追踪号码，可能是该号码尚未录入系统。寄出后请等待 24–48 小时再试。如问题仍然存在，请联系我们的支持团队。"}
  });

  Object.assign(commonText, {
    "About Velox Logistics | Our Company":{de:"Über Velox Logistics | Unser Unternehmen",fr:"À propos de Velox Logistics | Notre entreprise",ru:"О Velox Logistics | Наша компания",zh:"关于 Velox Logistics | 公司介绍"},
    "Logistics Services | Velox Logistics":{de:"Logistikdienstleistungen | Velox Logistics",fr:"Services logistiques | Velox Logistics",ru:"Логистические услуги | Velox Logistics",zh:"物流服务 | Velox Logistics"},
    "Shipment Information & Shipping Enquiries | Velox Logistics":{de:"Sendungsinformationen und Versandanfragen | Velox Logistics",fr:"Informations sur les envois et demandes d’expédition | Velox Logistics",ru:"Информация об отправлениях и запросы на доставку | Velox Logistics",zh:"货件信息与运输咨询 | Velox Logistics"},
    "Track Your Shipment Online | Velox Logistics":{de:"Sendung online verfolgen | Velox Logistics",fr:"Suivre votre envoi en ligne | Velox Logistics",ru:"Отслеживайте отправление онлайн | Velox Logistics",zh:"在线追踪货件 | Velox Logistics"},
    "Request a Freight & Shipping Quote | Velox Logistics":{de:"Fracht- und Versandangebot anfordern | Velox Logistics",fr:"Demander un devis de fret et d’expédition | Velox Logistics",ru:"Запросить расчёт стоимости перевозки и доставки | Velox Logistics",zh:"申请货运与运输报价 | Velox Logistics"},
    "Additional Notes":{de:"Zusätzliche Hinweise",fr:"Notes complémentaires",ru:"Дополнительные примечания",zh:"补充说明"},
    "Leave empty":{de:"Leer lassen",fr:"Laisser vide",ru:"Оставить пустым",zh:"请留空"},
    "LEARN MORE":{de:"MEHR ERFAHREN",fr:"EN SAVOIR PLUS",ru:"УЗНАТЬ БОЛЬШЕ",zh:"了解更多"},
    "Built on":{de:"Aufgebaut auf",fr:"Fondé sur",ru:"Основано на",zh:"建立于"},
    "Trust":{de:"Vertrauen",fr:"Confiance",ru:"Доверие",zh:"信任"},
    "& Excellence":{de:"und Exzellenz",fr:"et l’excellence",ru:"и совершенство",zh:"与卓越"},
    "ABOUT VELOX":{de:"ÜBER VELOX",fr:"À PROPOS DE VELOX",ru:"О VELOX",zh:"关于 VELOX"},
    "Velox Logistics provides courier, freight and cross-border logistics solutions, with a focus on dependable service, clear communication and customer experience.":{de:"Velox Logistics bietet Kurier-, Fracht- und grenzüberschreitende Logistiklösungen mit Schwerpunkt auf zuverlässigem Service, klarer Kommunikation und Kundenerfahrung.",fr:"Velox Logistics propose des solutions de messagerie, de fret et de logistique transfrontalière, en mettant l’accent sur la fiabilité du service, la clarté de la communication et l’expérience client.",ru:"Velox Logistics предлагает курьерские, грузовые и трансграничные логистические решения, уделяя особое внимание надёжности услуг, понятной коммуникации и качеству обслуживания клиентов.",zh:"Velox Logistics 提供快递、货运和跨境物流解决方案，注重服务可靠性、沟通清晰度和客户体验。"},
    "Velox Logistics provides courier, freight and cross-border logistics solutions, with a focus on speed, reliability and customer experience.":{de:"Velox Logistics bietet Kurier-, Fracht- und grenzüberschreitende Logistiklösungen mit Schwerpunkt auf Geschwindigkeit, Zuverlässigkeit und Kundenerfahrung.",fr:"Velox Logistics propose des solutions de messagerie, de fret et de logistique transfrontalière, axées sur la rapidité, la fiabilité et l’expérience client.",ru:"Velox Logistics предлагает курьерские, грузовые и трансграничные логистические решения, уделяя особое внимание скорости, надёжности и качеству обслуживания клиентов.",zh:"Velox Logistics 提供快递、货运和跨境物流解决方案，注重速度、可靠性和客户体验。"},
    "We support enquiries across air, ocean, road and rail freight options. Available services, routing, tracking information and handling arrangements are confirmed for each shipment.":{de:"Wir unterstützen Anfragen zu Luft-, See-, Straßen- und Schienengüterverkehr. Verfügbare Dienstleistungen, Routen, Sendungsverfolgungsinformationen und Handhabungsvereinbarungen werden für jede Sendung bestätigt.",fr:"Nous accompagnons les demandes concernant le fret aérien, maritime, routier et ferroviaire. Les services disponibles, itinéraires, informations de suivi et modalités de manutention sont confirmés pour chaque envoi.",ru:"Мы рассматриваем запросы на авиаперевозки, морские, автомобильные и железнодорожные перевозки. Доступные услуги, маршруты, сведения об отслеживании и условия обработки подтверждаются для каждого отправления.",zh:"我们支持空运、海运、公路和铁路货运咨询。每件货物的可用服务、路线、追踪信息和操作安排均需逐项确认。"},
    "Our core values guide everything we do — from how we treat our customers to how we operate our global network.":{de:"Unsere Grundwerte bestimmen unser gesamtes Handeln – vom Umgang mit Kunden bis zum Betrieb unseres globalen Netzwerks.",fr:"Nos valeurs fondamentales guident toutes nos actions, de la relation avec nos clients à l’exploitation de notre réseau mondial.",ru:"Наши основные ценности определяют всё, что мы делаем: от отношения к клиентам до работы нашей глобальной сети.",zh:"我们的核心价值观指导着一切工作，从客户服务方式到全球网络的运营。"},
    "We move fast to get your shipments where they need to go. Our network is optimized for speed without compromising reliability.":{de:"Wir handeln schnell, damit Ihre Sendungen ihr Ziel erreichen. Unser Netzwerk ist auf Geschwindigkeit ausgelegt, ohne die Zuverlässigkeit zu beeinträchtigen.",fr:"Nous agissons rapidement pour acheminer vos envois à destination. Notre réseau est optimisé pour la rapidité sans compromettre la fiabilité.",ru:"Мы оперативно доставляем ваши отправления в пункт назначения. Наша сеть оптимизирована для скорости без ущерба надёжности.",zh:"我们快速运送货件至目的地。我们的网络在确保可靠性的同时优化运输速度。"}
  });

  Object.assign(commonText, {
    "Report a lost or damaged package, or initiate a return. We're here to help resolve any issues quickly.":{de:"Melden Sie ein verlorenes oder beschädigtes Paket oder leiten Sie eine Rücksendung ein. Wir helfen Ihnen, Probleme schnell zu klären.",fr:"Signalez un colis perdu ou endommagé, ou lancez un retour. Nous sommes là pour vous aider à résoudre rapidement tout problème.",ru:"Сообщите об утерянной или повреждённой посылке либо оформите возврат. Мы поможем оперативно решить возникшую проблему.",zh:"报告包裹丢失或损坏，或发起退货申请。我们将协助您尽快解决问题。"},
    "Follow these four simple steps to report and resolve your claim quickly.":{de:"Befolgen Sie diese vier einfachen Schritte, um Ihren Schadensfall schnell zu melden und zu klären.",fr:"Suivez ces quatre étapes simples pour signaler et résoudre rapidement votre réclamation.",ru:"Выполните четыре простых шага, чтобы быстро заявить претензию и урегулировать её.",zh:"按照以下四个简单步骤快速提交并处理索赔。"},
    "Submit your claim with details about the shipment, including tracking number, issue type, and description.":{de:"Reichen Sie Ihre Schadensmeldung mit Sendungsdetails ein, einschließlich Sendungsnummer, Problemart und Beschreibung.",fr:"Soumettez votre réclamation avec les détails de l’envoi, notamment le numéro de suivi, le type de problème et sa description.",ru:"Отправьте претензию с данными об отправлении, включая номер отслеживания, тип проблемы и её описание.",zh:"提交索赔时请提供货件详情，包括追踪号码、问题类型和说明。"},
    "Provide supporting documents such as photos, invoices, and proof of value to support your claim.":{de:"Legen Sie zur Unterstützung Ihrer Schadensmeldung Belege wie Fotos, Rechnungen und Wertnachweise bei.",fr:"Fournissez des justificatifs tels que des photos, des factures et une preuve de valeur à l’appui de votre réclamation.",ru:"Приложите подтверждающие документы, например фотографии, счета и доказательство стоимости.",zh:"请提供照片、发票和价值证明等支持文件，以支持您的索赔。"},
    "Our claims team reviews your submission and investigates the issue with our operations and carrier partners.":{de:"Unser Schadenteam prüft Ihre Einreichung und untersucht den Vorfall gemeinsam mit unseren Betriebs- und Transportpartnern.",fr:"Notre équipe des réclamations examine votre dossier et enquête sur le problème avec nos équipes opérationnelles et nos partenaires transporteurs.",ru:"Наша команда по претензиям рассмотрит ваше обращение и расследует проблему совместно с операционными и транспортными партнёрами.",zh:"我们的索赔团队将审核您的提交内容，并与运营及承运合作伙伴调查相关问题。"},
    "If a claim is accepted, the next steps and any applicable resolution will be explained by the support team. Timing depends on the investigation and applicable service terms.":{de:"Wird eine Schadensmeldung anerkannt, erläutert unser Support-Team die nächsten Schritte und eine gegebenenfalls mögliche Lösung. Die Dauer hängt von der Untersuchung und den geltenden Servicebedingungen ab.",fr:"Si une réclamation est acceptée, notre équipe d’assistance expliquera les prochaines étapes et la solution éventuelle. Les délais dépendent de l’enquête et des conditions de service applicables.",ru:"Если претензия будет принята, служба поддержки объяснит дальнейшие действия и возможный способ урегулирования. Сроки зависят от расследования и применимых условий обслуживания.",zh:"如果索赔获批，支持团队将说明后续步骤及适用的解决方案。处理时间取决于调查情况和适用的服务条款。"},
    "After submitting, reply to the ticket acknowledgement email if you need to provide photographs, invoices or other supporting documents.":{de:"Wenn Sie nach dem Absenden Fotos, Rechnungen oder weitere Belege einreichen möchten, antworten Sie bitte auf die Eingangsbestätigung des Tickets per E-Mail.",fr:"Après l’envoi, répondez à l’e-mail d’accusé de réception du ticket si vous devez fournir des photos, des factures ou d’autres justificatifs.",ru:"После отправки ответьте на письмо с подтверждением получения заявки, если вам нужно предоставить фотографии, счета или другие подтверждающие документы.",zh:"提交后，如需提供照片、发票或其他支持文件，请回复工单确认邮件。"},
    "Upload photos, invoices, or other supporting documents.":{de:"Laden Sie Fotos, Rechnungen oder andere Belege hoch.",fr:"Téléversez des photos, des factures ou d’autres justificatifs.",ru:"Загрузите фотографии, счета или другие подтверждающие документы.",zh:"上传照片、发票或其他支持文件。"},
    "Use the form below to submit a return request. Our support team will review it and reply with the next steps.":{de:"Verwenden Sie das folgende Formular, um eine Rücksendeanfrage einzureichen. Unser Support-Team prüft sie und informiert Sie über die nächsten Schritte.",fr:"Utilisez le formulaire ci-dessous pour soumettre une demande de retour. Notre équipe d’assistance l’examinera et vous indiquera les prochaines étapes.",ru:"Используйте форму ниже, чтобы отправить запрос на возврат. Наша служба поддержки рассмотрит его и сообщит о дальнейших действиях.",zh:"请使用下方表单提交退货申请。我们的支持团队将审核并回复后续步骤。"},
    "Send your return request to Velox Support for review.":{de:"Senden Sie Ihre Rücksendeanfrage zur Prüfung an den Velox-Support.",fr:"Envoyez votre demande de retour à l’assistance Velox pour examen.",ru:"Отправьте запрос на возврат в службу поддержки Velox для рассмотрения.",zh:"将退货申请发送至 Velox 客户支持审核。"},
    "Once a return has been reviewed and an authorized label has been issued, follow the instructions provided by our support team.":{de:"Nachdem eine Rücksendung geprüft und ein autorisiertes Etikett ausgestellt wurde, befolgen Sie die Anweisungen unseres Support-Teams.",fr:"Une fois le retour examiné et une étiquette autorisée délivrée, suivez les instructions fournies par notre équipe d’assistance.",ru:"После рассмотрения возврата и выдачи разрешённой этикетки следуйте инструкциям службы поддержки.",zh:"退货经审核并签发授权标签后，请按照支持团队提供的说明操作。"},
    "Pack your item securely and follow the drop-off or collection instructions provided by our support team.":{de:"Verpacken Sie den Artikel sicher und befolgen Sie die Abgabe- oder Abholanweisungen unseres Support-Teams.",fr:"Emballez soigneusement votre article et suivez les instructions de dépôt ou de collecte fournies par notre équipe d’assistance.",ru:"Надёжно упакуйте товар и следуйте инструкциям службы поддержки по сдаче или забору отправления.",zh:"请妥善包装物品，并按照支持团队提供的投递或取件说明操作。"},
    "Return labels are issued after a return request has been reviewed and authorized. Submit a request or contact support for assistance.":{de:"Rücksendeetiketten werden erst ausgestellt, nachdem eine Rücksendeanfrage geprüft und genehmigt wurde. Senden Sie eine Anfrage oder wenden Sie sich an den Support.",fr:"Les étiquettes de retour sont délivrées après examen et autorisation de la demande. Soumettez une demande ou contactez l’assistance pour obtenir de l’aide.",ru:"Этикетки для возврата выдаются после рассмотрения и одобрения запроса. Отправьте запрос или обратитесь в службу поддержки.",zh:"退货申请经审核并获批准后才会签发退货标签。请提交申请或联系支持团队寻求帮助。"},
    "Submit your return-label request for review. A label is not issued automatically.":{de:"Отправьте запрос на возвратную этикетку для рассмотрения. Этикетка не выдаётся автоматически.",fr:"Soumettez votre demande d’étiquette de retour pour examen. L’étiquette n’est pas délivrée automatiquement.",ru:"Senden Sie Ihre Anfrage für ein Rücksendeetikett zur Prüfung. Ein Etikett wird nicht automatisch ausgestellt.",zh:"提交退货标签申请以供审核。系统不会自动签发标签。"},
    "Submitting this form creates a return-label request for review. It does not issue a shipping label or confirm that a return has been approved.":{de:"Mit dem Absenden dieses Formulars wird eine Anfrage für ein Rücksendeetikett zur Prüfung erstellt. Es wird kein Versandetikett ausgestellt und keine Rücksendung genehmigt.",fr:"L’envoi de ce formulaire crée une demande d’étiquette de retour à examiner. Il ne délivre pas d’étiquette d’expédition et ne confirme pas l’approbation du retour.",ru:"Отправка этой формы создаёт запрос на возвратную этикетку для рассмотрения. Она не выдаёт транспортную этикетку и не подтверждает одобрение возврата.",zh:"提交此表单会创建退货标签审核申请，但不会签发运输标签，也不代表退货已获批准。"},
    "Send us an email. Response times depend on the nature of your enquiry.":{de:"Senden Sie uns eine E-Mail. Die Antwortzeit hängt von der Art Ihrer Anfrage ab.",fr:"Envoyez-nous un e-mail. Le délai de réponse dépend de la nature de votre demande.",ru:"Напишите нам по электронной почте. Время ответа зависит от характера запроса.",zh:"给我们发送电子邮件。回复时间取决于咨询内容。"},
    "Call us for urgent matters.":{de:"Rufen Sie uns bei dringenden Angelegenheiten an.",fr:"Appelez-nous pour les demandes urgentes.",ru:"По срочным вопросам позвоните нам.",zh:"如有紧急事项，请致电联系我们。"},
    "Start a secure conversation with our customer support team.":{de:"Starten Sie eine sichere Unterhaltung mit unserem Kundendienstteam.",fr:"Démarrez une conversation sécurisée avec notre équipe d’assistance client.",ru:"Начните защищённый диалог с нашей службой поддержки клиентов.",zh:"与我们的客户支持团队开始安全对话。"},
    "Submit a ticket and follow replies through your secure conversation link.":{de:"Senden Sie ein Ticket und verfolgen Sie Antworten über Ihren sicheren Gesprächslink.",fr:"Soumettez un ticket et suivez les réponses via votre lien de conversation sécurisé.",ru:"Отправьте заявку и следите за ответами по защищённой ссылке на переписку.",zh:"提交工单，并通过安全对话链接查看回复。"},
    "Quick answers to common support queries.":{de:"Kurze Antworten auf häufige Supportfragen.",fr:"Des réponses rapides aux questions fréquentes adressées à l’assistance.",ru:"Краткие ответы на распространённые вопросы в службу поддержки.",zh:"常见支持问题的快速解答。"},
    "Rates depend on package size, weight, and destination. Use the":{de:"Die Preise hängen von Paketgröße, Gewicht und Zielort ab. Nutzen Sie den",fr:"Les tarifs dépendent de la taille du colis, de son poids et de sa destination. Utilisez le",ru:"Тарифы зависят от размера и веса посылки, а также пункта назначения. Используйте",zh:"费率取决于包裹尺寸、重量和目的地。请使用"},
    "for an indicative estimate, then contact our team for a confirmed rate.":{de:"für eine unverbindliche Schätzung und kontaktieren Sie anschließend unser Team, um den Preis bestätigen zu lassen.",fr:"pour obtenir une estimation indicative, puis contactez notre équipe pour confirmer le tarif.",ru:"для предварительной оценки, а затем свяжитесь с нашей командой для подтверждения тарифа.",zh:"获取参考估算，然后联系我们的团队确认费率。"},
    "How do I file a claim for a lost parcel?":{de:"Wie melde ich einen Anspruch für ein verlorenes Paket?",fr:"Comment déposer une réclamation pour un colis perdu ?",ru:"Как подать претензию по утерянной посылке?",zh:"如何为丢失的包裹提交索赔？"},
    "With your tracking number and details. Submit a support ticket using the form below.":{de:"mit Ihrer Sendungsnummer und den Details. Senden Sie über das folgende Formular ein Support-Ticket.",fr:"avec votre numéro de suivi et les détails. Soumettez un ticket d’assistance à l’aide du formulaire ci-dessous.",ru:"с номером отслеживания и подробностями. Отправьте заявку в поддержку через форму ниже.",zh:"并提供追踪号码和详情。请使用下方表单提交支持工单。"},
    "Do you offer international shipping?":{de:"Bieten Sie internationalen Versand an?",fr:"Proposez-vous des expéditions internationales ?",ru:"Вы предлагаете международную доставку?",zh:"你们提供国际运输服务吗？"},
    "Service availability depends on the origin, destination, and cargo. Visit our":{de:"Die Verfügbarkeit hängt von Abgangsort, Zielort und Fracht ab. Besuchen Sie unsere",fr:"La disponibilité dépend de l’origine, de la destination et de la cargaison. Consultez notre",ru:"Доступность зависит от пункта отправления, назначения и груза. Посетите нашу",zh:"服务可用性取决于起运地、目的地和货物。请访问我们的"},
    "for more.":{de:"für weitere Informationen.",fr:"pour en savoir plus.",ru:"для получения дополнительной информации.",zh:"了解更多信息。"},
    "How do I update my address?":{de:"Wie kann ich meine Adresse aktualisieren?",fr:"Comment mettre à jour mon adresse ?",ru:"Как изменить адрес?",zh:"如何更新我的地址？"},
    "Customer account access is not active yet. Contact support for assistance.":{de:"Der Zugang zum Kundenkonto ist noch nicht aktiv. Wenden Sie sich an den Support.",fr:"L’accès au compte client n’est pas encore actif. Contactez l’assistance pour obtenir de l’aide.",ru:"Доступ к клиентскому аккаунту пока не активен. Обратитесь в службу поддержки.",zh:"客户账户访问功能尚未启用。如需帮助，请联系支持团队。"},
    "What payment methods do you accept?":{de:"Welche Zahlungsmethoden akzeptieren Sie?",fr:"Quels modes de paiement acceptez-vous ?",ru:"Какие способы оплаты вы принимаете?",zh:"你们接受哪些付款方式？"},
    "Payment options are confirmed during an authorized booking. Do not send card details through this website or by email.":{de:"Zahlungsoptionen werden im Rahmen einer autorisierten Buchung bestätigt. Senden Sie keine Kartendaten über diese Website oder per E-Mail.",fr:"Les moyens de paiement sont confirmés lors d’une réservation autorisée. N’envoyez pas de données de carte via ce site ou par e-mail.",ru:"Способы оплаты подтверждаются в рамках оформленного бронирования. Не отправляйте данные карты через сайт или по электронной почте.",zh:"付款方式将在授权预订过程中确认。请勿通过本网站或电子邮件发送银行卡信息。"},
    "Website availability and content":{de:"Verfügbarkeit und Inhalte der Website",fr:"Disponibilité et contenu du site",ru:"Доступность и содержание сайта",zh:"网站可用性与内容"},
    "This website may link to third-party websites or services. Velox does not control their content, availability, security, or privacy practices. Access them at your own discretion and review their terms.":{de:"Diese Website kann Links zu Websites oder Diensten Dritter enthalten. Velox hat keine Kontrolle über deren Inhalte, Verfügbarkeit, Sicherheit oder Datenschutzpraktiken. Der Zugriff erfolgt auf eigene Verantwortung; prüfen Sie die jeweiligen Bedingungen.",fr:"Ce site peut contenir des liens vers des sites ou services tiers. Velox ne contrôle pas leur contenu, leur disponibilité, leur sécurité ni leurs pratiques de confidentialité. Vous y accédez à votre discrétion et devez consulter leurs conditions.",ru:"На этом сайте могут размещаться ссылки на сторонние сайты или сервисы. Velox не контролирует их содержание, доступность, безопасность или политику конфиденциальности. Переходите по ним на своё усмотрение и ознакомьтесь с их условиями.",zh:"本网站可能包含第三方网站或服务的链接。Velox 不控制其内容、可用性、安全性或隐私做法。访问这些链接由您自行决定，并请查看其条款。"},
    "Velox may update, suspend, or remove website content or functions. Reasonable efforts may be made to keep information current, but no guarantee is made that every page or feature will always be available or error-free.":{de:"Velox kann Website-Inhalte oder Funktionen aktualisieren, aussetzen oder entfernen. Wir bemühen uns in angemessenem Umfang um aktuelle Informationen, garantieren jedoch nicht, dass jede Seite oder Funktion jederzeit verfügbar oder fehlerfrei ist.",fr:"Velox peut mettre à jour, suspendre ou supprimer le contenu ou les fonctions du site. Des efforts raisonnables peuvent être déployés pour maintenir les informations à jour, sans garantir que chaque page ou fonction sera toujours disponible ou exempte d’erreurs.",ru:"Velox может обновлять, приостанавливать или удалять содержимое и функции сайта. Мы прилагаем разумные усилия для актуализации информации, но не гарантируем постоянную доступность и отсутствие ошибок на каждой странице или в каждой функции.",zh:"Velox 可能会更新、暂停或删除网站内容或功能。我们会尽合理努力保持信息最新，但不保证所有页面或功能始终可用或完全无错误。"}
  });

  Object.assign(commonText, {
    "Our customer support team can help with shipment enquiries and documentation.ation.":{de:"Unser Kundendienstteam unterstützt Sie bei Fragen zu Sendungen und Dokumenten.",fr:"Notre équipe d’assistance peut vous aider pour les demandes concernant les envois et les documents.",ru:"Наша служба поддержки поможет с вопросами об отправлениях и документации.",zh:"我们的客户支持团队可协助处理货件和文件相关咨询。"},
    "Contact Support":{de:"Support kontaktieren",fr:"Contacter l’assistance",ru:"Связаться с поддержкой",zh:"联系支持团队"},
    "Sustainable business begins with low-carbon supply chains. Explore our Velox EcoRoute program for lower-carbon shipping options.":{de:"Nachhaltiges Wirtschaften beginnt mit CO₂-ärmeren Lieferketten. Entdecken Sie unser Velox-EcoRoute-Programm mit emissionsärmeren Versandoptionen.",fr:"Une entreprise durable commence par des chaînes logistiques à faibles émissions de carbone. Découvrez notre programme Velox EcoRoute et ses options d’expédition à empreinte carbone réduite.",ru:"Устойчивый бизнес начинается с низкоуглеродных цепочек поставок. Узнайте о программе Velox EcoRoute и вариантах доставки с меньшим углеродным следом.",zh:"可持续业务始于低碳供应链。了解我们的 Velox EcoRoute 计划及低碳运输选项。"},
    "Velox EcoRoute":{de:"Velox EcoRoute",fr:"Velox EcoRoute",ru:"Velox EcoRoute",zh:"Velox EcoRoute"},
    "Our fleet of branded trucks delivers your shipments across borders with speed, safety, and reliability.":{de:"Unsere markierten Lkw transportieren Ihre Sendungen schnell, sicher und zuverlässig über Grenzen hinweg.",fr:"Notre flotte de camions identifiés transporte vos envois au-delà des frontières avec rapidité, sécurité et fiabilité.",ru:"Наши брендированные грузовики перевозят ваши отправления через границы быстро, безопасно и надёжно.",zh:"我们的品牌卡车快速、安全、可靠地将您的货件运送至跨境目的地。"},
    "Navigate complex international trade regulations with confidence. Our expert customs brokerage team ensures your shipments clear customs quickly, efficiently, and compliantly.":{de:"Navigieren Sie sicher durch komplexe internationale Handelsvorschriften. Unser erfahrenes Zollteam unterstützt eine schnelle, effiziente und regelkonforme Zollabfertigung Ihrer Sendungen.",fr:"Abordez en toute confiance les réglementations complexes du commerce international. Notre équipe spécialisée en courtage douanier veille à ce que vos envois soient dédouanés rapidement, efficacement et conformément aux règles.",ru:"Уверенно ориентируйтесь в сложных правилах международной торговли. Наша команда таможенных специалистов обеспечивает быстрое, эффективное и соответствующее требованиям оформление отправлений.",zh:"从容应对复杂的国际贸易法规。我们的专业报关团队确保您的货件快速、高效并合规地完成清关。"},
    "With over 18 years of experience in international trade, Velox Logistics offers comprehensive customs brokerage services that streamline your cross-border shipments. Our team of licensed customs brokers stays ahead of changing regulations to ensure your goods move without delay.":{de:"Mit über 18 Jahren Erfahrung im internationalen Handel bietet Velox Logistics umfassende Zollabfertigungsdienste, die grenzüberschreitende Sendungen vereinfachen. Unser Team aus lizenzierten Zollagenten verfolgt regulatorische Änderungen, damit Ihre Waren möglichst ohne Verzögerung transportiert werden.",fr:"Forte de plus de 18 ans d’expérience dans le commerce international, Velox Logistics propose des services complets de courtage douanier qui simplifient vos expéditions transfrontalières. Notre équipe de courtiers agréés suit l’évolution des réglementations afin de limiter les retards de vos marchandises.",ru:"Обладая более чем 18-летним опытом в международной торговле, Velox Logistics предлагает комплексные услуги таможенного оформления, упрощающие трансграничные перевозки. Наша команда лицензированных таможенных брокеров следит за изменениями правил, чтобы избежать задержек при перемещении товаров.",zh:"凭借超过 18 年的国际贸易经验，Velox Logistics 提供全面的报关服务，简化跨境运输流程。我们的持牌报关团队紧跟法规变化，帮助货物顺利运输，减少延误。"},
    "From import/export declarations to tariff classification and free trade agreement benefits, we provide end-to-end customs support for businesses of all sizes.":{de:"Von Import- und Exportanmeldungen über Zolltarifklassifizierung bis hin zu Vorteilen aus Freihandelsabkommen bieten wir Unternehmen jeder Größe umfassende Zollunterstützung.",fr:"Des déclarations d’importation et d’exportation à la classification tarifaire et aux avantages des accords de libre-échange, nous fournissons un accompagnement douanier complet aux entreprises de toutes tailles.",ru:"От импортных и экспортных деклараций до тарифной классификации и преимуществ соглашений о свободной торговле — мы оказываем комплексную таможенную поддержку компаниям любого размера.",zh:"从进出口申报、关税分类到自由贸易协定优惠，我们为各种规模的企业提供端到端海关支持。"},
    "Licensed customs brokers with global expertise":{de:"Lizenzierte Zollagenten mit globaler Fachkompetenz",fr:"Courtiers en douane agréés disposant d’une expertise mondiale",ru:"Лицензированные таможенные брокеры с международной экспертизой",zh:"具备全球专业经验的持牌报关代理"},
    "Shipment status information from recorded tracking events":{de:"Sendungsstatusinformationen aus erfassten Tracking-Ereignissen",fr:"Informations sur le statut des envois issues des événements de suivi enregistrés",ru:"Сведения о статусе отправления на основе зарегистрированных событий отслеживания",zh:"根据已记录追踪事件提供货件状态信息"},
    "Duty and tax calculation with optimization strategies":{de:"Berechnung von Zöllen und Steuern mit Optimierungsstrategien",fr:"Calcul des droits et taxes avec des stratégies d’optimisation",ru:"Расчёт пошлин и налогов с применением стратегий оптимизации",zh:"关税和税费计算及优化策略"},
    "Compliance with all international trade regulations":{de:"Einhaltung aller internationalen Handelsvorschriften",fr:"Conformité à toutes les réglementations du commerce international",ru:"Соблюдение всех правил международной торговли",zh:"遵守所有国际贸易法规"},
    "From documentation to clearance, we handle every step of the customs process with precision and care.":{de:"Von der Dokumentation bis zur Freigabe begleiten wir jeden Schritt des Zollprozesses sorgfältig und präzise.",fr:"De la documentation au dédouanement, nous traitons chaque étape du processus douanier avec précision et attention.",ru:"От подготовки документов до выпуска мы тщательно и точно сопровождаем каждый этап таможенного процесса.",zh:"从文件准备到清关放行，我们认真细致地处理海关流程的每个环节。"},
    "We prepare and review all required customs documentation, including commercial invoices, packing lists, and certificates of origin.":{de:"Wir erstellen und prüfen alle erforderlichen Zolldokumente, darunter Handelsrechnungen, Packlisten und Ursprungszeugnisse.",fr:"Nous préparons et vérifions tous les documents douaniers requis, notamment les factures commerciales, les listes de colisage et les certificats d’origine.",ru:"Мы подготавливаем и проверяем все необходимые таможенные документы, включая коммерческие счета, упаковочные листы и сертификаты происхождения.",zh:"我们准备并审核所有必需的海关文件，包括商业发票、装箱单和原产地证书。"},
    "Our experts classify your goods using Harmonized System (HS) codes to determine applicable duties, taxes, and trade restrictions.":{de:"Unsere Experten klassifizieren Ihre Waren anhand der Codes des Harmonisierten Systems (HS), um geltende Zölle, Steuern und Handelsbeschränkungen zu bestimmen.",fr:"Nos experts classent vos marchandises à l’aide des codes du Système harmonisé (SH) afin de déterminer les droits, taxes et restrictions commerciales applicables.",ru:"Наши специалисты классифицируют товары по кодам Гармонизированной системы (HS), чтобы определить применимые пошлины, налоги и торговые ограничения.",zh:"我们的专家使用协调制度（HS）编码对货物进行分类，以确定适用的关税、税费和贸易限制。"},
    "We file accurate customs declarations and manage all communications with customs authorities to ensure smooth processing.":{de:"Wir reichen korrekte Zollanmeldungen ein und übernehmen die Kommunikation mit den Zollbehörden, um eine reibungslose Bearbeitung zu unterstützen.",fr:"Nous déposons des déclarations douanières exactes et gérons les communications avec les autorités douanières afin de faciliter le traitement.",ru:"Мы подаём точные таможенные декларации и ведём переписку с таможенными органами для обеспечения беспрепятственной обработки.",zh:"我们提交准确的海关申报，并负责与海关当局沟通，以确保流程顺利进行。"},
    "Customs requirements and processing times depend on destination, cargo and documentation. Contact our team for assistance with status enquiries.":{de:"Zollanforderungen und Bearbeitungszeiten hängen von Zielort, Fracht und Dokumentation ab. Wenden Sie sich bei Statusanfragen an unser Team.",fr:"Les exigences douanières et les délais de traitement dépendent de la destination, de la cargaison et des documents. Contactez notre équipe pour toute demande de suivi.",ru:"Таможенные требования и сроки обработки зависят от пункта назначения, груза и документации. По вопросам статуса обратитесь в нашу команду.",zh:"海关要求和处理时间取决于目的地、货物和文件。有关状态查询，请联系我们的团队。"},
    "We manage all the critical paperwork required for smooth customs clearance across borders.":{de:"Wir kümmern uns um alle wichtigen Unterlagen, die für eine reibungslose grenzüberschreitende Zollabfertigung erforderlich sind.",fr:"Nous gérons tous les documents essentiels nécessaires à un dédouanement transfrontalier fluide.",ru:"Мы оформляем все важные документы, необходимые для беспрепятственного таможенного оформления через границу.",zh:"我们管理跨境顺利清关所需的所有关键文件。"},
    "Detailed invoice showing the value, quantity, and description of goods for customs valuation purposes.":{de:"Detaillierte Rechnung mit Wert, Menge und Beschreibung der Waren zur Zollwertermittlung.",fr:"Facture détaillée indiquant la valeur, la quantité et la description des marchandises aux fins de l’évaluation douanière.",ru:"Подробный счёт с указанием стоимости, количества и описания товаров для таможенной оценки.",zh:"用于海关估价的详细发票，列明货物价值、数量和描述。"},
    "Comprehensive list of all items in the shipment with weights, dimensions, and packaging details.":{de:"Vollständige Liste aller Sendungsartikel mit Gewichten, Abmessungen und Verpackungsangaben.",fr:"Liste complète de tous les articles de l’envoi, avec les poids, dimensions et détails d’emballage.",ru:"Полный перечень всех товаров в отправлении с указанием веса, размеров и сведений об упаковке.",zh:"货件中所有物品的完整清单，包括重量、尺寸和包装详情。"},
    "Customs Clearance Experts":{de:"Zollabfertigungsexperten",fr:"Experts en dédouanement",ru:"Эксперты по таможенному оформлению",zh:"清关专家"},
    "From express shipping to freight forwarding, customs clearance to supply chain management — we provide end-to-end logistics solutions tailored to your business needs.":{de:"Vom Expressversand über Spedition und Zollabfertigung bis zum Lieferkettenmanagement bieten wir durchgängige Logistiklösungen, die auf Ihre geschäftlichen Anforderungen zugeschnitten sind.",fr:"De l’expédition express au transport de fret, du dédouanement à la gestion de la chaîne logistique, nous proposons des solutions logistiques complètes adaptées aux besoins de votre entreprise.",ru:"От экспресс-доставки и экспедирования грузов до таможенного оформления и управления цепочками поставок — мы предлагаем комплексные логистические решения с учётом потребностей вашего бизнеса.",zh:"从特快运输、货运代理、清关到供应链管理，我们提供符合您业务需求的端到端物流解决方案。"},
    "EXPLORE SERVICES":{de:"DIENSTLEISTUNGEN ENTDECKEN",fr:"DÉCOUVRIR NOS SERVICES",ru:"ИЗУЧИТЬ УСЛУГИ",zh:"探索服务"},
    "We offer a full spectrum of logistics services designed to meet the demands of modern global commerce.":{de:"Wir bieten ein umfassendes Spektrum an Logistikdienstleistungen, das auf die Anforderungen des modernen globalen Handels zugeschnitten ist.",fr:"Nous proposons une gamme complète de services logistiques conçus pour répondre aux exigences du commerce mondial moderne.",ru:"Мы предлагаем полный спектр логистических услуг, отвечающих требованиям современной мировой торговли.",zh:"我们提供全面的物流服务，以满足现代全球商业的需求。"},
    "Time-critical deliveries across the globe. Same-day, next-day, and guaranteed delivery options for documents and parcels. Shipment tracking included.":{de:"Zeitkritische Zustellungen weltweit. Optionen für die Zustellung am selben oder nächsten Tag sowie garantierte Zustelloptionen für Dokumente und Pakete. Sendungsverfolgung inklusive.",fr:"Livraisons urgentes dans le monde entier. Options de livraison le jour même, le lendemain et garanties pour les documents et colis. Suivi des envois inclus.",ru:"Срочная доставка по всему миру. Варианты доставки в тот же или на следующий день, а также гарантированные сроки для документов и посылок. Отслеживание включено.",zh:"全球时效性配送。为文件和包裹提供当日、次日及保证时效的配送选项，并包含货件追踪。"},
    "Air, ocean, road, and rail freight services for businesses of all sizes. Full container load (FCL) and less than container load (LCL) options available worldwide.":{de:"Luft-, See-, Straßen- und Schienengüterverkehr für Unternehmen jeder Größe. Weltweit verfügbare Optionen für volle Containerladung (FCL) und Teilcontainerladung (LCL).",fr:"Services de fret aérien, maritime, routier et ferroviaire pour les entreprises de toutes tailles. Options de conteneur complet (FCL) et de groupage (LCL) disponibles dans le monde entier.",ru:"Авиа-, морские, автомобильные и железнодорожные грузоперевозки для компаний любого размера. По всему миру доступны полная загрузка контейнера (FCL) и сборные грузы (LCL).",zh:"为各种规模的企业提供空运、海运、公路和铁路货运服务。全球提供整箱（FCL）和拼箱（LCL）选项。"},
    "Expert customs brokerage services to ensure smooth cross-border movement of your goods. Compliance, documentation, duty calculation, and HS code classification.":{de:"Kompetente Zollabfertigungsdienste für einen reibungslosen grenzüberschreitenden Warenverkehr. Compliance, Dokumentation, Zollberechnung und HS-Code-Klassifizierung.",fr:"Des services experts de courtage douanier pour faciliter le transport transfrontalier de vos marchandises : conformité, documentation, calcul des droits et classification des codes SH.",ru:"Профессиональные услуги таможенного оформления для беспрепятственного перемещения товаров через границу: соблюдение требований, документация, расчёт пошлин и классификация кодов HS.",zh:"专业报关服务，确保货物顺利跨境运输，包括合规、文件、关税计算和 HS 编码分类。"},
    "Strategic warehouse locations worldwide for inventory management, order fulfillment, picking, packing, and last-mile distribution services.":{de:"Strategische Lagerstandorte weltweit für Bestandsverwaltung, Auftragsabwicklung, Kommissionierung, Verpackung und Zustellung auf der letzten Meile.",fr:"Des entrepôts stratégiquement situés dans le monde entier pour la gestion des stocks, le traitement des commandes, la préparation, l’emballage et la distribution du dernier kilomètre.",ru:"Стратегически расположенные склады по всему миру для управления запасами, выполнения заказов, комплектации, упаковки и доставки последней мили.",zh:"全球战略仓储网点，提供库存管理、订单履行、拣货、包装和最后一公里配送服务。"},
    "Logistics coordination and shipment support, with service availability confirmed by location and operating requirements.":{de:"Logistikkoordination und Sendungsunterstützung; die Verfügbarkeit wird nach Standort und betrieblichen Anforderungen bestätigt.",fr:"Coordination logistique et assistance aux envois, avec disponibilité des services confirmée selon le lieu et les exigences opérationnelles.",ru:"Координация логистики и поддержка отправлений; доступность услуг подтверждается с учётом местоположения и операционных требований.",zh:"提供物流协调和货件支持，服务可用性根据地点和运营要求确认。"},
    "Carbon-neutral shipping, eco-friendly packaging, and green supply chain initiatives to reduce your environmental footprint. Velox EcoRoute program available.":{de:"CO₂-neutrale Versandoptionen, umweltfreundliche Verpackungen und nachhaltige Lieferketteninitiativen zur Verringerung Ihres ökologischen Fußabdrucks. Das Velox-EcoRoute-Programm ist verfügbar.",fr:"Des options d’expédition neutres en carbone, des emballages écologiques et des initiatives de chaîne logistique durable pour réduire votre empreinte environnementale. Le programme Velox EcoRoute est disponible.",ru:"Углеродно-нейтральные варианты доставки, экологичная упаковка и инициативы устойчивых цепочек поставок для снижения воздействия на окружающую среду. Доступна программа Velox EcoRoute.",zh:"提供碳中和运输选项、环保包装和绿色供应链计划，以减少环境足迹。Velox EcoRoute 计划可供选择。"}
  });

  Object.assign(commonText, {
    "Accessibility Statement":{de:"Erklärung zur Barrierefreiheit",fr:"Déclaration d’accessibilité",ru:"Заявление о доступности",zh:"声明"},
    "Our commitment to making the Velox Logistics website usable and accessible.":{de:"Unser Ziel ist es, die Website von Velox Logistics benutzerfreundlich und barrierefrei zu gestalten.",fr:"Notre engagement à rendre le site Velox Logistics utilisable et accessible.",ru:"Наша цель — сделать сайт Velox Logistics удобным и доступным.",zh:"我们致力于让 Velox Logistics 网站易于使用且无障碍。"},
    "Last updated: December 28, 2026":{de:"Zuletzt aktualisiert: 28. Dezember 2026",fr:"Dernière mise à jour : 28 décembre 2026",ru:"Последнее обновление: 28 декабря 2026 года",zh:"最后更新：2026年12月28日"},
    "Our approach":{de:"Unser Ansatz",fr:"Notre approche",ru:"Наш подход",zh:"我们的方法"},
    "Velox Logistics aims to make its website usable by as many people as possible, including people who use assistive technologies, keyboard navigation, magnification, or other accessibility tools.":{de:"Velox Logistics möchte seine Website für möglichst viele Menschen nutzbar machen, einschließlich Personen, die assistive Technologien, Tastaturnavigation, Vergrößerung oder andere Hilfsmittel verwenden.",fr:"Velox Logistics s’efforce de rendre son site accessible au plus grand nombre, y compris aux personnes utilisant des technologies d’assistance, la navigation au clavier, l’agrandissement ou d’autres outils d’accessibilité.",ru:"Velox Logistics стремится сделать сайт удобным для максимально широкого круга пользователей, включая людей, использующих вспомогательные технологии, клавиатурную навигацию, увеличение масштаба и другие средства доступности.",zh:"Velox Logistics 致力于让尽可能多的人能够使用本网站，包括使用辅助技术、键盘导航、放大功能或其他无障碍工具的人士。"},
    "Ongoing improvements":{de:"持续改进",fr:"Améliorations continues",ru:"Постоянные улучшения",zh:"持续改进"},
    "We review page structure, navigation, text contrast, labels, keyboard interaction, and responsive layouts as the website is updated. Some older pages or third-party components may not yet provide a consistent experience.":{de:"随着网站更新，我们会检查页面结构、导航、文本对比度、标签、键盘交互和响应式布局。部分旧页面或第三方组件可能尚未提供一致的使用体验。",fr:"À mesure que le site évolue, nous examinons la structure des pages, la navigation, le contraste des textes, les libellés, l’interaction au clavier et les mises en page adaptatives. Certaines pages plus anciennes ou certains composants tiers peuvent ne pas encore offrir une expérience uniforme.",ru:"По мере обновления сайта мы проверяем структуру страниц, навигацию, контраст текста, подписи, управление с клавиатуры и адаптивную вёрстку. Некоторые старые страницы или сторонние компоненты пока могут не обеспечивать единообразный интерфейс.",zh:"随着网站更新，我们会检查页面结构、导航、文本对比度、标签、键盘交互和响应式布局。部分旧页面或第三方组件可能尚未提供一致的体验。"},
    "Report an accessibility issue":{de:"Ein Barrierefreiheitsproblem melden",fr:"Signaler un problème d’accessibilité",ru:"Сообщить о проблеме доступности",zh:"报告无障碍问题"},
    "If you encounter a barrier, tell us which page you were using, what you were trying to do, and what assistive technology or browser you use if you are comfortable sharing that information. Contact":{de:"Wenn Sie auf ein Hindernis stoßen, teilen Sie uns mit, welche Seite Sie verwendet haben, was Sie tun wollten und – sofern Sie möchten – welche assistive Technologie oder welchen Browser Sie verwenden. Kontaktieren Sie",fr:"Si vous rencontrez un obstacle, indiquez-nous la page utilisée, l’action que vous tentiez d’effectuer et, si vous le souhaitez, la technologie d’assistance ou le navigateur utilisé. Contactez",ru:"Если вы столкнулись с препятствием, сообщите, какую страницу вы использовали, что пытались сделать и, если вам удобно, какие вспомогательные технологии или браузер применяете. Свяжитесь с нами:",zh:"如果您遇到使用障碍，请告知我们您访问的页面、尝试执行的操作，以及您使用的辅助技术或浏览器（如愿意提供）。请联系"},
    "Statement status":{de:"Статус заявления",fr:"Statut de la déclaration",ru:"Статус заявления",zh:"声明状态"},
    "This statement describes our current accessibility commitment; it is not a claim of formal certification or a completed independent accessibility audit. We will update it as testing and improvements progress.":{de:"Diese Erklärung beschreibt unser aktuelles Engagement für Barrierefreiheit. Sie stellt weder eine formelle Zertifizierung noch den Abschluss eines unabhängigen Barrierefreiheitsaudits dar. Wir aktualisieren sie im Zuge weiterer Tests und Verbesserungen.",fr:"Cette déclaration décrit notre engagement actuel en matière d’accessibilité ; elle ne constitue ni une certification officielle ni la confirmation d’un audit indépendant achevé. Elle sera mise à jour au fur et à mesure des tests et des améliorations.",ru:"Это заявление описывает наши текущие обязательства в области доступности; оно не является подтверждением официальной сертификации или завершённого независимого аудита. Мы будем обновлять его по мере проведения тестирования и улучшений.",zh:"本声明介绍我们目前在无障碍方面的承诺，并不表示已获得正式认证或完成独立无障碍审计。我们将随着测试和改进进展更新本声明。"},
    "Privacy Policy":{de:"Datenschutzerklärung",fr:"Politique de confidentialité",ru:"Политика конфиденциальности",zh:"隐私政策"},
    "How Velox Logistics handles information shared through this website.":{de:"Wie Velox Logistics mit Informationen umgeht, die über diese Website bereitgestellt werden.",fr:"Comment Velox Logistics traite les informations communiquées via ce site.",ru:"Как Velox Logistics обрабатывает информацию, переданную через этот сайт.",zh:"Velox Logistics 如何处理通过本网站分享的信息。"},
    "Important:":{de:"Wichtig:",fr:"Important :",ru:"Важно:",zh:"重要提示："},
    "Use website forms only to provide information relevant to your enquiry or shipment request. Do not submit payment-card details, passwords or identity documents through general website forms or support chat.":{de:"Verwenden Sie Website-Formulare nur für Informationen, die für Ihre Anfrage oder Sendungsanfrage relevant sind. Übermitteln Sie keine Zahlungskartendaten, Passwörter oder Ausweisdokumente über allgemeine Website-Formulare oder den Support-Chat.",fr:"Utilisez les formulaires du site uniquement pour fournir des informations pertinentes à votre demande ou à votre demande d’expédition. Ne transmettez pas de données de carte bancaire, de mots de passe ou de pièces d’identité via les formulaires généraux ou le chat d’assistance.",ru:"Используйте формы сайта только для сведений, относящихся к вашему запросу или отправлению. Не отправляйте данные платёжных карт, пароли или документы, удостоверяющие личность, через общие формы сайта или чат поддержки.",zh:"网站表单仅用于提供与咨询或货件申请相关的信息。请勿通过一般网站表单或支持聊天提交银行卡信息、密码或身份证明文件。"},
    "Information you choose to provide":{de:"您选择提供的信息",fr:"Informations que vous choisissez de fournir",ru:"Информация, которую вы предоставляете",zh:"您选择提供的信息"},
    "If you submit a contact, quote, shipment or support form, or contact Velox Logistics by email or telephone, we receive the information you choose to share, such as your name, contact details, shipment details and the contents of your enquiry. Please send only information needed to respond to your request.":{de:"Wenn Sie ein Kontakt-, Angebots-, Versand- oder Supportformular absenden oder Velox Logistics per E-Mail oder Telefon kontaktieren, erhalten wir die von Ihnen bereitgestellten Informationen, etwa Ihren Namen, Kontaktdaten, Sendungsangaben und den Inhalt Ihrer Anfrage. Senden Sie bitte nur Informationen, die zur Bearbeitung erforderlich sind.",fr:"Si vous soumettez un formulaire de contact, de devis, d’expédition ou d’assistance, ou contactez Velox Logistics par e-mail ou téléphone, nous recevons les informations que vous choisissez de communiquer, telles que votre nom, vos coordonnées, les détails de l’envoi et le contenu de votre demande. Veuillez ne transmettre que les informations nécessaires au traitement de votre demande.",ru:"Если вы отправляете форму связи, запроса цены, отправления или поддержки либо связываетесь с Velox Logistics по электронной почте или телефону, мы получаем предоставленные вами сведения, например имя, контактные данные, информацию об отправлении и содержание запроса. Передавайте только сведения, необходимые для ответа.",zh:"如果您提交联系、报价、货件或支持表单，或通过电子邮件或电话联系 Velox Logistics，我们会收到您选择提供的信息，例如姓名、联系方式、货件详情和咨询内容。请仅发送处理请求所需的信息。"},
    "Website and technical information":{de:"Website- und technische Informationen",fr:"Informations relatives au site et informations techniques",ru:"Информация о сайте и технические данные",zh:"网站及技术信息"},
    "When you access this website, our hosting and security providers may process technical information such as your IP address, browser and device details, pages requested, and access times. This information may be used to deliver the website, maintain security, diagnose errors, and prevent misuse. The specific information collected and the period it is retained are determined by the configuration and policies of the providers we use.":{de:"Wenn Sie diese Website aufrufen, können unsere Hosting- und Sicherheitsanbieter technische Informationen wie IP-Adresse, Browser- und Gerätedaten, aufgerufene Seiten und Zugriffszeiten verarbeiten. Diese Informationen können zur Bereitstellung der Website, zur Sicherheit, Fehlerdiagnose und Missbrauchsvermeidung verwendet werden. Welche Daten erfasst und wie lange sie gespeichert werden, richtet sich nach der Konfiguration und den Richtlinien unserer Anbieter.",fr:"Lorsque vous consultez ce site, nos prestataires d’hébergement et de sécurité peuvent traiter des informations techniques telles que votre adresse IP, les détails du navigateur et de l’appareil, les pages consultées et les heures d’accès. Ces informations peuvent servir à fournir le site, assurer la sécurité, diagnostiquer les erreurs et prévenir les abus. Les données collectées et leur durée de conservation dépendent de la configuration et des politiques de nos prestataires.",ru:"При посещении сайта наши поставщики услуг хостинга и безопасности могут обрабатывать технические сведения, такие как IP-адрес, данные браузера и устройства, запрошенные страницы и время доступа. Эти сведения могут использоваться для работы сайта, обеспечения безопасности, диагностики ошибок и предотвращения злоупотреблений. Конкретный состав данных и срок их хранения определяются настройками и политиками используемых поставщиков.",zh:"访问本网站时，我们的托管和安全服务提供商可能会处理 IP 地址、浏览器和设备详情、访问页面及访问时间等技术信息。这些信息可能用于提供网站服务、维护安全、诊断错误和防止滥用。具体收集的信息及保留期限取决于我们所用服务提供商的配置和政策。"},
    "Cookies and similar technologies":{de:"Cookies und ähnliche Technologien",fr:"Cookies et technologies similaires",ru:"Файлы cookie и аналогичные технологии",zh:"Cookie 和类似技术"},
    "This website may use cookies or similar technologies required for site operation, security, and services embedded in the website. We do not currently provide a separate cookie-preference centre. You can control cookies through your browser settings; blocking them may affect some website functions.":{de:"Diese Website kann Cookies oder ähnliche Technologien verwenden, die für den Betrieb, die Sicherheit und eingebettete Dienste erforderlich sind. Derzeit bieten wir kein separates Cookie-Einstellungszentrum an. Sie können Cookies über Ihre Browsereinstellungen steuern; deren Blockierung kann einige Website-Funktionen beeinträchtigen.",fr:"Ce site peut utiliser des cookies ou des technologies similaires nécessaires à son fonctionnement, à sa sécurité et aux services intégrés. Nous ne proposons pas actuellement de centre distinct de gestion des préférences relatives aux cookies. Vous pouvez gérer les cookies dans les paramètres de votre navigateur ; leur blocage peut affecter certaines fonctions du site.",ru:"Сайт может использовать файлы cookie и аналогичные технологии, необходимые для работы сайта, безопасности и встроенных сервисов. Отдельный центр настройки cookie сейчас не предоставляется. Вы можете управлять cookie в настройках браузера; их блокировка может повлиять на работу некоторых функций сайта.",zh:"本网站可能使用网站运行、安全及嵌入式服务所需的 Cookie 或类似技术。目前我们未提供独立的 Cookie 偏好设置中心。您可以通过浏览器设置管理 Cookie；禁用它们可能影响部分网站功能。"},
    "How information is used":{de:"Wie Informationen verwendet werden",fr:"Utilisation des informations",ru:"Как используется информация",zh:"信息的使用方式"},
    "We use information you provide to respond to your enquiries, communicate with you about a requested service, maintain and protect the website, and meet applicable legal requirements. Website forms transmit enquiries, quote requests, shipment requests, support tickets and feedback to the relevant Velox team. A shipment request acknowledgement is not a booking confirmation and does not mean payment has been taken or a tracking number has been created. Shipment tracking is available for shipments with a valid Velox tracking reference.":{de:"Wir verwenden Ihre Angaben, um Anfragen zu beantworten, mit Ihnen über angeforderte Dienstleistungen zu kommunizieren, die Website zu betreiben und zu schützen sowie geltende gesetzliche Anforderungen zu erfüllen. Website-Formulare übermitteln Anfragen, Angebots- und Sendungsanfragen, Support-Tickets und Feedback an das zuständige Velox-Team. Eine Eingangsbestätigung einer Sendungsanfrage ist keine Buchungsbestätigung und bedeutet weder, dass eine Zahlung erfolgt ist, noch dass eine Sendungsnummer erstellt wurde. Die Sendungsverfolgung steht für Sendungen mit einer gültigen Velox-Trackingreferenz zur Verfügung.",fr:"Nous utilisons les informations fournies pour répondre à vos demandes, communiquer avec vous au sujet d’un service demandé, maintenir et protéger le site et respecter les obligations légales applicables. Les formulaires transmettent les demandes, demandes de devis et d’expédition, tickets d’assistance et commentaires à l’équipe Velox concernée. Un accusé de réception d’une demande d’expédition ne constitue pas une confirmation de réservation et ne signifie ni qu’un paiement a été effectué ni qu’un numéro de suivi a été créé. Le suivi est disponible pour les envois disposant d’une référence Velox valide.",ru:"Мы используем предоставленные сведения для ответа на запросы, связи с вами по поводу запрошенных услуг, обслуживания и защиты сайта, а также выполнения применимых требований закона. Формы сайта передают запросы, заявки на расчёт и отправку, обращения в поддержку и отзывы соответствующей команде Velox. Подтверждение получения запроса на отправку не является подтверждением бронирования, не означает получение оплаты или создание номера отслеживания. Отслеживание доступно для отправлений с действительной ссылкой Velox.",zh:"我们使用您提供的信息来回复咨询、就所请求的服务与您沟通、维护和保护网站，并满足适用的法律要求。网站表单会将咨询、报价申请、货件申请、支持工单和反馈发送给 Velox 相关团队。货件申请的收件确认并非预订确认，也不表示已收取款项或已创建追踪号码。具有有效 Velox 追踪编号的货件可使用追踪服务。"},
    "Sharing and service providers":{de:"Weitergabe und Dienstleister",fr:"Partage et prestataires de services",ru:"Передача данных и поставщики услуг",zh:"信息共享与服务提供商"},
    "We may share relevant information with service providers that support our website hosting, business email, security, and technical operations. These providers may process information only as needed to provide their services to us. We do not describe analytics, advertising, payment processing, or customer-management services as active unless and until they are implemented.":{de:"Wir können relevante Informationen an Dienstleister weitergeben, die Website-Hosting, geschäftliche E-Mail, Sicherheit und technische Abläufe unterstützen. Diese Anbieter dürfen Informationen nur verarbeiten, soweit dies zur Erbringung ihrer Leistungen für uns erforderlich ist. Analyse-, Werbe-, Zahlungsabwicklungs- oder Kundenverwaltungssysteme werden nicht als aktiv dargestellt, solange sie nicht tatsächlich implementiert sind.",fr:"Nous pouvons partager les informations pertinentes avec les prestataires qui assurent l’hébergement du site, la messagerie professionnelle, la sécurité et les opérations techniques. Ces prestataires ne peuvent traiter les informations que dans la mesure nécessaire à la fourniture de leurs services. Nous ne présentons pas les services d’analyse, de publicité, de traitement des paiements ou de gestion de la clientèle comme actifs tant qu’ils ne sont pas mis en place.",ru:"Мы можем передавать соответствующую информацию поставщикам услуг, обеспечивающим хостинг сайта, корпоративную почту, безопасность и техническую работу. Такие поставщики могут обрабатывать сведения только в объёме, необходимом для оказания нам услуг. Мы не заявляем об активном использовании аналитики, рекламы, обработки платежей или систем управления клиентами, пока они фактически не внедрены.",zh:"我们可能会与支持网站托管、企业电子邮件、安全和技术运营的服务提供商共享相关信息。这些提供商仅可在向我们提供服务所需的范围内处理信息。除非相关服务已实际实施，否则我们不会将分析、广告、支付处理或客户管理服务描述为已启用。"},
    "Retention and your choices":{de:"Speicherung und Ihre Wahlmöglichkeiten",fr:"Conservation et vos choix",ru:"Хранение данных и ваши возможности",zh:"信息保留与您的选择"},
    "We retain enquiries and related business correspondence for as long as reasonably necessary to respond, manage our business records, resolve issues, and meet applicable legal obligations. You may contact us to ask about personal information you have provided, or to request an appropriate correction, by emailing":{de:"Wir speichern Anfragen und die dazugehörige Geschäftskorrespondenz so lange, wie dies zur Beantwortung, Verwaltung unserer Geschäftsunterlagen, Klärung von Problemen und Erfüllung gesetzlicher Pflichten angemessen erforderlich ist. Sie können uns per E-Mail kontaktieren, um Auskunft zu den von Ihnen bereitgestellten personenbezogenen Daten oder eine entsprechende Berichtigung zu erfragen:",fr:"Nous conservons les demandes et la correspondance commerciale associée aussi longtemps que raisonnablement nécessaire pour y répondre, gérer nos dossiers, résoudre les problèmes et respecter les obligations légales applicables. Vous pouvez nous contacter par e-mail pour poser des questions sur les informations personnelles que vous avez fournies ou demander une correction appropriée :",ru:"Мы храним запросы и связанную деловую переписку столько, сколько разумно необходимо для ответа, ведения деловой документации, решения вопросов и выполнения применимых юридических обязательств. Чтобы узнать о предоставленных вами персональных данных или запросить их исправление, напишите нам:",zh:"我们会在合理必要的期限内保留咨询及相关业务往来，以便回复、管理业务记录、解决问题并履行适用的法律义务。您可以通过电子邮件联系我们，询问您提供的个人信息或申请适当更正："},
    "Changes to this policy":{de:"Änderungen dieser Richtlinie",fr:"Modifications de cette politique",ru:"Изменения настоящей политики",zh:"本政策的变更"},
    "We may revise this Privacy Policy when our website, services, or information practices change. The latest revision date is shown at the top of this page. Please review this page periodically for updates.":{de:"Wir können diese Datenschutzerklärung ändern, wenn sich unsere Website, Dienstleistungen oder Informationspraktiken ändern. Das Datum der letzten Aktualisierung steht oben auf dieser Seite. Bitte prüfen Sie diese Seite regelmäßig auf Änderungen.",fr:"Nous pouvons modifier cette politique de confidentialité lorsque notre site, nos services ou nos pratiques en matière d’informations évoluent. La date de la dernière révision figure en haut de cette page. Veuillez consulter régulièrement cette page pour prendre connaissance des mises à jour.",ru:"Мы можем пересматривать настоящую Политику конфиденциальности при изменении сайта, услуг или практики обработки информации. Дата последнего обновления указана вверху страницы. Периодически проверяйте эту страницу на наличие изменений.",zh:"当我们的网站、服务或信息处理方式发生变化时，我们可能会修订本隐私政策。最近修订日期显示在本页顶部。请定期查看本页以了解更新。"},
    "Terms of Use":{de:"Nutzungsbedingungen",fr:"Conditions d’utilisation",ru:"Условия использования",zh:"使用条款"},
    "Conditions for accessing and using the Velox Logistics website.":{de:"Bedingungen für den Zugriff auf und die Nutzung der Website von Velox Logistics.",fr:"Conditions d’accès et d’utilisation du site Velox Logistics.",ru:"Условия доступа к сайту Velox Logistics и его использования.",zh:"访问和使用 Velox Logistics 网站的条件。"},
    "Website notice:":{de:"Website-Hinweis:",fr:"Avis relatif au site :",ru:"Уведомление о сайте:",zh:"网站声明："},
    "This page is a general website-use notice, not a shipping contract or a substitute for route-specific service terms. Have qualified legal counsel review it before relying on it as a binding legal policy.":{de:"Diese Seite enthält allgemeine Hinweise zur Websitenutzung und ist weder ein Transportvertrag noch ein Ersatz für routenspezifische Servicebedingungen. Lassen Sie den Text von qualifiziertem Rechtsbeistand prüfen, bevor Sie ihn als verbindliche Rechtsrichtlinie verwenden.",fr:"Cette page constitue un avis général sur l’utilisation du site ; elle ne constitue pas un contrat d’expédition et ne remplace pas les conditions de service propres à un itinéraire. Faites-la examiner par un conseiller juridique qualifié avant de vous y fier comme à une politique juridiquement contraignante.",ru:"Эта страница содержит общие правила использования сайта, а не договор перевозки и не заменяет условия обслуживания для конкретного маршрута. Перед использованием в качестве юридически обязательной политики поручите её проверку квалифицированному юристу.",zh:"本页为一般网站使用声明，并非运输合同，也不能替代特定路线的服务条款。在将其作为具有约束力的法律政策依赖之前，请交由合格法律顾问审阅。"},
    "Using this website":{de:"Nutzung dieser Website",fr:"Utilisation de ce site",ru:"Использование сайта",zh:"使用本网站"},
    "You may use this website for lawful informational and business enquiries. Do not attempt to disrupt the website, bypass access controls, upload malicious code, or use the site to submit unlawful, misleading, or infringing material.":{de:"Sie dürfen diese Website für rechtmäßige Informations- und Geschäftsanfragen nutzen. Versuchen Sie nicht, die Website zu stören, Zugangskontrollen zu umgehen, schädlichen Code hochzuladen oder rechtswidrige, irreführende oder rechtsverletzende Inhalte einzureichen.",fr:"Vous pouvez utiliser ce site pour des demandes d’information et des demandes commerciales licites. N’essayez pas de perturber le site, de contourner les contrôles d’accès, de téléverser du code malveillant ou de soumettre des contenus illégaux, trompeurs ou portant atteinte aux droits de tiers.",ru:"Вы можете использовать сайт для законных информационных и деловых запросов. Не пытайтесь нарушать работу сайта, обходить средства контроля доступа, загружать вредоносный код или отправлять незаконные, вводящие в заблуждение либо нарушающие чужие права материалы.",zh:"您可以将本网站用于合法的信息和商务咨询。请勿试图干扰网站运行、绕过访问控制、上传恶意代码，或使用本网站提交违法、误导性或侵权材料。"},
    "Information and estimates":{de:"Informationen und Schätzungen",fr:"Informations et estimations",ru:"Информация и расчёты",zh:"信息与估算"},
    "Website descriptions, service information, calculators, and indicative prices are provided for general information. Unless confirmed in a separate written agreement, a displayed estimate is not a binding offer, final rate, delivery commitment, or confirmation that a shipment has been accepted.":{de:"Websitebeschreibungen, Serviceinformationen, Rechner und Richtpreise dienen der allgemeinen Information. Sofern nicht in einer separaten schriftlichen Vereinbarung bestätigt, ist eine angezeigte Schätzung weder ein verbindliches Angebot noch ein endgültiger Preis, eine Lieferzusage oder eine Bestätigung der Annahme einer Sendung.",fr:"Les descriptions du site, les informations sur les services, les calculateurs et les prix indicatifs sont fournis à titre d’information générale. Sauf confirmation dans un accord écrit distinct, une estimation affichée ne constitue ni une offre ferme, ni un tarif définitif, ni un engagement de livraison, ni une confirmation d’acceptation d’un envoi.",ru:"Описания сайта, сведения об услугах, калькуляторы и ориентировочные цены предоставляются в общих информационных целях. Если иное не подтверждено отдельным письменным соглашением, отображаемая оценка не является обязательным предложением, окончательным тарифом, гарантией доставки или подтверждением принятия отправления.",zh:"网站说明、服务信息、计算器和参考价格仅供一般参考。除非另有单独书面协议确认，页面显示的估算并非具有约束力的报价、最终费率、交付承诺或货件已被接收的确认。"},
    "Shipment acceptance and restricted goods":{de:"Sendungsannahme und eingeschränkte Waren",fr:"Acceptation des envois et marchandises réglementées",ru:"Приём отправлений и товары с ограничениями",zh:"货件接收与限制物品"},
    "A shipment is not accepted merely because a visitor completes a website form or views a generated document. Acceptance, packaging, customs documentation, restricted commodities, insurance, liability, and delivery conditions must be confirmed through an authorized Velox process and applicable route-specific terms.":{de:"Eine Sendung gilt nicht allein deshalb als angenommen, weil ein Besucher ein Website-Formular ausfüllt oder ein generiertes Dokument ansieht. Annahme, Verpackung, Zolldokumentation, eingeschränkte Waren, Versicherung, Haftung und Lieferbedingungen müssen über einen autorisierten Velox-Prozess und die geltenden routenspezifischen Bedingungen bestätigt werden.",fr:"Un envoi n’est pas accepté du seul fait qu’un visiteur remplit un formulaire sur le site ou consulte un document généré. L’acceptation, l’emballage, les documents douaniers, les marchandises réglementées, l’assurance, la responsabilité et les conditions de livraison doivent être confirmés par une procédure Velox autorisée et les conditions applicables à l’itinéraire.",ru:"Отправление не считается принятым только потому, что посетитель заполнил форму сайта или просмотрел созданный документ. Приём, упаковка, таможенные документы, товары с ограничениями, страхование, ответственность и условия доставки должны быть подтверждены в рамках утверждённой процедуры Velox и применимых условий конкретного маршрута.",zh:"访客仅填写网站表单或查看生成的文件，并不意味着货件已被接收。货件接收、包装、海关文件、受限制商品、保险、责任和交付条件必须通过 Velox 授权流程及适用的路线条款予以确认。"},
    "Third-party services and links":{de:"Drittanbieterdienste und Links",fr:"Services et liens de tiers",ru:"Сторонние сервисы и ссылки",zh:"第三方服务与链接"},
    "This website may link to third-party websites or services. Velox does not control their content, availability, security, or privacy practices. Access them at your own discretion and review their terms.":{de:"Diese Website kann Links zu Websites oder Diensten Dritter enthalten. Velox hat keine Kontrolle über deren Inhalte, Verfügbarkeit, Sicherheit oder Datenschutzpraktiken. Der Zugriff erfolgt auf eigene Verantwortung; prüfen Sie die jeweiligen Bedingungen.",fr:"Ce site peut contenir des liens vers des sites ou services tiers. Velox ne contrôle pas leur contenu, leur disponibilité, leur sécurité ni leurs pratiques de confidentialité. Vous y accédez à votre discrétion et devez consulter leurs conditions.",ru:"На этом сайте могут размещаться ссылки на сторонние сайты или сервисы. Velox не контролирует их содержание, доступность, безопасность или политику конфиденциальности. Переходите по ним на своё усмотрение и ознакомьтесь с их условиями.",zh:"本网站可能包含第三方网站或服务的链接。Velox 不控制其内容、可用性、安全性或隐私做法。访问这些链接由您自行决定，并请查看其条款。"},
    "Velox may update, suspend, or remove website content or functions. Reasonable efforts may be made to keep information current, but no guarantee is made that every page or feature will always be available or error-free.":{de:"Velox kann Website-Inhalte oder Funktionen aktualisieren, aussetzen oder entfernen. Wir bemühen uns in angemessenem Umfang um aktuelle Informationen, garantieren jedoch nicht, dass jede Seite oder Funktion jederzeit verfügbar oder fehlerfrei ist.",fr:"Velox peut mettre à jour, suspendre ou supprimer le contenu ou les fonctions du site. Des efforts raisonnables peuvent être déployés pour maintenir les informations à jour, sans garantir que chaque page ou fonction sera toujours disponible ou exempte d’erreurs.",ru:"Velox может обновлять, приостанавливать или удалять содержимое и функции сайта. Мы прилагаем разумные усилия для актуализации информации, но не гарантируем постоянную доступность и отсутствие ошибок на каждой странице или в каждой функции.",zh:"Velox 可能会更新、暂停或删除网站内容或功能。我们会尽合理努力保持信息最新，但不保证所有页面或功能始终可用或完全无错误。"},
    "Questions about these website terms can be sent to":{de:"有关本网站条款的问题可发送至",fr:"Les questions concernant les présentes conditions d’utilisation peuvent être envoyées à",ru:"Вопросы по условиям использования сайта можно направлять по адресу",zh:"有关本网站使用条款的问题，请发送至"},
    "Customer Portal":{de:"Kundenportal",fr:"Portail client",ru:"Клиентский портал",zh:"客户门户"},
    "Sign In":{de:"Anmelden",fr:"Se connecter",ru:"Войти",zh:"登录"},
    "Customer portal access is not active yet.":{de:"Der Zugang zum Kundenportal ist noch nicht aktiviert.",fr:"L’accès au portail client n’est pas encore actif.",ru:"Доступ к клиентскому порталу пока не активен.",zh:"客户门户访问功能尚未启用。"},
    "This page does not sign customers in or store account credentials. Please contact":{de:"Auf dieser Seite können sich Kunden nicht anmelden und es werden keine Zugangsdaten gespeichert. Bitte kontaktieren Sie",fr:"Cette page ne permet pas aux clients de se connecter et ne stocke pas les identifiants. Veuillez contacter",ru:"На этой странице нельзя войти в аккаунт; учётные данные не сохраняются. Обратитесь к нам:",zh:"此页面不提供客户登录，也不会存储账户凭据。请联系"},
    "for assistance.":{de:"für Unterstützung.",fr:"pour obtenir de l’aide.",ru:"для получения помощи.",zh:"寻求帮助。"},
    "Don't have an account?":{de:"Sie haben noch kein Konto?",fr:"Vous n’avez pas de compte ?",ru:"Нет аккаунта?",zh:"还没有账户？"},
    "Register Now":{de:"Jetzt registrieren",fr:"S’inscrire maintenant",ru:"Зарегистрироваться",zh:"立即注册"},
    "Quick Links":{de:"Schnellzugriffe",fr:"Liens rapides",ru:"Быстрые ссылки",zh:"快速链接"},
    "Help Center":{de:"Hilfe-Center",fr:"Centre d’aide",ru:"Справочный центр",zh:"帮助中心"},
    "Create Your Velox Account":{de:"Erstellen Sie Ihr Velox-Konto",fr:"Créez votre compte Velox",ru:"Создайте аккаунт Velox",zh:"创建您的 Velox 账户"},
    "Contact our team to ask about customer account access. Online registration is not currently available.":{de:"Kontaktieren Sie unser Team, um den Zugang zu einem Kundenkonto zu erfragen. Die Online-Registrierung ist derzeit nicht verfügbar.",fr:"Contactez notre équipe pour vous renseigner sur l’accès au compte client. L’inscription en ligne n’est actuellement pas disponible.",ru:"Свяжитесь с нашей командой, чтобы узнать о доступе к клиентскому аккаунту. Онлайн-регистрация пока недоступна.",zh:"请联系我们的团队咨询客户账户访问事宜。目前暂不提供在线注册。"},
    "Account Enquiries":{de:"Kontoanfragen",fr:"Demandes concernant les comptes",ru:"Вопросы по аккаунтам",zh:"账户咨询"},
    "Online account registration is not available yet.":{de:"Die Online-Kontoregistrierung ist noch nicht verfügbar.",fr:"L’inscription en ligne au compte n’est pas encore disponible.",ru:"Онлайн-регистрация аккаунта пока недоступна.",zh:"在线账户注册功能尚未开放。"},
    "Please do not enter passwords or sensitive account information on this page. No account will be created here.":{de:"Geben Sie auf dieser Seite keine Passwörter oder vertraulichen Kontoinformationen ein. Hier wird kein Konto erstellt.",fr:"Veuillez ne pas saisir de mot de passe ni d’informations sensibles sur votre compte sur cette page. Aucun compte ne sera créé ici.",ru:"Не вводите на этой странице пароли или конфиденциальные данные аккаунта. Аккаунт здесь создан не будет.",zh:"请勿在此页面输入密码或敏感账户信息。此处不会创建账户。"},
    "Customer Account Access":{de:"Zugang zum Kundenkonto",fr:"Accès au compte client",ru:"Доступ к клиентскому аккаунту",zh:"客户账户访问"},
    "Customer account registration and portal features are not currently available online.":{de:"Die Registrierung von Kundenkonten und die Portal-Funktionen sind derzeit online nicht verfügbar.",fr:"L’inscription au compte client et les fonctions du portail ne sont actuellement pas disponibles en ligne.",ru:"Регистрация клиентских аккаунтов и функции портала пока недоступны онлайн.",zh:"目前无法在线注册客户账户或使用门户功能。"},
    "Contact our support team for assistance with account enquiries.":{de:"Wenden Sie sich bei Fragen zum Konto an unser Support-Team.",fr:"Contactez notre équipe d’assistance pour toute question concernant votre compte.",ru:"По вопросам аккаунта обратитесь в нашу службу поддержки.",zh:"如有账户相关问题，请联系我们的支持团队。"},
    "Global freight forwarding":{de:"Globale Spedition",fr:"Transport international de fret",ru:"Международная экспедиция грузов",zh:"全球货运代理"},
    "Freight solutions for complex supply chains.":{de:"Frachtlösungen für komplexe Lieferketten.",fr:"Des solutions de fret pour les chaînes logistiques complexes.",ru:"Грузовые решения для сложных цепочек поставок.",zh:"复杂供应链的货运解决方案。"},
    "Explore freight options and discuss your shipping requirements with the Velox Logistics team. Service availability is confirmed individually based on route, cargo type and handling requirements.":{de:"Entdecken Sie Frachtoptionen und besprechen Sie Ihre Transportanforderungen mit dem Team von Velox Logistics. Die Verfügbarkeit wird individuell anhand von Route, Frachtart und Handhabungsanforderungen bestätigt.",fr:"Découvrez les options de fret et discutez de vos besoins d’expédition avec l’équipe Velox Logistics. La disponibilité des services est confirmée au cas par cas selon l’itinéraire, le type de cargaison et les exigences de manutention.",ru:"Изучите варианты грузоперевозок и обсудите свои требования с командой Velox Logistics. Доступность услуг подтверждается индивидуально с учётом маршрута, типа груза и требований к обработке.",zh:"了解货运选项，并与 Velox Logistics 团队讨论您的运输需求。服务可用性将根据路线、货物类型和操作要求逐项确认。"},
    "Global Freight Forwarding":{de:"Globale Spedition",fr:"Transport international de fret",ru:"Международная экспедиция грузов",zh:"全球货运代理"},
    "From international freight enquiries to supply-chain coordination, our team can help review your requirements and explain the available options for your shipment.":{de:"Von internationalen Frachtanfragen bis zur Koordination der Lieferkette kann unser Team Ihre Anforderungen prüfen und die verfügbaren Optionen für Ihre Sendung erläutern.",fr:"Des demandes de fret international à la coordination de la chaîne logistique, notre équipe peut examiner vos besoins et vous présenter les options disponibles pour votre envoi.",ru:"От запросов на международные перевозки до координации цепочек поставок — наша команда поможет рассмотреть ваши требования и объяснить доступные варианты отправки.",zh:"从国际货运咨询到供应链协调，我们的团队可以审核您的需求，并说明货件可用的运输选项。"},
    "Air & Ocean Freight":{de:"Luft- und Seefracht",fr:"Fret aérien et maritime",ru:"Авиа- и морские перевозки",zh:"空运与海运"},
    "Discuss air and ocean freight options for international cargo. Routing, schedules and capacity are confirmed for each enquiry.":{de:"Besprechen Sie Luft- und Seefrachtoptionen für internationale Güter. Routen, Fahrpläne und Kapazitäten werden für jede Anfrage bestätigt.",fr:"Discutez des options de fret aérien et maritime pour les marchandises internationales. Les itinéraires, horaires et capacités sont confirmés pour chaque demande.",ru:"Обсудите варианты авиаперевозок и морских перевозок международных грузов. Маршруты, расписания и мощности подтверждаются для каждого запроса.",zh:"讨论国际货物的空运和海运选项。路线、时刻安排和运力将针对每项咨询予以确认。"},
    "Contract Logistics":{de:"Kontraktlogistik",fr:"Logistique contractuelle",ru:"Контрактная логистика",zh:"合同物流"},
    "Enquire about warehousing and distribution requirements. Availability is confirmed by location and service scope.":{de:"Erkundigen Sie sich nach Lager- und Vertriebsanforderungen. Die Verfügbarkeit wird je nach Standort und Leistungsumfang bestätigt.",fr:"Renseignez-vous sur vos besoins d’entreposage et de distribution. La disponibilité est confirmée selon le lieu et l’étendue du service.",ru:"Уточните требования к складированию и распределению. Доступность подтверждается с учётом местоположения и объёма услуг.",zh:"咨询仓储和配送需求。服务可用性将根据地点和服务范围确认。"},
    "Supply Chain Solutions":{de:"Lieferkettenlösungen",fr:"Solutions de chaîne logistique",ru:"Решения для цепочек поставок",zh:"供应链解决方案"},
    "Share your supply-chain requirements with our team so proposed services can be reviewed and confirmed individually.":{de:"Teilen Sie unserem Team Ihre Anforderungen an die Lieferkette mit, damit mögliche Dienstleistungen individuell geprüft und bestätigt werden können.",fr:"Présentez vos besoins en matière de chaîne logistique à notre équipe afin que les services proposés puissent être examinés et confirmés individuellement.",ru:"Сообщите нашей команде свои требования к цепочке поставок, чтобы предлагаемые услуги можно было рассмотреть и подтвердить индивидуально.",zh:"请向我们的团队说明您的供应链需求，以便逐项审核并确认拟议服务。"},
    "Submitting a quote enquiry does not itself book a shipment or confirm capacity. Our team will review the details and confirm the available service and next steps.":{de:"Das Absenden einer Angebotsanfrage bucht keine Sendung und bestätigt keine Kapazität. Unser Team prüft die Angaben und bestätigt den verfügbaren Service sowie die nächsten Schritte.",fr:"L’envoi d’une demande de devis ne réserve pas à lui seul un envoi et ne confirme pas la capacité. Notre équipe examinera les détails et confirmera le service disponible ainsi que les prochaines étapes.",ru:"Отправка запроса на расчёт стоимости сама по себе не бронирует перевозку и не подтверждает наличие мощностей. Наша команда рассмотрит сведения и подтвердит доступную услугу и дальнейшие шаги.",zh:"提交报价咨询本身并不会预订货件或确认运力。我们的团队将审核详情，并确认可提供的服务及后续步骤。"},
    "Discuss your freight requirements":{de:"Besprechen Sie Ihre Frachtanforderungen",fr:"Discutez de vos besoins en matière de fret",ru:"Обсудите свои требования к грузоперевозке",zh:"讨论您的货运需求"},
    "Contact our team or send a quote enquiry to get started.":{de:"Kontaktieren Sie unser Team oder senden Sie eine Angebotsanfrage, um zu beginnen.",fr:"Contactez notre équipe ou envoyez une demande de devis pour commencer.",ru:"Чтобы начать, свяжитесь с нашей командой или отправьте запрос на расчёт.",zh:"请联系我们的团队或提交报价咨询以开始办理。"},
    "Logistics coordination built around your requirements.":{de:"Logistikkoordination nach Ihren Anforderungen.",fr:"Une coordination logistique adaptée à vos besoins.",ru:"Координация логистики с учётом ваших требований.",zh:"根据您的需求提供物流协调。"},
    "Explore options for warehousing, inventory coordination, distribution and order fulfilment. Service scope and availability are confirmed individually by location, route and business requirements.":{de:"Entdecken Sie Optionen für Lagerhaltung, Bestandskoordination, Distribution und Auftragsabwicklung. Leistungsumfang und Verfügbarkeit werden individuell nach Standort, Route und geschäftlichen Anforderungen bestätigt.",fr:"Découvrez les options d’entreposage, de coordination des stocks, de distribution et de traitement des commandes. L’étendue et la disponibilité des services sont confirmées individuellement selon le lieu, l’itinéraire et les besoins de l’entreprise.",ru:"Изучите варианты складирования, координации запасов, распределения и выполнения заказов. Объём и доступность услуг подтверждаются индивидуально с учётом местоположения, маршрута и потребностей бизнеса.",zh:"了解仓储、库存协调、分销和订单履行选项。服务范围和可用性将根据地点、路线和业务需求逐项确认。"},
    "Logistics services and coordination":{de:"Logistikdienstleistungen und Koordination",fr:"Services et coordination logistiques",ru:"Логистические услуги и координация",zh:"物流服务与协调"},
    "Tell us what you need to move, store or coordinate. Our team can review your requirements and explain which service options may be available for your operation.":{de:"Teilen Sie uns mit, was Sie transportieren, lagern oder koordinieren möchten. Unser Team kann Ihre Anforderungen prüfen und erläutern, welche Serviceoptionen für Ihren Betrieb verfügbar sein könnten.",fr:"Indiquez-nous ce que vous devez transporter, stocker ou coordonner. Notre équipe peut examiner vos besoins et vous expliquer les options de service susceptibles d’être disponibles pour votre activité.",ru:"Расскажите, что необходимо перевезти, хранить или координировать. Наша команда рассмотрит ваши требования и объяснит, какие варианты услуг могут быть доступны для вашей деятельности.",zh:"请告诉我们您需要运输、存储或协调的事项。我们的团队可以审核您的需求，并说明您的业务可能适用哪些服务选项。"},
    "Warehousing & Storage":{de:"Lagerhaltung und Lagerung",fr:"Entreposage et stockage",ru:"Складирование и хранение",zh:"仓储与存储"},
    "Enquire about storage, handling, picking, packing and distribution requirements. Availability is confirmed by location and service scope.":{de:"Erkundigen Sie sich nach Anforderungen an Lagerung, Handhabung, Kommissionierung, Verpackung und Distribution. Die Verfügbarkeit wird je nach Standort und Leistungsumfang bestätigt.",fr:"Renseignez-vous sur vos besoins de stockage, de manutention, de préparation, d’emballage et de distribution. La disponibilité est confirmée selon le lieu et l’étendue du service.",ru:"Уточните требования к хранению, обработке, комплектации, упаковке и распределению. Доступность подтверждается с учётом местоположения и объёма услуг.",zh:"咨询存储、操作、拣货、包装和分销需求。服务可用性将根据地点和服务范围确认。"},
    "Inventory Coordination":{de:"Bestandskoordination",fr:"Coordination des stocks",ru:"Координация запасов",zh:"库存协调"},
    "Discuss stock movement and inventory coordination needs. Automated inventory tools and customer dashboards are not provided through this page.":{de:"Besprechen Sie Warenbewegungen und Anforderungen an die Bestandskoordination. Über diese Seite werden keine automatisierten Bestandswerkzeuge oder Kunden-Dashboards bereitgestellt.",fr:"Discutez des mouvements de stock et de vos besoins de coordination des stocks. Cette page ne fournit pas d’outils automatisés de gestion des stocks ni de tableaux de bord clients.",ru:"Обсудите перемещение товаров и потребности в координации запасов. На этой странице не предоставляются автоматизированные инструменты учёта запасов или клиентские панели.",zh:"讨论库存流转和库存协调需求。此页面不提供自动化库存工具或客户仪表板。"},
    "Last-Mile Delivery":{de:"Zustellung auf der letzten Meile",fr:"Livraison du dernier kilomètre",ru:"Доставка последней мили",zh:"最后一公里配送"},
    "Ask about local delivery options for your destination. Availability, delivery arrangements and any proof-of-delivery options are confirmed individually.":{de:"Fragen Sie nach lokalen Zustelloptionen für Ihren Zielort. Verfügbarkeit, Zustellvereinbarungen und mögliche Zustellnachweise werden individuell bestätigt.",fr:"Renseignez-vous sur les options de livraison locale pour votre destination. La disponibilité, les modalités de livraison et les éventuelles preuves de livraison sont confirmées individuellement.",ru:"Уточните варианты местной доставки в пункт назначения. Доступность, условия доставки и возможные подтверждения вручения согласовываются индивидуально.",zh:"咨询目的地的本地配送选项。服务可用性、配送安排及任何交付证明选项均需逐项确认。"},
    "Supply Chain Planning":{de:"Lieferkettenplanung",fr:"Planification de la chaîne logistique",ru:"Планирование цепочки поставок",zh:"供应链规划"},
    "Share your operational requirements so our team can discuss suitable logistics and shipment coordination options.":{de:"Teilen Sie uns Ihre betrieblichen Anforderungen mit, damit unser Team geeignete Optionen für Logistik und Sendungskoordination besprechen kann.",fr:"Présentez vos besoins opérationnels afin que notre équipe puisse discuter des options adaptées de logistique et de coordination des envois.",ru:"Расскажите о своих операционных требованиях, чтобы наша команда могла обсудить подходящие варианты логистики и координации отправлений.",zh:"请说明您的运营需求，以便我们的团队讨论合适的物流和货件协调方案。"},
    "Distribution Coordination":{de:"Distributionskoordination",fr:"Coordination de la distribution",ru:"Координация распределения",zh:"分销协调"},
    "Velox Logistics News & Company Updates":{de:"Velox Logistics Nachrichten und Unternehmensmeldungen",fr:"Actualités et informations de Velox Logistics",ru:"Новости и обновления компании Velox Logistics",zh:"Velox Logistics 新闻与公司动态"},
    "Global shipping, trade & business news.":{de:"Nachrichten zu globalem Versand, Handel und Wirtschaft.",fr:"Actualités sur le transport maritime mondial, le commerce et les affaires.",ru:"Новости о мировых перевозках, торговле и бизнесе.",zh:"全球运输、贸易与商业新闻。"},
    "Follow developments across commercial shipping, ports, ocean freight, global trade, logistics and business markets, alongside official Velox Logistics announcements.":{de:"Verfolgen Sie Entwicklungen in der Handelsschifffahrt, in Häfen, im Seefrachtverkehr, im Welthandel, in der Logistik und auf den Geschäftsmärkten sowie offizielle Mitteilungen von Velox Logistics.",fr:"Suivez l’actualité du transport commercial, des ports, du fret maritime, du commerce mondial, de la logistique et des marchés, ainsi que les annonces officielles de Velox Logistics.",ru:"Следите за событиями в коммерческом судоходстве, портах, морских перевозках, мировой торговле, логистике и деловых рынках, а также за официальными объявлениями Velox Logistics.",zh:"关注商业航运、港口、海运、全球贸易、物流和商业市场动态，以及 Velox Logistics 的官方公告。"},
    "Velox resources & company updates":{de:"Ресурсы Velox и новости компании",fr:"Ressources Velox et actualités de l’entreprise",ru:"Материалы Velox и новости компании",zh:"Velox 资源与公司动态"},
    "Practical shipping guidance and official information from Velox Logistics.":{de:"Praktische Versandhinweise und offizielle Informationen von Velox Logistics.",fr:"Conseils pratiques d’expédition et informations officielles de Velox Logistics.",ru:"Практические рекомендации по отправке и официальная информация от Velox Logistics.",zh:"来自 Velox Logistics 的实用运输指南和官方信息。"},
    "Shipping guidance":{de:"Versandhinweise",fr:"Conseils d’expédition",ru:"Рекомендации по отправке",zh:"运输指南"},
    "Before You Book a Shipment":{de:"Vor der Buchung einer Sendung",fr:"Avant de réserver un envoi",ru:"Перед бронированием отправления",zh:"预订货件之前"},
    "Have accurate sender and receiver details ready. Prepare a clear description of the goods, check the packaging is suitable, and confirm any handling requirements before requesting a shipment.":{de:"Halten Sie korrekte Absender- und Empfängerdaten bereit. Beschreiben Sie die Waren eindeutig, prüfen Sie die Verpackung und klären Sie besondere Handhabungsanforderungen, bevor Sie eine Sendung anfragen.",fr:"Préparez des coordonnées exactes pour l’expéditeur et le destinataire. Décrivez clairement les marchandises, vérifiez que l’emballage est adapté et confirmez les exigences de manutention avant de demander un envoi.",ru:"Подготовьте точные данные отправителя и получателя. Чётко опишите товары, проверьте пригодность упаковки и уточните требования к обработке до запроса на отправку.",zh:"准备准确的寄件人和收件人信息。清楚描述货物，检查包装是否合适，并在申请寄件前确认任何操作要求。"},
    "Create a Shipment":{de:"创建货件",fr:"Créer un envoi",ru:"Создать отправление",zh:"创建货件"},
    "Customs guidance":{de:"Zollhinweise",fr:"Conseils douaniers",ru:"Таможенные рекомендации",zh:"海关指南"},
    "Documents for Cross-Border Shipping":{de:"Dokumente für den grenzüberschreitenden Versand",fr:"Documents pour les expéditions transfrontalières",ru:"Документы для трансграничной перевозки",zh:"跨境运输文件"},
    "International shipments may require a commercial invoice, accurate item descriptions, declared values and other destination-specific documents. Requirements vary by route and goods.":{de:"Für internationale Sendungen können eine Handelsrechnung, genaue Warenbeschreibungen, deklarierte Werte und weitere zielortspezifische Dokumente erforderlich sein. Die Anforderungen variieren je nach Route und Warenart.",fr:"Les envois internationaux peuvent nécessiter une facture commerciale, des descriptions précises des articles, des valeurs déclarées et d’autres documents propres à la destination. Les exigences varient selon l’itinéraire et les marchandises.",ru:"Для международных отправлений могут потребоваться коммерческий счёт, точное описание товаров, заявленная стоимость и другие документы, зависящие от страны назначения. Требования различаются в зависимости от маршрута и товаров.",zh:"国际货件可能需要商业发票、准确的物品描述、申报价值及其他目的地特定文件。具体要求因路线和货物而异。"},
    "Explore Customs Help":{de:"Zollhilfe entdecken",fr:"Consulter l’aide douanière",ru:"Изучить таможенную справку",zh:"查看海关帮助"},
    "Company updates":{de:"Unternehmensmeldungen",fr:"Actualités de l’entreprise",ru:"Новости компании",zh:"公司动态"},
    "Join Our Team":{de:"Werden Sie Teil unseres Teams",fr:"Rejoignez notre équipe",ru:"Присоединяйтесь к нашей команде",zh:"加入我们的团队"},
    "Build your career with Velox Logistics.":{de:"Gestalten Sie Ihre Karriere bei Velox Logistics.",fr:"Construisez votre carrière avec Velox Logistics.",ru:"Стройте карьеру в Velox Logistics.",zh:"在 Velox Logistics 开启您的职业发展。"},
    "Current Opportunities":{de:"Aktuelle Stellenangebote",fr:"Postes actuellement disponibles",ru:"Текущие вакансии",zh:"当前职位机会"},
    "There are no verified vacancies published yet.":{de:"Derzeit sind keine bestätigten Stellenangebote veröffentlicht.",fr:"Aucune offre d’emploi vérifiée n’est actuellement publiée.",ru:"Подтверждённые вакансии пока не опубликованы.",zh:"目前尚未发布经确认的职位空缺。"},
    "New positions will be listed here after they are approved and confirmed.":{de:"Neue Stellen werden hier veröffentlicht, sobald sie genehmigt und bestätigt wurden.",fr:"Les nouveaux postes seront publiés ici après leur approbation et confirmation.",ru:"Новые вакансии будут опубликованы здесь после утверждения и подтверждения.",zh:"新职位将在获批并确认后发布于此。"},
    "For employment enquiries, email":{de:"Bei Fragen zu Beschäftigungsmöglichkeiten schreiben Sie an",fr:"Pour toute question concernant l’emploi, écrivez à",ru:"По вопросам трудоустройства пишите на адрес",zh:"如有招聘相关咨询，请发送邮件至"},
    "and attach your CV. New vacancies will be published here once they are approved.":{de:"und fügen Sie Ihren Lebenslauf bei. Neue Stellenangebote werden hier nach Genehmigung veröffentlicht.",fr:"et joignez votre CV. Les nouvelles offres seront publiées ici après approbation.",ru:"и приложите резюме. Новые вакансии будут опубликованы здесь после утверждения.",zh:"并附上您的简历。新职位获批后将在此发布。"},
    "Apply for Position":{de:"Auf Stelle bewerben",fr:"Postuler à ce poste",ru:"Откликнуться на вакансию",zh:"申请职位"},
    "Full Name":{de:"Vollständiger Name",fr:"Nom complet",ru:"Полное имя",zh:"姓名"},
    "Email Address":{de:"E-Mail-Adresse",fr:"Adresse e-mail",ru:"Адрес электронной почты",zh:"电子邮件地址"},
    "Phone Number":{de:"Telefonnummer",fr:"Numéro de téléphone",ru:"Номер телефона",zh:"电话号码"},
    "Resume / CV (PDF)":{de:"Lebenslauf (PDF)",fr:"CV (PDF)",ru:"Резюме (PDF)",zh:"简历（PDF）"},
    "Cover Letter":{de:"Anschreiben",fr:"Lettre de motivation",ru:"Сопроводительное письмо",zh:"求职信"},
    "Send Application":{de:"Bewerbung senden",fr:"Envoyer la candidature",ru:"Отправить заявку",zh:"提交申请"},
    "Application Received! We will contact you shortly.":{de:"Bewerbung eingegangen! Wir werden uns in Kürze bei Ihnen melden.",fr:"Candidature reçue ! Nous vous contacterons prochainement.",ru:"Заявка получена! Мы свяжемся с вами в ближайшее время.",zh:"已收到申请！我们会尽快与您联系。"},
    "Find a Service Point":{de:"Servicestelle finden",fr:"Trouver un point de service",ru:"Найти пункт обслуживания",zh:"查找服务网点"},
    "Track & Trace":{de:"Sendungsverfolgung",fr:"Suivi des envois",ru:"Отслеживание отправлений",zh:"追踪查询"},
    "Customs Help":{de:"Zollhilfe",fr:"Aide douanière",ru:"Таможенная помощь",zh:"海关帮助"},
    "Delivery Alerts":{de:"Zustellbenachrichtigungen",fr:"Alertes de livraison",ru:"Уведомления о доставке",zh:"配送提醒"},
    "Shipment tracking and delivery information from Velox Logistics.":{de:"Sendungsverfolgung und Zustellinformationen von Velox Logistics.",fr:"Suivi des envois et informations de livraison de Velox Logistics.",ru:"Отслеживание отправлений и информация о доставке от Velox Logistics.",zh:"Velox Logistics 的货件追踪和配送信息。"},
    "Know Before You Open":{de:"Vor dem Öffnen informiert sein",fr:"Savoir avant d’ouvrir",ru:"Узнайте до открытия",zh:"开启前先了解"},
    "Headquarters & Shared Warehousing Facilities":{de:"Hauptsitz und gemeinsam genutzte Lageranlagen",fr:"Siège social et installations d’entreposage partagées",ru:"Штаб-квартира и общие складские объекты",zh:"总部及共享仓储设施"},
    "Our Shared Warehouse Network.":{de:"Unser gemeinsames Lagernetzwerk.",fr:"Notre réseau d’entrepôts partagés.",ru:"Наша сеть общих складов.",zh:"我们的共享仓储网络。"},
    "Global Headquarters":{de:"Weltweiter Hauptsitz",fr:"Siège mondial",ru:"Глобальная штаб-квартира",zh:"全球总部"},
    "Confirmed headquarters":{de:"Bestätigter Hauptsitz",fr:"Siège confirmé",ru:"Подтверждённая штаб-квартира",zh:"已确认总部"},
    "Velox Logistics headquarters.":{de:"Hauptsitz von Velox Logistics.",fr:"Siège de Velox Logistics.",ru:"Штаб-квартира Velox Logistics.",zh:"Velox Logistics 总部。"},
    "Customer Support":{de:"Kundendienst",fr:"Assistance client",ru:"Поддержка клиентов",zh:"客户支持"},
    "How Can We Help?":{de:"Wie können wir helfen?",fr:"Comment pouvons-nous vous aider ?",ru:"Чем мы можем помочь?",zh:"我们能如何帮助您？"},
    "Support Channels":{de:"Supportkanäle",fr:"Canaux d’assistance",ru:"Каналы поддержки",zh:"支持渠道"},
    "Choose the contact method that works best for your enquiry.":{de:"Wählen Sie die Kontaktmethode, die am besten zu Ihrer Anfrage passt.",fr:"Choisissez le moyen de contact qui convient le mieux à votre demande.",ru:"Выберите наиболее удобный способ связи для вашего запроса.",zh:"选择最适合您咨询的联系方式。"},
    "Email Support":{de:"E-Mail-Support",fr:"Assistance par e-mail",ru:"Поддержка по электронной почте",zh:"电子邮件支持"},
    "Phone Support":{de:"Telefonischer Support",fr:"Assistance téléphonique",ru:"Телефонная поддержка",zh:"电话支持"},
    "Live Support Chat":{de:"Live-Support-Chat",fr:"Chat d’assistance en direct",ru:"Чат поддержки",zh:"在线支持聊天"},
    "Start a secure conversation with our customer support team.":{de:"Starten Sie eine sichere Unterhaltung mit unserem Kundendienstteam.",fr:"Démarrez une conversation sécurisée avec notre équipe d’assistance client.",ru:"Начните защищённый диалог с нашей службой поддержки клиентов.",zh:"与我们的客户支持团队开始安全对话。"},
    "Start a Chat":{de:"Chat starten",fr:"Démarrer une discussion",ru:"Начать чат",zh:"开始聊天"},
    "Submit a Ticket":{de:"Ticket einreichen",fr:"Soumettre un ticket",ru:"Отправить заявку",zh:"提交工单"},
    "Submit a ticket and follow replies through your secure conversation link.":{de:"Senden Sie ein Ticket und verfolgen Sie Antworten über Ihren sicheren Gesprächslink.",fr:"Soumettez un ticket et suivez les réponses via votre lien de conversation sécurisé.",ru:"Отправьте заявку и следите за ответами по защищённой ссылке на переписку.",zh:"提交工单，并通过安全对话链接查看回复。"},
    "Frequently Asked":{de:"Häufig gestellte",fr:"Questions fréquemment",ru:"Часто задаваемые",zh:"常见"},
    "Questions":{de:"Fragen",fr:"questions",ru:"вопросы",zh:"问题"},
    "Quick answers to common support queries.":{de:"Kurze Antworten auf häufige Supportfragen.",fr:"Des réponses rapides aux questions fréquentes adressées à l’assistance.",ru:"Краткие ответы на распространённые вопросы в службу поддержки.",zh:"常见支持问题的快速解答。"},
    "Use our":{de:"Nutzen Sie unsere",fr:"Utilisez notre page",ru:"Используйте нашу",zh:"请使用我们的"},
    "Tracking page":{de:"Sendungsverfolgungsseite",fr:"de suivi",ru:"страницу отслеживания",zh:"追踪页面"},
    "and enter your tracking number (e.g., VX123456).":{de:"und geben Sie Ihre Sendungsnummer ein (z. B. VX123456).",fr:"et saisissez votre numéro de suivi (ex. : VX123456).",ru:"и введите номер отслеживания (например, VX123456).",zh:"并输入您的追踪号码（例如 VX123456）。"},
    "Contact Us":{de:"Kontaktieren Sie uns",fr:"Contactez-nous",ru:"Связаться с нами",zh:"联系我们"},
    "We're here to help. Reach out to our team for any shipping, logistics, or customs inquiries.":{de:"Wir helfen Ihnen gerne. Wenden Sie sich bei Fragen zu Versand, Logistik oder Zoll an unser Team.",fr:"Nous sommes là pour vous aider. Contactez notre équipe pour toute question concernant l’expédition, la logistique ou les douanes.",ru:"Мы готовы помочь. Обратитесь к нашей команде по вопросам доставки, логистики или таможни.",zh:"我们随时为您提供帮助。如有运输、物流或海关咨询，请联系我们的团队。"},
    "Get in Touch":{de:"Kontakt aufnehmen",fr:"Nous contacter",ru:"Связаться",zh:"取得联系"},
    "Use the details below to contact the appropriate department. We respond within 24 hours.":{de:"Verwenden Sie die folgenden Angaben, um die zuständige Abteilung zu kontaktieren. Wir antworten innerhalb von 24 Stunden.",fr:"Utilisez les coordonnées ci-dessous pour contacter le service approprié. Nous répondons sous 24 heures.",ru:"Используйте приведённые ниже данные, чтобы связаться с нужным отделом. Мы отвечаем в течение 24 часов.",zh:"请使用以下信息联系相关部门。我们会在 24 小时内回复。"},
    "Headquarters":{de:"Hauptsitz",fr:"Siège social",ru:"Штаб-квартира",zh:"总部"},
    "United States":{de:"Vereinigte Staaten",fr:"États-Unis",ru:"США",zh:"美国"},
    "General Support":{de:"Allgemeiner Support",fr:"Assistance générale",ru:"Общая поддержка",zh:"一般支持"},
    "Sales & Quotes":{de:"Vertrieb und Angebote",fr:"Ventes et devis",ru:"Продажи и расчёты",zh:"销售与报价"},
    "Customs & Compliance":{de:"Zoll und Compliance",fr:"Douanes et conformité",ru:"Таможня и соблюдение требований",zh:"海关与合规"},
    "Send Us a Message":{de:"Senden Sie uns eine Nachricht",fr:"Envoyez-nous un message",ru:"Отправьте нам сообщение",zh:"给我们留言"},
    "Department":{de:"Abteilung",fr:"Service",ru:"Отдел",zh:"部门"},
    "Logistics Solutions":{de:"Logistiklösungen",fr:"Solutions logistiques",ru:"Логистические решения",zh:"物流解决方案"},
    "Other":{de:"Sonstiges",fr:"Autre",ru:"Другое",zh:"其他"},
    "Message":{de:"Nachricht",fr:"Message",ru:"Сообщение",zh:"留言"},
    "Send Message":{de:"Nachricht senden",fr:"Envoyer le message",ru:"Отправить сообщение",zh:"发送消息"},
    "Leave empty":{de:"Leer lassen",fr:"Laisser vide",ru:"Оставить пустым",zh:"请留空"},
    "Global express and freight solutions built on reliability, speed, and a commitment to sustainable supply chains. Supporting businesses with international logistics solutions.":{de:"Globale Express- und Frachtlösungen, die auf Zuverlässigkeit, Geschwindigkeit und nachhaltigen Lieferketten basieren. Wir unterstützen Unternehmen mit internationalen Logistiklösungen.",fr:"Des solutions express et de fret mondiales fondées sur la fiabilité, la rapidité et l’engagement en faveur de chaînes logistiques durables. Nous accompagnons les entreprises avec des solutions logistiques internationales.",ru:"Глобальные экспресс- и грузовые решения, основанные на надёжности, скорости и приверженности устойчивым цепочкам поставок. Мы поддерживаем бизнес международными логистическими решениями.",zh:"以可靠、快速和可持续供应链承诺为基础的全球快递与货运解决方案。为企业提供国际物流支持。"},
    "Track a Shipment":{de:"Sendung verfolgen",fr:"Suivre un envoi",ru:"Отследить отправление",zh:"追踪货件"},
    "Business shipping and freight enquiries":{de:"Anfragen zu Geschäftsversand und Fracht",fr:"Demandes d’expédition et de fret pour les entreprises",ru:"Запросы по деловым перевозкам и грузам",zh:"企业运输与货运咨询"},
    "Business shipping support":{de:"Unterstützung für Geschäftsversand",fr:"Assistance à l’expédition professionnelle",ru:"Поддержка деловых перевозок",zh:"企业运输支持"},
    "Account & payment enquiries":{de:"Fragen zu Konto und Zahlung",fr:"Demandes concernant les comptes et paiements",ru:"Вопросы по аккаунтам и оплате",zh:"账户与付款咨询"},
    "Report,":{de:"Melden,",fr:"Signaler,",ru:"Сообщить,",zh:"报告，"},
    "& Resolve":{de:"und lösen",fr:"et résoudre",ru:"и решить",zh:"并解决"},
    "HOW IT WORKS":{de:"SO FUNKTIONIERT ES",fr:"COMMENT ÇA MARCHE",ru:"КАК ЭТО РАБОТАЕТ",zh:"流程说明"},
    "Your":{de:"Ihr",fr:"Votre",ru:"Ваш",zh:"您的"},
    "Claim":{de:"Schadensfall",fr:"Réclamation",ru:"Претензия",zh:"索赔"},
    "Process":{de:"Ablauf",fr:"Processus",ru:"Процесс",zh:"流程"},
    "Follow these four simple steps to report and resolve your claim quickly.":{de:"Befolgen Sie diese vier einfachen Schritte, um Ihren Schadensfall schnell zu melden und zu klären.",fr:"Suivez ces quatre étapes simples pour signaler et résoudre rapidement votre réclamation.",ru:"Выполните четыре простых шага, чтобы быстро заявить претензию и урегулировать её.",zh:"按照以下四个简单步骤快速提交并处理索赔。"},
    "Submit your claim with details about the shipment, including tracking number, issue type, and description.":{de:"Reichen Sie Ihre Schadensmeldung mit Sendungsdetails ein, einschließlich Sendungsnummer, Problemart und Beschreibung.",fr:"Soumettez votre réclamation avec les détails de l’envoi, notamment le numéro de suivi, le type de problème et sa description.",ru:"Отправьте претензию с данными об отправлении, включая номер отслеживания, тип проблемы и её описание.",zh:"提交索赔时请提供货件详情，包括追踪号码、问题类型和说明。"},
    "Provide supporting documents such as photos, invoices, and proof of value to support your claim.":{de:"Legen Sie zur Unterstützung Ihrer Schadensmeldung Belege wie Fotos, Rechnungen und Wertnachweise bei.",fr:"Fournissez des justificatifs tels que des photos, des factures et une preuve de valeur à l’appui de votre réclamation.",ru:"Приложите подтверждающие документы, например фотографии, счета и доказательство стоимости.",zh:"请提供照片、发票和价值证明等支持文件，以支持您的索赔。"},
    "Our claims team reviews your submission and investigates the issue with our operations and carrier partners.":{de:"Unser Schadenteam prüft Ihre Einreichung und untersucht den Vorfall gemeinsam mit unseren Betriebs- und Transportpartnern.",fr:"Notre équipe des réclamations examine votre dossier et enquête sur le problème avec nos équipes opérationnelles et nos partenaires transporteurs.",ru:"Наша команда по претензиям рассмотрит ваше обращение и расследует проблему совместно с операционными и транспортными партнёрами.",zh:"我们的索赔团队将审核您的提交内容，并与运营及承运合作伙伴调查相关问题。"},
    "If a claim is accepted, the next steps and any applicable resolution will be explained by the support team. Timing depends on the investigation and applicable service terms.":{de:"Wird eine Schadensmeldung anerkannt, erläutert unser Support-Team die nächsten Schritte und eine gegebenenfalls mögliche Lösung. Die Dauer hängt von der Untersuchung und den geltenden Servicebedingungen ab.",fr:"Si une réclamation est acceptée, notre équipe d’assistance expliquera les prochaines étapes et la solution éventuelle. Les délais dépendent de l’enquête et des conditions de service applicables.",ru:"Если претензия будет принята, служба поддержки объяснит дальнейшие действия и возможный способ урегулирования. Сроки зависят от расследования и применимых условий обслуживания.",zh:"如果索赔获批，支持团队将说明后续步骤及适用的解决方案。处理时间取决于调查情况和适用的服务条款。"},
    "After submitting, reply to the ticket acknowledgement email if you need to provide photographs, invoices or other supporting documents.":{de:"Wenn Sie nach dem Absenden Fotos, Rechnungen oder weitere Belege einreichen möchten, antworten Sie bitte auf die Eingangsbestätigung des Tickets per E-Mail.",fr:"Après l’envoi, répondez à l’e-mail d’accusé de réception du ticket si vous devez fournir des photos, des factures ou d’autres justificatifs.",ru:"После отправки ответьте на письмо с подтверждением получения заявки, если вам нужно предоставить фотографии, счета или другие подтверждающие документы.",zh:"提交后，如需提供照片、发票或其他支持文件，请回复工单确认邮件。"},
    "Report a lost or damaged package, or initiate a return. We're here to help resolve any issues quickly.":{de:"Melden Sie ein verlorenes oder beschädigtes Paket oder leiten Sie eine Rücksendung ein. Wir helfen Ihnen, Probleme schnell zu klären.",fr:"Signalez un colis perdu ou endommagé, ou lancez un retour. Nous sommes là pour vous aider à résoudre rapidement tout problème.",ru:"Сообщите об утерянной или повреждённой посылке либо оформите возврат. Мы поможем оперативно решить возникшую проблему.",zh:"报告包裹丢失或损坏，或发起退货申请。我们将协助您尽快解决问题。"},
    "Return Assistance":{de:"Rücksendehilfe",fr:"Assistance pour les retours",ru:"Помощь с возвратом",zh:"退货协助"},
    "Start Your":{de:"Starten Sie Ihre",fr:"Commencez votre",ru:"Начните",zh:"开始您的"},
    "Return":{de:"Rücksendung",fr:"retour",ru:"возврат",zh:"退货"},
    "Use the form below to submit a return request. Our support team will review it and reply with the next steps.":{de:"Verwenden Sie das folgende Formular, um eine Rücksendeanfrage einzureichen. Unser Support-Team prüft sie und informiert Sie über die nächsten Schritte.",fr:"Utilisez le formulaire ci-dessous pour soumettre une demande de retour. Notre équipe d’assistance l’examinera et vous indiquera les prochaines étapes.",ru:"Используйте форму ниже, чтобы отправить запрос на возврат. Наша служба поддержки рассмотрит его и сообщит о дальнейших действиях.",zh:"请使用下方表单提交退货申请。我们的支持团队将审核并回复后续步骤。"},
    "7M+ Shipments Delivered":{de:"7 Mio.+ zugestellte Sendungen",fr:"Plus de 7 millions d’envois livrés",ru:"Более 7 млн доставленных отправлений",zh:"已交付 700 万+ 件货物"},
    "50+ Countries Served":{de:"In über 50 Ländern tätig",fr:"Présent dans plus de 50 pays",ru:"Обслуживаем более 50 стран",zh:"服务覆盖 50 多个国家"},
    "Global Freight & Logistics":{de:"Globale Fracht und Logistik",fr:"Fret et logistique mondiaux",ru:"Глобальные грузоперевозки и логистика",zh:"全球货运与物流"},
    "Customs Clearance Experts":{de:"Zollabfertigungsexperten",fr:"Experts en dédouanement",ru:"Эксперты по таможенному оформлению",zh:"清关专家"},
    "Shipment Tracking":{de:"Sendungsverfolgung",fr:"Suivi des envois",ru:"Отслеживание отправлений",zh:"货件追踪"},
    "Sustainable Supply Chains":{de:"Nachhaltige Lieferketten",fr:"Chaînes logistiques durables",ru:"Устойчивые цепочки поставок",zh:"可持续供应链"},
    "Online sign-in is not available. Do not enter your password on this page.":{de:"Die Online-Anmeldung ist nicht verfügbar. Geben Sie Ihr Passwort nicht auf dieser Seite ein.",fr:"La connexion en ligne n’est pas disponible. Ne saisissez pas votre mot de passe sur cette page.",ru:"Онлайн-вход недоступен. Не вводите пароль на этой странице.",zh:"在线登录功能尚不可用。请勿在此页面输入密码。"},
    "For account assistance, contact":{de:"Bei Fragen zu Ihrem Konto kontaktieren Sie",fr:"Pour toute assistance concernant votre compte, contactez",ru:"По вопросам аккаунта обратитесь к нам:",zh:"如需账户帮助，请联系"},
    "Account registration is also not available online at this time.":{de:"Auch die Kontoregistrierung ist derzeit online nicht verfügbar.",fr:"L’inscription au compte n’est pas non plus disponible en ligne pour le moment.",ru:"Регистрация аккаунта также пока недоступна онлайн.",zh:"目前也无法在线注册账户。"},
    "Route-based pricing":{de:"Routenabhängige Preise",fr:"Tarification selon l’itinéraire",ru:"Стоимость в зависимости от маршрута",zh:"按路线定价"},
    "Request a quote for your route and shipment details. Rates are confirmed individually.":{de:"Fordern Sie ein Angebot für Ihre Route und Sendungsdetails an. Die Preise werden individuell bestätigt.",fr:"Demandez un devis pour votre itinéraire et les détails de votre envoi. Les tarifs sont confirmés individuellement.",ru:"Запросите расчёт для вашего маршрута и отправления. Тарифы подтверждаются индивидуально.",zh:"请根据路线和货件详情申请报价。费率将逐项确认。"},
    "Shipment support":{de:"Sendungsunterstützung",fr:"Assistance aux envois",ru:"Поддержка отправлений",zh:"货件支持"},
    "Contact our team for help with a shipment or logistics enquiry.":{de:"Kontaktieren Sie unser Team, wenn Sie Hilfe zu einer Sendung oder Logistikanfrage benötigen.",fr:"Contactez notre équipe pour toute aide concernant un envoi ou une demande logistique.",ru:"Свяжитесь с нашей командой, если вам нужна помощь с отправлением или логистическим запросом.",zh:"如需货件或物流咨询方面的帮助，请联系我们的团队。"},
    "Shipping documentation":{de:"Versanddokumentation",fr:"Documents d’expédition",ru:"Документы для отправки",zh:"运输文件"},
    "Ask about the documents and shipment information available for your service.":{de:"Fragen Sie nach den für Ihren Service verfügbaren Dokumenten und Sendungsinformationen.",fr:"Renseignez-vous sur les documents et les informations d’expédition disponibles pour votre service.",ru:"Уточните, какие документы и сведения об отправлении доступны для вашей услуги.",zh:"咨询您所选服务可提供的文件和货件信息。"},
    "Ready to Scale Your Operations?":{de:"Bereit, Ihre Abläufe auszubauen?",fr:"Prêt à développer vos activités ?",ru:"Готовы расширить свои операции?",zh:"准备扩大业务规模了吗？"},
    "Tell us about your shipping needs and we’ll explain which services may be available.":{de:"Teilen Sie uns Ihre Versandanforderungen mit. Wir erläutern Ihnen, welche Dienstleistungen verfügbar sein könnten.",fr:"Présentez-nous vos besoins d’expédition et nous vous expliquerons les services susceptibles d’être disponibles.",ru:"Расскажите о своих потребностях в перевозке, и мы объясним, какие услуги могут быть доступны.",zh:"请告诉我们您的运输需求，我们将说明可能提供的服务。"}
  });

  Object.assign(commonText, {
    "Moving cargo across borders with speed, reliability, and complete visibility. From air to ocean, road to rail — we have the right solution for your business.":{de:"Transportieren Sie Fracht schnell, zuverlässig und transparent über Grenzen hinweg. Von Luft- und Seefracht bis Straße und Schiene – wir bieten die passende Lösung für Ihr Unternehmen.",fr:"Transportez vos marchandises au-delà des frontières avec rapidité, fiabilité et visibilité. De l’aérien au maritime, de la route au rail : nous avons une solution adaptée à votre entreprise.",ru:"Перевозите грузы через границы быстро, надёжно и прозрачно. От авиа- и морских перевозок до автомобильных и железнодорожных — мы предлагаем решение для вашего бизнеса.",zh:"快速、可靠、透明地开展跨境货运。从空运、海运到公路和铁路，我们为您的企业提供合适的解决方案。"},
    "Comprehensive":{de:"Umfassend",fr:"Complet",ru:"Комплексные",zh:"全面"},
    "We offer a full spectrum of freight services designed to move your cargo efficiently and reliably across the globe.":{de:"Wir bieten ein umfassendes Spektrum an Frachtservices, damit Ihre Güter weltweit effizient und zuverlässig transportiert werden.",fr:"Nous proposons une gamme complète de services de fret pour transporter vos marchandises efficacement et en toute fiabilité dans le monde entier.",ru:"Мы предлагаем полный спектр грузовых услуг для эффективной и надёжной перевозки ваших товаров по всему миру.",zh:"我们提供全面的货运服务，帮助您的货物在全球范围内高效、可靠地运输。"},
    "Fast and reliable air cargo services for time-sensitive shipments. Priority handling, shipment tracking, and global network coverage for urgent deliveries.":{de:"Schnelle und zuverlässige Luftfracht für zeitkritische Sendungen. Priorisierte Abfertigung, Sendungsverfolgung und globale Netzwerkabdeckung für dringende Lieferungen.",fr:"Des services de fret aérien rapides et fiables pour les envois urgents. Traitement prioritaire, suivi des envois et couverture d’un réseau mondial.",ru:"Быстрые и надёжные авиаперевозки для срочных отправлений. Приоритетная обработка, отслеживание и глобальная сеть для срочной доставки.",zh:"为时效性货件提供快速可靠的空运服务，包括优先处理、货件追踪和全球网络覆盖。"},
    "Cost-effective ocean freight solutions for large volumes. FCL, LCL, and breakbulk services worldwide with reliable transit times and complete visibility.":{de:"Kosteneffiziente Seefrachtlösungen für große Volumen. Weltweite FCL-, LCL- und Stückgutdienste mit zuverlässigen Laufzeiten und umfassender Transparenz.",fr:"Des solutions de fret maritime économiques pour les volumes importants. Services FCL, LCL et marchandises conventionnelles dans le monde entier, avec des délais fiables et une visibilité complète.",ru:"Экономичные решения для морских перевозок крупных партий. Услуги FCL, LCL и генеральных грузов по всему миру с надёжными сроками и полной прозрачностью.",zh:"为大批量货物提供经济高效的海运解决方案。全球整箱、拼箱和散杂货服务，运输时效可靠、信息透明。"},
    "Overland freight services across Europe, North America, and Asia. Full truckload (FTL) and less than truckload (LTL) options with shipment tracking.":{de:"Straßengüterverkehr in Europa, Nordamerika und Asien. Optionen für Komplettladungen (FTL) und Teilladungen (LTL) mit Sendungsverfolgung.",fr:"Services de fret terrestre en Europe, en Amérique du Nord et en Asie. Options de chargement complet (FTL) et partiel (LTL), avec suivi des envois.",ru:"Автомобильные грузоперевозки по Европе, Северной Америке и Азии. Полная загрузка (FTL) и сборные грузы (LTL) с отслеживанием отправлений.",zh:"覆盖欧洲、北美和亚洲的陆路货运服务。提供整车（FTL）和零担（LTL）选项，并支持货件追踪。"},
    "Sustainable rail freight solutions for heavy cargo. Landbridge routes connecting continents efficiently with lower carbon emissions and reliable schedules.":{de:"Nachhaltige Schienengüterverkehrslösungen für schwere Fracht. Landbrückenrouten verbinden Kontinente effizient, emissionsärmer und mit zuverlässigen Fahrplänen.",fr:"Des solutions durables de fret ferroviaire pour les marchandises lourdes. Des itinéraires terrestres relient efficacement les continents avec moins d’émissions et des horaires fiables.",ru:"Устойчивые железнодорожные решения для тяжёлых грузов. Наземные маршруты эффективно соединяют континенты с меньшими выбросами и надёжным расписанием.",zh:"为重型货物提供可持续铁路货运方案。陆桥路线高效连接各大洲，碳排放更低，时刻安排可靠。"},
    "Combine the best of air, ocean, road, and rail for optimized cost and transit time. Customized solutions for complex supply chain requirements.":{de:"Kombinieren Sie Luft-, See-, Straßen- und Schienenverkehr für optimierte Kosten und Laufzeiten. Maßgeschneiderte Lösungen für komplexe Anforderungen an Lieferketten.",fr:"Combinez les avantages du transport aérien, maritime, routier et ferroviaire pour optimiser les coûts et les délais. Des solutions adaptées aux chaînes logistiques complexes.",ru:"Сочетайте преимущества авиа-, морских, автомобильных и железнодорожных перевозок для оптимизации стоимости и сроков. Индивидуальные решения для сложных цепочек поставок.",zh:"结合空运、海运、公路和铁路优势，优化成本和运输时间。为复杂供应链需求量身定制解决方案。"},
    "Specialized handling for oversized, heavy, or complex shipments. Engineering, route planning, and execution for large-scale projects.":{de:"Spezielle Handhabung für übergroße, schwere oder komplexe Sendungen. Technische Planung, Routenplanung und Durchführung von Großprojekten.",fr:"Manutention spécialisée pour les envois volumineux, lourds ou complexes. Études techniques, planification des itinéraires et exécution de projets de grande envergure.",ru:"Специализированная обработка негабаритных, тяжёлых и сложных отправлений. Инженерная проработка, планирование маршрутов и выполнение крупных проектов.",zh:"为超大型、重型或复杂货件提供专业操作，包括大型项目的工程规划、路线设计和执行。"},
    "Choose the right mode of transport for your cargo, or let us design a multimodal solution for you.":{de:"Wählen Sie den passenden Transportweg für Ihre Fracht oder lassen Sie uns eine multimodale Lösung für Sie entwickeln.",fr:"Choisissez le mode de transport adapté à votre cargaison ou confiez-nous la conception d’une solution multimodale.",ru:"Выберите подходящий вид транспорта для вашего груза или поручите нам разработать мультимодальное решение.",zh:"为您的货物选择合适的运输方式，或让我们为您设计多式联运方案。"},
    "Fastest delivery for time-critical shipments. Priority handling and shipment tracking.":{de:"Schnellste Zustellung für zeitkritische Sendungen. Priorisierte Bearbeitung und Sendungsverfolgung.",fr:"Livraison la plus rapide pour les envois urgents. Traitement prioritaire et suivi des envois.",ru:"Максимально быстрая доставка срочных отправлений. Приоритетная обработка и отслеживание.",zh:"为时效性货件提供最快配送、优先处理和货件追踪。"},
    "Cost-effective for large volumes. FCL, LCL, and breakbulk services worldwide.":{de:"Kosteneffizient für große Volumen. Weltweite FCL-, LCL- und Stückgutdienste.",fr:"Économique pour les volumes importants. Services FCL, LCL et marchandises conventionnelles dans le monde entier.",ru:"Экономично для крупных партий. Услуги FCL, LCL и генеральных грузов по всему миру.",zh:"适合大批量货物的经济型方案，提供全球整箱、拼箱和散杂货服务。"},
    "Overland freight with FTL and LTL options. Shipment tracking displays available recorded shipment events and status information.":{de:"Straßengüterverkehr mit FTL- und LTL-Optionen. Die Sendungsverfolgung zeigt verfügbare erfasste Ereignisse und Statusinformationen an.",fr:"Fret terrestre avec options FTL et LTL. Le suivi affiche les événements et les informations de statut enregistrés et disponibles.",ru:"Наземные перевозки с вариантами FTL и LTL. Отслеживание показывает доступные зарегистрированные события и сведения о статусе.",zh:"提供整车和零担陆路货运。追踪页面显示可用的已记录货件事件和状态信息。"},
    "Sustainable solution for heavy cargo. Lower emissions and reliable schedules.":{de:"Nachhaltige Lösung für schwere Fracht. Geringere Emissionen und zuverlässige Fahrpläne.",fr:"Une solution durable pour les marchandises lourdes. Moins d’émissions et des horaires fiables.",ru:"Устойчивое решение для тяжёлых грузов. Меньше выбросов и надёжное расписание.",zh:"重型货物的可持续运输方案，排放更低，时刻安排可靠。"},
    "We go beyond standard freight services to provide strategic advantages for your cargo.":{de:"Wir gehen über Standard-Frachtservices hinaus und bieten strategische Vorteile für Ihre Güter.",fr:"Nous allons au-delà des services de fret classiques pour offrir des avantages stratégiques à vos marchandises.",ru:"Мы предлагаем больше, чем стандартные грузовые услуги, обеспечивая стратегические преимущества для вашего груза.",zh:"我们不止提供标准货运服务，还为您的货物带来战略优势。"},
    "Priority handling and optimized routes for faster delivery times across all modes of transport.":{de:"Priorisierte Bearbeitung und optimierte Routen für schnellere Lieferzeiten bei allen Transportarten.",fr:"Traitement prioritaire et itinéraires optimisés pour accélérer les délais de livraison, quel que soit le mode de transport.",ru:"Приоритетная обработка и оптимизированные маршруты для ускорения доставки всеми видами транспорта.",zh:"通过优先处理和优化路线，加快各种运输方式的交付时间。"},
    "Freight options are reviewed by route, cargo type and service availability.":{de:"Frachtoptionen werden anhand von Route, Frachtart und Serviceverfügbarkeit geprüft.",fr:"Les options de fret sont étudiées selon l’itinéraire, le type de cargaison et la disponibilité du service.",ru:"Варианты перевозки рассматриваются с учётом маршрута, типа груза и доступности услуги.",zh:"货运选项将根据路线、货物类型和服务可用性进行审核。"},
    "Our freight support team can assist with shipping and customs enquiries. Velox Logistics serves customers in 50+ countries.":{de:"Unser Fracht-Support-Team unterstützt Sie bei Versand- und Zollanfragen. Velox Logistics betreut Kunden in über 50 Ländern.",fr:"Notre équipe d’assistance fret peut vous aider pour les demandes d’expédition et de douane. Velox Logistics dessert des clients dans plus de 50 pays.",ru:"Наша команда поддержки грузоперевозок поможет с вопросами доставки и таможни. Velox Logistics обслуживает клиентов более чем в 50 странах.",zh:"我们的货运支持团队可协助处理运输和海关咨询。Velox Logistics 为 50 多个国家的客户提供服务。"},
    "View available shipment status and recorded tracking history through the Velox tracking page.":{de:"Sehen Sie den verfügbaren Sendungsstatus und den erfassten Sendungsverlauf auf der Velox-Trackingseite ein.",fr:"Consultez le statut disponible et l’historique de suivi enregistré sur la page de suivi Velox.",ru:"Просматривайте доступный статус отправления и зарегистрированную историю отслеживания на странице Velox.",zh:"通过 Velox 追踪页面查看可用的货件状态和已记录的追踪历史。"},
    "From your first enquiry to final delivery, we make each stage of your freight journey easier to understand and manage.":{de:"Von Ihrer ersten Anfrage bis zur endgültigen Zustellung machen wir jede Phase Ihres Frachttransports verständlicher und leichter zu organisieren.",fr:"De votre première demande à la livraison finale, nous facilitons la compréhension et la gestion de chaque étape de votre transport de fret.",ru:"От первого запроса до окончательной доставки мы помогаем сделать каждый этап грузоперевозки более понятным и управляемым.",zh:"从首次咨询到最终交付，我们让货运流程的每个阶段都更易于理解和管理。"},
    "Tell us about your cargo, destination and preferred shipping requirements so our team can review your request.":{de:"Teilen Sie uns Angaben zu Ihrer Fracht, Ihrem Zielort und Ihren Versandanforderungen mit, damit unser Team Ihre Anfrage prüfen kann.",fr:"Indiquez-nous les caractéristiques de votre cargaison, sa destination et vos besoins d’expédition afin que notre équipe puisse examiner votre demande.",ru:"Сообщите нашей команде сведения о грузе, пункте назначения и предпочтительных условиях перевозки, чтобы мы могли рассмотреть запрос.",zh:"请告知货物、目的地和运输需求，以便我们的团队审核您的申请。"},
    "Get assistance with shipment preparation and the information needed before your cargo moves.":{de:"Erhalten Sie Unterstützung bei der Sendungsvorbereitung und den erforderlichen Angaben, bevor Ihre Fracht transportiert wird.",fr:"Obtenez de l’aide pour préparer votre envoi et réunir les informations nécessaires avant le transport de votre cargaison.",ru:"Получите помощь в подготовке отправления и сборе необходимой информации до начала перевозки груза.",zh:"在货物运输前，获取货件准备和所需信息方面的协助。"},
    "Explore air, ocean, road, rail and multimodal options to identify an approach suited to your shipment.":{de:"Entdecken Sie Luft-, See-, Straßen-, Schienen- und multimodale Optionen, um die passende Lösung für Ihre Sendung zu finden.",fr:"Découvrez les options aériennes, maritimes, routières, ferroviaires et multimodales afin de choisir la solution adaptée à votre envoi.",ru:"Изучите авиационные, морские, автомобильные, железнодорожные и мультимодальные варианты, чтобы выбрать подходящий способ перевозки.",zh:"探索空运、海运、公路、铁路和多式联运选项，为您的货件选择合适方案。"},
    "Follow shipment progress and contact our team if you need help with an update.":{de:"Verfolgen Sie den Sendungsfortschritt und kontaktieren Sie unser Team, wenn Sie Hilfe zu einer Aktualisierung benötigen.",fr:"Suivez l’avancement de votre envoi et contactez notre équipe si vous avez besoin d’aide concernant une mise à jour.",ru:"Следите за ходом перевозки и обращайтесь к нашей команде, если вам нужна помощь с обновлением.",zh:"跟踪货件进度，如需了解更新信息，请联系我们的团队。"},
    "Different cargo comes with different requirements. We help coordinate freight arrangements around the nature, size and urgency of your shipment.":{de:"Unterschiedliche Frachtarten haben unterschiedliche Anforderungen. Wir helfen bei der Koordination von Transportlösungen nach Art, Größe und Dringlichkeit Ihrer Sendung.",fr:"Chaque cargaison a ses propres exigences. Nous aidons à coordonner les solutions de fret en fonction de la nature, de la taille et de l’urgence de votre envoi.",ru:"Для разных грузов требуются разные условия. Мы помогаем координировать перевозки с учётом характера, размера и срочности отправления.",zh:"不同货物有不同要求。我们根据货件性质、尺寸和紧急程度协助协调货运安排。"},
    "Freight coordination for everyday commercial goods, packaged shipments and business supplies moving across destinations.":{de:"Koordination des Transports alltäglicher Handelswaren, verpackter Sendungen und Geschäftsgüter zwischen verschiedenen Zielorten.",fr:"Coordination du fret pour les marchandises commerciales courantes, les envois emballés et les fournitures professionnelles acheminés vers différentes destinations.",ru:"Координация перевозки обычных коммерческих товаров, упакованных отправлений и бизнес-материалов между пунктами назначения.",zh:"为跨目的地运输的日常商业货物、包装货件和企业物资提供货运协调。"},
    "Shipment planning that takes handling requirements, transit conditions and any special cargo instructions into account.":{de:"Sendungsplanung unter Berücksichtigung von Handhabungsanforderungen, Transportbedingungen und besonderen Frachtanweisungen.",fr:"Planification des envois tenant compte des exigences de manutention, des conditions de transport et des instructions particulières relatives à la cargaison.",ru:"Планирование отправлений с учётом требований к обработке, условий перевозки и особых инструкций по грузу.",zh:"货件规划会考虑操作要求、运输条件和任何特殊货物说明。"},
    "Coordination for large, heavy or unusual shipments that may require additional planning and transport arrangements.":{de:"Koordination großer, schwerer oder ungewöhnlicher Sendungen, die zusätzliche Planung und Transportvereinbarungen erfordern können.",fr:"Coordination des envois volumineux, lourds ou inhabituels pouvant nécessiter une planification et des modalités de transport supplémentaires.",ru:"Координация крупных, тяжёлых или нестандартных отправлений, которым может потребоваться дополнительное планирование и организация перевозки.",zh:"为可能需要额外规划和运输安排的大型、重型或特殊货件提供协调。"},
    "Freight planning for shipments with important delivery schedules, helping align transport choices with timing requirements.":{de:"Frachtplanung für Sendungen mit wichtigen Lieferterminen, damit die Transportwahl den zeitlichen Anforderungen entspricht.",fr:"Planification du fret pour les envois soumis à des délais de livraison importants, afin d’adapter les choix de transport aux contraintes de temps.",ru:"Планирование перевозки отправлений с важными сроками доставки, позволяющее согласовать транспортные решения с временными требованиями.",zh:"为交付时间要求严格的货件规划运输，帮助运输方式与时限要求相匹配。"},
    "End-to-end logistics solutions tailored to your business needs — from small parcels to global freight.":{de:"Durchgängige Logistiklösungen, die auf Ihre geschäftlichen Anforderungen zugeschnitten sind – von kleinen Paketen bis hin zu globalen Frachttransporten.",fr:"Des solutions logistiques de bout en bout adaptées aux besoins de votre entreprise, des petits colis au fret mondial.",ru:"Комплексные логистические решения с учётом потребностей вашего бизнеса — от небольших посылок до международных грузоперевозок.",zh:"根据您的业务需求提供端到端物流解决方案，涵盖小包裹到全球货运。"},
    "Frequent shippers enjoy volume discounts, dedicated account managers, and streamlined billing. Open an account today.":{de:"Kunden mit regelmäßigem Versand profitieren von Mengenrabatten, persönlichen Kundenbetreuern und vereinfachter Abrechnung. Eröffnen Sie noch heute ein Konto.",fr:"Les expéditeurs réguliers bénéficient de remises sur volume, de gestionnaires de compte dédiés et d’une facturation simplifiée. Ouvrez un compte dès aujourd’hui.",ru:"Постоянные отправители получают скидки за объём, персональных менеджеров и упрощённые расчёты. Откройте аккаунт сегодня.",zh:"经常寄件的客户可享受批量折扣、专属客户经理和简化账单服务。立即开设账户。"},
    "Modern Fleet,":{de:"Moderne Flotte,",fr:"Une flotte moderne,",ru:"Современный автопарк,",zh:"现代化车队，"},
    "Global Reach":{de:"Globale Reichweite",fr:"Une portée mondiale",ru:"Глобальный охват",zh:"覆盖全球"},
    "Bulk cargo and heavy machinery transport across continents.":{de:"Transport von Massengütern und schweren Maschinen über Kontinente hinweg.",fr:"Transport de marchandises en vrac et de machines lourdes entre les continents.",ru:"Перевозка навалочных грузов и тяжёлой техники между континентами.",zh:"跨洲运输散装货物和重型机械。"},
    "Time-critical shipments delivered with speed and precision.":{de:"Zeitkritische Sendungen werden schnell und präzise zugestellt.",fr:"Livraison rapide et précise des envois urgents.",ru:"Срочные отправления доставляются быстро и точно.",zh:"快速、精准地交付时效性货件。"},
    "Cold chain solutions for perishable goods and pharmaceuticals.":{de:"Kühlkettenlösungen für verderbliche Waren und pharmazeutische Produkte.",fr:"Solutions de chaîne du froid pour les denrées périssables et les produits pharmaceutiques.",ru:"Решения для холодовой цепи при перевозке скоропортящихся товаров и фармацевтической продукции.",zh:"为易腐货物和药品提供冷链解决方案。"},
    "Seamless Customs Clearance":{de:"Reibungslose Zollabfertigung",fr:"Dédouanement fluide",ru:"Беспрепятственное таможенное оформление",zh:"顺畅清关"},
    "Our customs brokerage team navigates complex international trade regulations to ensure your shipments clear customs quickly and efficiently.":{de:"Unser Zollteam kennt sich mit komplexen internationalen Handelsvorschriften aus und unterstützt eine schnelle und effiziente Zollabfertigung Ihrer Sendungen.",fr:"Notre équipe de courtage en douane maîtrise les réglementations complexes du commerce international afin de faciliter un dédouanement rapide et efficace de vos envois.",ru:"Наша команда таможенных специалистов ориентируется в сложных правилах международной торговли и обеспечивает быстрое и эффективное таможенное оформление отправлений.",zh:"我们的报关团队熟悉复杂的国际贸易法规，确保货件快速、高效地完成清关。"},
    "We handle all documentation, duty calculations, and compliance requirements for businesses of all sizes.":{de:"Wir unterstützen Unternehmen jeder Größe bei Dokumentation, Zollberechnungen und Compliance-Anforderungen.",fr:"Nous prenons en charge la documentation, le calcul des droits et les exigences de conformité pour les entreprises de toutes tailles.",ru:"Мы помогаем компаниям любого размера с документацией, расчётом пошлин и соблюдением требований.",zh:"我们为各种规模的企业处理文件、关税计算和合规要求。"},
    "Customs documentation & compliance":{de:"Zolldokumentation und Compliance",fr:"Documentation douanière et conformité",ru:"Таможенная документация и соблюдение требований",zh:"海关文件与合规"},
    "Duty & tax calculation":{de:"Zoll- und Steuerberechnung",fr:"Calcul des droits et taxes",ru:"Расчёт пошлин и налогов",zh:"关税与税费计算"},
    "Free trade agreement consulting":{de:"Beratung zu Freihandelsabkommen",fr:"Conseil sur les accords de libre-échange",ru:"Консультации по соглашениям о свободной торговле",zh:"自由贸易协定咨询"},
    "HS code lookup":{de:"HS-Code-Suche",fr:"Recherche de code SH",ru:"Поиск кода HS",zh:"HS 编码查询"},
    "Integrated Supply Chain":{de:"Integrierte Lieferkette",fr:"Chaîne logistique intégrée",ru:"Интегрированная цепочка поставок",zh:"一体化供应链"},
    "Streamline your supply chain with our comprehensive logistics services.":{de:"Optimieren Sie Ihre Lieferkette mit unseren umfassenden Logistikdienstleistungen.",fr:"Optimisez votre chaîne logistique grâce à notre gamme complète de services logistiques.",ru:"Оптимизируйте цепочку поставок с помощью наших комплексных логистических услуг.",zh:"通过我们的综合物流服务简化您的供应链。"},
    "Strategic storage solutions with inventory management, picking, packing, and distribution services.":{de:"Strategische Lagerlösungen mit Bestandsverwaltung sowie Kommissionier-, Verpackungs- und Distributionsservices.",fr:"Des solutions de stockage stratégiques avec gestion des stocks, préparation, emballage et services de distribution.",ru:"Стратегические решения по хранению с управлением запасами, комплектацией, упаковкой и распределением.",zh:"提供战略仓储解决方案，包括库存管理、拣货、包装和配送服务。"},
    "Compare an indicative estimate against international express courier benchmarks. Final rates are confirmed by the Velox team after reviewing shipment details.":{de:"Vergleichen Sie eine unverbindliche Schätzung mit internationalen Express-Kurier-Richtwerten. Endgültige Preise bestätigt das Velox-Team nach Prüfung der Sendungsdetails.",fr:"Comparez une estimation indicative aux références tarifaires des services de messagerie express internationaux. Les tarifs définitifs sont confirmés par l’équipe Velox après examen des détails de l’envoi.",ru:"Сравните предварительную оценку с ориентировочными тарифами международной экспресс-доставки. Окончательные тарифы команда Velox подтвердит после проверки данных отправления.",zh:"将参考估算与国际快递服务基准进行比较。Velox 团队审核货件详情后将确认最终费率。"},
    "Compare service levels":{de:"服务级别比较",fr:"Comparer les niveaux de service",ru:"Сравнение уровней обслуживания",zh:"比较服务级别"},
    "Volume discounts available":{de:"可享批量折扣",fr:"Remises sur volume disponibles",ru:"Доступны скидки за объём",zh:"提供批量折扣"},
    "Customs & duties estimated":{de:"估算海关税费",fr:"Estimation des droits et taxes",ru:"Оценка таможенных пошлин и налогов",zh:"估算海关税费"},
    "Service availability confirmed with your formal quote":{de:"服务可用性将在正式报价中确认",fr:"Disponibilité du service confirmée avec votre devis officiel",ru:"Доступность услуги подтверждается в официальном расчёте",zh:"服务可用性将在正式报价中确认"},
    "Estimates exclude duties, taxes and non-routine customs, remote-area, fuel or special-handling charges unless confirmed in your formal quote.":{de:"除非正式报价另有确认，估算不包括关税、税费以及非例行海关、偏远地区、燃油或特殊操作费用。",fr:"Les estimations excluent les droits, taxes et frais non courants de douane, de zone éloignée, de carburant ou de manutention spéciale, sauf confirmation dans votre devis officiel.",ru:"Оценки не включают пошлины, налоги и нестандартные сборы за таможню, удалённые районы, топливо или специальную обработку, если иное не подтверждено официальным расчётом.",zh:"估算不包含关税、税费以及非例行海关、偏远地区、燃油或特殊操作费用，除非这些费用已在正式报价中确认。"},
    "Enter shipment details for reference only. This page does not submit a booking or issue a shipping label.":{de:"Geben Sie Sendungsdetails nur zu Referenzzwecken ein. Diese Seite übermittelt keine Buchung und stellt kein Versandetikett aus.",fr:"Saisissez les détails de l’envoi à titre indicatif uniquement. Cette page ne réserve pas d’expédition et ne délivre pas d’étiquette.",ru:"Введите сведения об отправлении только для справки. Эта страница не оформляет бронирование и не выдаёт транспортную этикетку.",zh:"输入货件详情仅供参考。此页面不会提交预订或签发运输标签。"},
    "Enter your sender, receiver and package details below.":{de:"Geben Sie unten die Angaben zu Absender, Empfänger und Paket ein.",fr:"Saisissez ci-dessous les informations relatives à l’expéditeur, au destinataire et au colis.",ru:"Введите ниже данные отправителя, получателя и посылки.",zh:"请在下方填写寄件人、收件人和包裹信息。"},
    "Sender Information":{de:"Absenderinformationen",fr:"Informations sur l’expéditeur",ru:"Данные отправителя",zh:"寄件人信息"},
    "Receiver Information":{de:"Empfängerinformationen",fr:"Informations sur le destinataire",ru:"Данные получателя",zh:"收件人信息"},
    "Package Details":{de:"Paketdetails",fr:"Détails du colis",ru:"Сведения о посылке",zh:"包裹详情"},
    "Company (Optional)":{de:"Unternehmen (optional)",fr:"Entreprise (facultatif)",ru:"Компания (необязательно)",zh:"公司（选填）"},
    "Address":{de:"Adresse",fr:"Adresse",ru:"Адрес",zh:"地址"},
    "City / Postal Code":{de:"Stadt / Postleitzahl",fr:"Ville / code postal",ru:"Город / почтовый индекс",zh:"城市/邮政编码"},
    "Email":{de:"E-Mail",fr:"E-mail",ru:"Электронная почта",zh:"电子邮件"},
    "Phone":{de:"Telefon",fr:"Téléphone",ru:"Телефон",zh:"电话"},
    "Dimensions (L x W x H cm)":{de:"Abmessungen (L x B x H cm)",fr:"Dimensions (L x l x H cm)",ru:"Размеры (Д × Ш × В, см)",zh:"尺寸（长×宽×高，厘米）"},
    "Contents Description":{de:"Inhaltsbeschreibung",fr:"Description du contenu",ru:"Описание содержимого",zh:"内容描述"},
    "Declared Value (USD)":{de:"Deklarierter Wert (USD)",fr:"Valeur déclarée (USD)",ru:"Заявленная стоимость (USD)",zh:"申报价值（美元）"},
    "Service Selection":{de:"Serviceauswahl",fr:"Sélection du service",ru:"Выбор услуги",zh:"服务选择"},
    "Service Type":{de:"Serviceart",fr:"Type de service",ru:"Тип услуги",zh:"服务类型"},
    "Express Shipping":{de:"Expressversand",fr:"Expédition express",ru:"Экспресс-доставка",zh:"特快运输"},
    "Freight / Cargo":{de:"Fracht / Cargo",fr:"Fret / cargaison",ru:"Грузовые перевозки",zh:"货运/货物"},
    "Ocean Freight":{de:"Seefracht",fr:"Fret maritime",ru:"Морские перевозки",zh:"海运"},
    "Air Freight":{de:"Luftfracht",fr:"Fret aérien",ru:"Авиаперевозки",zh:"空运"},
    "Road Freight":{de:"Straßengüterverkehr",fr:"Fret routier",ru:"Автомобильные перевозки",zh:"公路货运"},
    "Delivery Speed":{de:"Liefergeschwindigkeit",fr:"Vitesse de livraison",ru:"Скорость доставки",zh:"配送速度"},
    "Standard (2-5 days)":{de:"Standard (2–5 Tage)",fr:"Standard (2 à 5 jours)",ru:"Стандартная (2–5 дней)",zh:"标准（2–5 天）"},
    "Express (1-2 days)":{de:"Express (1–2 Tage)",fr:"Express (1 à 2 jours)",ru:"Экспресс (1–2 дня)",zh:"特快（1–2 天）"},
    "Overnight (next day)":{de:"Über Nacht (am nächsten Tag)",fr:"Express nuit (le lendemain)",ru:"На следующий день",zh:"隔夜（次日送达）"},
    "Submit Shipment Request":{de:"Sendungsanfrage senden",fr:"Envoyer la demande d’expédition",ru:"Отправить запрос на отправку",zh:"提交货件申请"},
    "ESTIMATE ONLY — NOT AN INVOICE OR BOOKING":{de:"NUR SCHÄTZUNG – KEINE RECHNUNG ODER BUCHUNG",fr:"ESTIMATION UNIQUEMENT — NI FACTURE NI RÉSERVATION",ru:"ТОЛЬКО ОЦЕНКА — НЕ СЧЁТ И НЕ БРОНИРОВАНИЕ",zh:"仅供估算——非发票或预订"},
    "ESTIMATE ONLY — This document is for planning purposes. It is not a booking confirmation, tax invoice or payment request.":{de:"NUR SCHÄTZUNG – Dieses Dokument dient der Planung. Es ist weder eine Buchungsbestätigung noch eine Steuerrechnung oder Zahlungsaufforderung.",fr:"ESTIMATION UNIQUEMENT — Ce document est fourni à des fins de planification. Il ne constitue ni une confirmation de réservation, ni une facture fiscale, ni une demande de paiement.",ru:"ТОЛЬКО ОЦЕНКА — этот документ предназначен для планирования. Он не является подтверждением бронирования, налоговым счётом или требованием об оплате.",zh:"仅供估算——本文件用于规划，不构成预订确认、税务发票或付款请求。"},
    "Print Estimate":{de:"Schätzung drucken",fr:"Imprimer l’estimation",ru:"Распечатать расчёт",zh:"打印估算"},
    "Download Estimate PDF":{de:"Schätzung als PDF herunterladen",fr:"Télécharger l’estimation en PDF",ru:"Скачать расчёт в PDF",zh:"下载估算 PDF"},
    "Request a":{de:"Anfordern:",fr:"Demander un",ru:"Запросить",zh:"申请"},
    "Return Label":{de:"Rücksendeetikett",fr:"Étiquette de retour",ru:"Этикетка для возврата",zh:"退货标签"},
    "Submit your return-label request for review. A label is not issued automatically.":{de:"Senden Sie Ihre Anfrage für ein Rücksendeetikett zur Prüfung. Ein Etikett wird nicht automatisch ausgestellt.",fr:"Soumettez votre demande d’étiquette de retour pour examen. L’étiquette n’est pas délivrée automatiquement.",ru:"Отправьте запрос на возвратную этикетку для рассмотрения. Этикетка не выдаётся автоматически.",zh:"提交退货标签申请以供审核。系统不会自动签发标签。"},
    "Submitting this form creates a return-label request for review. It does not issue a shipping label or confirm that a return has been approved.":{de:"Mit dem Absenden dieses Formulars wird eine Anfrage für ein Rücksendeetikett zur Prüfung erstellt. Es wird kein Versandetikett ausgestellt und keine Rücksendung genehmigt.",fr:"L’envoi de ce formulaire crée une demande d’étiquette de retour à examiner. Il ne délivre pas d’étiquette d’expédition et ne confirme pas l’approbation du retour.",ru:"Отправка этой формы создаёт запрос на возвратную этикетку для рассмотрения. Она не выдаёт транспортную этикетку и не подтверждает одобрение возврата.",zh:"提交此表单会创建退货标签审核申请，但不会签发运输标签，也不代表退货已获批准。"},
    "Your Name":{de:"Ihr Name",fr:"Votre nom",ru:"Ваше имя",zh:"您的姓名"},
    "Tracking Number":{de:"Sendungsnummer",fr:"Numéro de suivi",ru:"Номер отслеживания",zh:"追踪号码"},
    "Reason for Return":{de:"Rücksendegrund",fr:"Motif du retour",ru:"Причина возврата",zh:"退货原因"},
    "Damaged Item":{de:"Beschädigter Artikel",fr:"Article endommagé",ru:"Повреждённый товар",zh:"物品损坏"},
    "Wrong Item Received":{de:"Falschen Artikel erhalten",fr:"Article reçu incorrect",ru:"Получен неверный товар",zh:"收到错误商品"},
    "No Longer Needed":{de:"Nicht mehr benötigt",fr:"N’est plus nécessaire",ru:"Больше не требуется",zh:"不再需要"},
    "Submit Return Label Request":{de:"Rücksendeetikett anfordern",fr:"Demander une étiquette de retour",ru:"Запросить этикетку для возврата",zh:"提交退货标签申请"},
    "Get an instant estimate for your shipment – no commitment, just fast numbers.":{de:"Erhalten Sie sofort eine unverbindliche Schätzung für Ihre Sendung – schnell und unkompliziert.",fr:"Obtenez instantanément une estimation sans engagement pour votre envoi, rapidement et simplement.",ru:"Получите мгновенную предварительную оценку стоимости отправления — быстро и без обязательств.",zh:"立即获取货件费用估算——快速、简单且无承诺。"},
    "Estimate Your Cost":{de:"Kosten schätzen",fr:"Estimer votre coût",ru:"Рассчитать стоимость",zh:"估算费用"},
    "From Country":{de:"Abgangsland",fr:"Pays de départ",ru:"Страна отправления",zh:"寄件国家"},
    "From City":{de:"Abgangsstadt",fr:"Ville de départ",ru:"Город отправления",zh:"寄件城市"},
    "To Country":{de:"Zielland",fr:"Pays de destination",ru:"Страна назначения",zh:"目的地国家"},
    "To City":{de:"Zielstadt",fr:"Ville de destination",ru:"Город назначения",zh:"目的地城市"},
    "Package Type":{de:"Paketart",fr:"Type de colis",ru:"Тип посылки",zh:"包裹类型"},
    "Document":{de:"Dokument",fr:"Document",ru:"Документ",zh:"文件"},
    "Parcel":{de:"Paket",fr:"Colis",ru:"Посылка",zh:"包裹"},
    "Pallet":{de:"Palette",fr:"Palette",ru:"Палета",zh:"托盘"},
    "Service Level":{de:"Serviceniveau",fr:"Niveau de service",ru:"Уровень услуги",zh:"服务级别"},
    "Express":{de:"Express",fr:"Express",ru:"Экспресс",zh:"特快"},
    "Priority":{de:"Priorität",fr:"Prioritaire",ru:"Приоритет",zh:"优先"},
    "Economy":{de:"Economy",fr:"Économique",ru:"Эконом",zh:"经济"},
    "Calculate Quote":{de:"Angebot berechnen",fr:"Calculer le devis",ru:"Рассчитать стоимость",zh:"计算报价"},
    "Estimated Shipping Cost":{de:"Geschätzte Versandkosten",fr:"Coût d’expédition estimé",ru:"Предварительная стоимость доставки",zh:"预计运输费用"},
    "Display currency":{de:"Anzeigewährung",fr:"Devise d’affichage",ru:"Отображаемая валюта",zh:"显示货币"},
    "Delivery time: --":{de:"Lieferzeit: --",fr:"Délai de livraison : --",ru:"Срок доставки: --",zh:"配送时间：--"},
    "*Rates are estimates. Actual prices may vary based on fuel surcharges and customs fees.":{de:"*Die Preise sind Schätzungen. Die tatsächlichen Kosten können aufgrund von Treibstoffzuschlägen und Zollgebühren abweichen.",fr:"*Les tarifs sont indicatifs. Les prix réels peuvent varier en fonction des suppléments carburant et des frais de douane.",ru:"*Тарифы являются предварительными. Фактическая стоимость может меняться из-за топливных надбавок и таможенных сборов.",zh:"*费率为估算值。实际价格可能因燃油附加费和海关费用而有所不同。"},
    "Phone (Optional)":{de:"Telefon (optional)",fr:"Téléphone (facultatif)",ru:"Телефон (необязательно)",zh:"电话（选填）"},
    "Additional Details (Optional)":{de:"Weitere Angaben (optional)",fr:"Détails supplémentaires (facultatif)",ru:"Дополнительные сведения (необязательно)",zh:"补充信息（选填）"},
    "Send Exact Quote Request":{de:"Verbindliche Angebotsanfrage senden",fr:"Envoyer une demande de devis détaillée",ru:"Отправить запрос на точный расчёт",zh:"发送详细报价申请"},
    "Why use our quote tool?":{de:"Warum unser Angebotswerkzeug nutzen?",fr:"Pourquoi utiliser notre outil de devis ?",ru:"Почему стоит воспользоваться нашим калькулятором?",zh:"为什么使用我们的报价工具？"},
    "Ship Now":{de:"Jetzt versenden",fr:"Expédier maintenant",ru:"Отправить сейчас",zh:"立即寄件"},
    "Talk to Our Team":{de:"Sprechen Sie mit unserem Team",fr:"Parlez à notre équipe",ru:"Свяжитесь с нашей командой",zh:"与我们的团队沟通"},
    "For All Shippers":{de:"Für alle Versender",fr:"Pour tous les expéditeurs",ru:"Для всех отправителей",zh:"面向所有寄件人"},
    "Document & Parcel Shipping":{de:"Dokumenten- und Paketversand",fr:"Expédition de documents et de colis",ru:"Доставка документов и посылок",zh:"文件与包裹运输"},
    "Velox Express is a global leader in international express shipping — fast, reliable, and fully trackable. Same-day and next-day options available.":{de:"Velox Express ist ein globaler Anbieter für internationalen Expressversand – schnell, zuverlässig und vollständig nachverfolgbar. Optionen für Zustellung am selben oder nächsten Tag sind verfügbar.",fr:"Velox Express est un acteur mondial de l’expédition express internationale : rapide, fiable et entièrement traçable. Des options de livraison le jour même ou le lendemain sont disponibles.",ru:"Velox Express — глобальный поставщик международной экспресс-доставки: быстро, надёжно и с полным отслеживанием. Доступны варианты доставки в тот же или на следующий день.",zh:"Velox Express 提供全球国际特快运输服务，快速、可靠且全程可追踪，并提供当日和次日送达选项。"},
    "Explore Velox Express":{de:"Velox Express entdecken",fr:"Découvrir Velox Express",ru:"Узнать о Velox Express",zh:"了解 Velox Express"},
    "Business Only":{de:"Nur für Unternehmen",fr:"Réservé aux entreprises",ru:"Только для бизнеса",zh:"仅限企业客户"},
    "Cargo & Freight Shipping":{de:"Fracht- und Gütertransport",fr:"Transport de marchandises et de fret",ru:"Перевозка грузов",zh:"货物与货运运输"},
    "Discover full-service logistics from Velox Global Forwarding — air, ocean, road, and rail freight for businesses of all sizes.":{de:"Entdecken Sie die umfassenden Logistikleistungen von Velox Global Forwarding – Luft-, See-, Straßen- und Schienengüterverkehr für Unternehmen jeder Größe.",fr:"Découvrez les services logistiques complets de Velox Global Forwarding : fret aérien, maritime, routier et ferroviaire pour les entreprises de toutes tailles.",ru:"Ознакомьтесь с комплексными логистическими услугами Velox Global Forwarding: авиа-, морские, автомобильные и железнодорожные перевозки для компаний любого размера.",zh:"了解 Velox Global Forwarding 的综合物流服务，为各种规模的企业提供空运、海运、公路和铁路货运。"},
    "Explore Freight Services":{de:"货运服务详情",fr:"Découvrir les services de fret",ru:"Изучить грузовые услуги",zh:"探索货运服务"},
    "Available":{de:"Verfügbar",fr:"Disponible",ru:"Доступно",zh:"可用"},
    "Velox for Business":{de:"Velox für Unternehmen",fr:"Velox pour les entreprises",ru:"Velox для бизнеса",zh:"Velox 企业服务"},
    "Learn More":{de:"Mehr erfahren",fr:"En savoir plus",ru:"Подробнее",zh:"了解更多"},
    "Our customer support team can help with shipment enquiries and documentation.ation.":{de:"Unser Kundendienstteam unterstützt Sie bei Fragen zu Sendungen und Dokumenten.",fr:"Notre équipe d’assistance peut vous aider pour les demandes concernant les envois et les documents.",ru:"Наша служба поддержки поможет с вопросами об отправлениях и документации.",zh:"我们的客户支持团队可协助处理货件和文件相关咨询。"},
    "Contact Support":{de:"Support kontaktieren",fr:"Contacter l’assistance",ru:"Связаться с поддержкой",zh:"联系支持团队"},
    "Sustainable business begins with low-carbon supply chains. Explore our Velox EcoRoute program for lower-carbon shipping options.":{de:"Nachhaltiges Wirtschaften beginnt mit CO₂-ärmeren Lieferketten. Entdecken Sie unser Velox-EcoRoute-Programm mit emissionsärmeren Versandoptionen.",fr:"Une entreprise durable commence par des chaînes logistiques à faibles émissions de carbone. Découvrez notre programme Velox EcoRoute et ses options d’expédition à empreinte carbone réduite.",ru:"Устойчивый бизнес начинается с низкоуглеродных цепочек поставок. Узнайте о программе Velox EcoRoute и вариантах доставки с меньшим углеродным следом.",zh:"可持续业务始于低碳供应链。了解我们的 Velox EcoRoute 计划及低碳运输选项。"},
    "Our fleet of branded trucks delivers your shipments across borders with speed, safety, and reliability.":{de:"Unsere markierten Lkw transportieren Ihre Sendungen schnell, sicher und zuverlässig über Grenzen hinweg.",fr:"Notre flotte de camions identifiés transporte vos envois au-delà des frontières avec rapidité, sécurité et fiabilité.",ru:"Наши брендированные грузовики перевозят ваши отправления через границы быстро, безопасно и надёжно.",zh:"我们的品牌卡车快速、安全、可靠地将您的货件运送至跨境目的地。"}
  });

  Object.assign(commonText, {
    "VELOX":{de:"VELOX",fr:"VELOX",ru:"VELOX",zh:"VELOX"},
    "CLEAR GUIDANCE &bull; SHIPMENT SUPPORT":{de:"KLARE HINWEISE &bull; SENDUNGSUNTERSTÜTZUNG",fr:"CONSEILS CLAIRS &bull; ASSISTANCE AUX ENVOIS",ru:"ПОНЯТНЫЕ РЕКОМЕНДАЦИИ &bull; ПОДДЕРЖКА ОТПРАВЛЕНИЙ",zh:"清晰指引 &bull; 货件支持"},
    "GLOBAL":{de:"GLOBAL",fr:"MONDIAL",ru:"ГЛОБАЛЬНО",zh:"全球"},
    "OCEAN":{de:"SEE",fr:"MARITIME",ru:"МОРЕ",zh:"海运"},
    "ROAD":{de:"STRASSE",fr:"ROUTE",ru:"АВТО",zh:"公路"},
    "RAIL":{de:"SCHIENE",fr:"RAIL",ru:"ЖЕЛЕЗНАЯ ДОРОГА",zh:"铁路"},
    "Fast and reliable air cargo services for time-sensitive shipments. Priority handling options and shipment status updates where available.":{de:"Schnelle und zuverlässige Luftfracht für zeitkritische Sendungen. Optionen für priorisierte Bearbeitung und verfügbare Sendungsstatusmeldungen.",fr:"Des services de fret aérien rapides et fiables pour les envois urgents. Options de traitement prioritaire et mises à jour de statut lorsqu’elles sont disponibles.",ru:"Быстрые и надёжные авиаперевозки для срочных отправлений. Возможна приоритетная обработка и предоставление доступных обновлений статуса.",zh:"为时效性货件提供快速可靠的空运服务。可选择优先处理，并在有信息时提供货件状态更新。"},
    "Cost-effective ocean freight solutions for large volumes. FCL, LCL, and breakbulk services worldwide.":{de:"Kosteneffiziente Seefrachtlösungen für große Volumen. Weltweite FCL-, LCL- und Stückgutdienste.",fr:"Des solutions de fret maritime économiques pour les volumes importants. Services FCL, LCL et marchandises conventionnelles dans le monde entier.",ru:"Экономичные решения для морских перевозок крупных партий. Услуги FCL, LCL и генеральных грузов по всему миру.",zh:"为大批量货物提供经济高效的海运方案，覆盖全球整箱、拼箱和散杂货服务。"},
    "Overland freight services across Europe, North America, and Asia. FTL and LTL options available.":{de:"Straßengüterverkehr in Europa, Nordamerika und Asien. Optionen für Komplett- und Teilladungen verfügbar.",fr:"Services de fret terrestre en Europe, en Amérique du Nord et en Asie. Options de chargement complet et partiel disponibles.",ru:"Автомобильные грузоперевозки по Европе, Северной Америке и Азии. Доступны полные и сборные загрузки.",zh:"覆盖欧洲、北美和亚洲的陆路货运服务，提供整车和零担选项。"},
    "Sustainable rail freight solutions for heavy cargo. Landbridge routes connecting continents efficiently.":{de:"Nachhaltige Schienengüterverkehrslösungen für schwere Fracht. Landbrückenrouten verbinden Kontinente effizient.",fr:"Des solutions durables de fret ferroviaire pour les marchandises lourdes. Des itinéraires terrestres relient efficacement les continents.",ru:"Устойчивые железнодорожные решения для тяжёлых грузов. Наземные маршруты эффективно соединяют континенты.",zh:"为重型货物提供可持续铁路货运方案，通过陆桥路线高效连接各大洲。"},
    "Inventory Management":{de:"Bestandsverwaltung",fr:"Gestion des stocks",ru:"Управление запасами",zh:"库存管理"},
    "Inventory visibility and stock-reporting requirements can be discussed as part of a logistics enquiry.":{de:"Anforderungen an Bestandsübersicht und Lagerberichte können im Rahmen einer Logistikanfrage besprochen werden.",fr:"Les besoins en matière de visibilité des stocks et de rapports d’inventaire peuvent être abordés dans le cadre d’une demande logistique.",ru:"Требования к видимости запасов и отчётности по складу можно обсудить в рамках логистического запроса.",zh:"库存可视性和库存报告需求可作为物流咨询的一部分进行讨论。"},
    "Last-mile delivery planning and shipment status updates, subject to route and service availability.":{de:"Planung der Zustellung auf der letzten Meile und Sendungsstatusmeldungen, vorbehaltlich der Verfügbarkeit von Route und Service.",fr:"Planification de la livraison du dernier kilomètre et mises à jour du statut des envois, sous réserve de la disponibilité de l’itinéraire et du service.",ru:"Планирование доставки последней мили и обновления статуса отправлений с учётом доступности маршрута и услуги.",zh:"最后一公里配送规划和货件状态更新，具体取决于路线和服务可用性。"},
    "Supply Chain Analytics":{de:"Lieferkettenanalyse",fr:"Analyse de la chaîne logistique",ru:"Аналитика цепочки поставок",zh:"供应链分析"},
    "Data-driven insights and analytics to optimize your supply chain, reduce costs, and improve performance.":{de:"Datengestützte Erkenntnisse und Analysen zur Optimierung Ihrer Lieferkette, Kostensenkung und Leistungssteigerung.",fr:"Des analyses fondées sur les données pour optimiser votre chaîne logistique, réduire les coûts et améliorer les performances.",ru:"Аналитика на основе данных для оптимизации цепочки поставок, снижения затрат и повышения эффективности.",zh:"通过数据洞察和分析优化供应链、降低成本并提升绩效。"},
    "Stay Informed":{de:"Bleiben Sie informiert",fr:"Restez informé",ru:"Будьте в курсе",zh:"获取最新信息"},
    "Navigating Latest Tariff Developments":{de:"Aktuelle Entwicklungen bei Zöllen verstehen",fr:"Comprendre les dernières évolutions tarifaires",ru:"Последние изменения тарифов и пошлин",zh:"了解最新关税动态"},
    "Global trade is becoming increasingly complex. At Velox, we are committed to helping you navigate changes in customs, duties, and trade regulations with confidence.":{de:"Der Welthandel wird zunehmend komplex. Velox unterstützt Sie dabei, Änderungen bei Zoll, Abgaben und Handelsvorschriften sicher zu verstehen.",fr:"Le commerce mondial devient de plus en plus complexe. Velox s’engage à vous aider à comprendre en toute confiance les évolutions des douanes, des droits et des réglementations commerciales.",ru:"Мировая торговля становится всё сложнее. Velox помогает уверенно ориентироваться в изменениях таможенных правил, пошлин и торгового регулирования.",zh:"全球贸易日益复杂。Velox 致力于帮助您从容应对海关、关税和贸易法规的变化。"},
    "Get Expert Advice":{de:"Fachkundige Beratung erhalten",fr:"Obtenir des conseils d’experts",ru:"Получить консультацию эксперта",zh:"获取专业建议"},
    "Velox Newsroom":{de:"Velox Newsroom",fr:"Salle de presse Velox",ru:"Новости Velox",zh:"Velox 新闻中心"},
    "The latest from":{de:"Aktuelles von",fr:"Les dernières nouvelles de",ru:"Последние новости от",zh:"最新动态来自"},
    "Velox.":{de:"Velox.",fr:"Velox.",ru:"Velox.",zh:"Velox。"},
    "Shipping guidance, customs information and important service announcements in one place.":{de:"Versandhinweise, Zollinformationen und wichtige Serviceankündigungen an einem Ort.",fr:"Conseils d’expédition, informations douanières et annonces importantes sur les services réunis au même endroit.",ru:"Рекомендации по отправке, таможенная информация и важные объявления об услугах в одном месте.",zh:"在一个地方获取运输指南、海关信息和重要服务公告。"},
    "View All News":{de:"Alle Nachrichten ansehen",fr:"Voir toutes les actualités",ru:"Посмотреть все новости",zh:"查看全部新闻"},
    "Review packaging, sender details and shipment information before booking.":{de:"Prüfen Sie Verpackung, Absenderdaten und Sendungsinformationen vor der Buchung.",fr:"Vérifiez l’emballage, les coordonnées de l’expéditeur et les informations d’expédition avant de réserver.",ru:"Перед бронированием проверьте упаковку, данные отправителя и сведения об отправлении.",zh:"预订前请检查包装、寄件人信息和货件详情。"},
    "Customs & Documentation":{de:"Zoll und Dokumentation",fr:"Douanes et documentation",ru:"Таможня и документация",zh:"海关与文件"},
    "What":{de:"Wofür",fr:"Ce que nous",ru:"Что",zh:"我们"},
    "Stand For":{de:"stehen",fr:"représentons",ru:"отстаиваем",zh:"所代表的价值"},
    "We focus on clear communication, careful shipment handling and dependable logistics coordination.":{de:"Wir konzentrieren uns auf klare Kommunikation, sorgfältige Sendungsabwicklung und zuverlässige Logistikkoordination.",fr:"Nous privilégions une communication claire, un traitement attentif des envois et une coordination logistique fiable.",ru:"Мы уделяем особое внимание понятной коммуникации, бережной обработке отправлений и надёжной координации логистики.",zh:"我们注重清晰沟通、谨慎处理货件和可靠的物流协调。"},
    "Our customers are at the heart of everything we do. We listen, we adapt, and we go the extra mile to exceed expectations.":{de:"Unsere Kunden stehen im Mittelpunkt unseres Handelns. Wir hören zu, passen uns an und setzen uns besonders dafür ein, Erwartungen zu übertreffen.",fr:"Nos clients sont au cœur de tout ce que nous faisons. Nous écoutons, nous nous adaptons et faisons le maximum pour dépasser les attentes.",ru:"Наши клиенты — в центре всего, что мы делаем. Мы прислушиваемся, адаптируемся и прилагаем дополнительные усилия, чтобы превзойти ожидания.",zh:"客户是我们一切工作的核心。我们倾听、调整，并尽最大努力超越客户期望。"},
    "We're committed to building low-carbon supply chains and reducing our environmental impact through responsible practices.":{de:"Wir setzen uns für CO₂-ärmere Lieferketten und die Verringerung unserer Umweltbelastung durch verantwortungsbewusstes Handeln ein.",fr:"Nous nous engageons à développer des chaînes logistiques à faibles émissions et à réduire notre impact environnemental grâce à des pratiques responsables.",ru:"Мы стремимся создавать низкоуглеродные цепочки поставок и снижать воздействие на окружающую среду за счёт ответственных практик.",zh:"我们致力于建设低碳供应链，并通过负责任的实践减少对环境的影响。"},
    "VELOX BY THE NUMBERS":{de:"VELOX IN ZAHLEN",fr:"VELOX EN CHIFFRES",ru:"VELOX В ЦИФРАХ",zh:"VELOX 数据概览"},
    "Impact":{de:"Wirkung",fr:"Impact",ru:"Влияние",zh:"影响"},
    "in Numbers":{de:"in Zahlen",fr:"en chiffres",ru:"в цифрах",zh:"数据"},
    "Years in Business":{de:"Jahre im Geschäft",fr:"Années d’activité",ru:"Лет в бизнесе",zh:"经营年限"},
    "INTERNATIONAL":{de:"INTERNATIONAL",fr:"INTERNATIONAL",ru:"МЕЖДУНАРОДНЫЕ",zh:"国际"},
    "Trade Routes":{de:"Handelsrouten",fr:"Routes commerciales",ru:"Торговые маршруты",zh:"贸易路线"},
    "On-Time Delivery":{de:"Pünktliche Zustellung",fr:"Livraison à l’heure",ru:"Доставка в срок",zh:"准时交付"},
    "HOW WE WORK":{de:"SO ARBEITEN WIR",fr:"NOTRE FAÇON DE TRAVAILLER",ru:"КАК МЫ РАБОТАЕМ",zh:"我们的工作方式"},
    "Commitment":{de:"Engagement",fr:"Engagement",ru:"Обязательства",zh:"承诺"},
    "A clear, customer-focused approach to every shipment enquiry.":{de:"Ein klarer, kundenorientierter Ansatz bei jeder Sendungsanfrage.",fr:"Une approche claire et centrée sur le client pour chaque demande d’expédition.",ru:"Понятный подход с ориентацией на клиента к каждому запросу об отправлении.",zh:"以清晰、以客户为中心的方式处理每项货件咨询。"},
    "Clear Communication":{de:"Klare Kommunikation",fr:"Communication claire",ru:"Понятная коммуникация",zh:"清晰沟通"},
    "Practical information and straightforward guidance throughout the customer journey.":{de:"Praktische Informationen und verständliche Hinweise während der gesamten Kundenreise.",fr:"Des informations pratiques et des conseils simples tout au long du parcours client.",ru:"Практическая информация и понятные рекомендации на каждом этапе взаимодействия с клиентом.",zh:"在客户旅程的每个阶段提供实用信息和清晰指导。"},
    "Shipment Coordination":{de:"Sendungskoordination",fr:"Coordination des envois",ru:"Координация отправлений",zh:"货件协调"},
    "Service options and routing reviewed according to shipment requirements.":{de:"Serviceoptionen und Routen werden entsprechend den Anforderungen der Sendung geprüft.",fr:"Les options de service et les itinéraires sont étudiés en fonction des besoins de l’envoi.",ru:"Варианты услуг и маршруты рассматриваются с учётом требований отправления.",zh:"根据货件需求审核服务选项和路线。"},
    "A support team available to help with shipment questions and documentation.":{de:"Ein Support-Team unterstützt Sie bei Fragen zu Sendungen und Dokumenten.",fr:"Une équipe d’assistance est disponible pour répondre aux questions sur les envois et les documents.",ru:"Служба поддержки готова помочь с вопросами об отправлениях и документации.",zh:"支持团队可协助解答货件和文件相关问题。"},
    "Service Transparency":{de:"Service-Transparenz",fr:"Transparence des services",ru:"Прозрачность услуг",zh:"服务透明度"},
    "Clear updates about available services, requirements and next steps.":{de:"Klare Informationen zu verfügbaren Dienstleistungen, Anforderungen und nächsten Schritten.",fr:"Des informations claires sur les services disponibles, les exigences et les prochaines étapes.",ru:"Понятные обновления о доступных услугах, требованиях и дальнейших действиях.",zh:"清晰说明可用服务、要求和后续步骤。"},
    "Let's Make Your Next Move Together":{de:"Lassen Sie uns Ihren nächsten Schritt gemeinsam gestalten",fr:"Préparons ensemble votre prochaine expédition",ru:"Давайте вместе подготовим вашу следующую отправку",zh:"让我们携手开启您的下一步"},
    "Whether you're shipping a single document or a full cargo, we have the expertise and network to get it there safely and on time.":{de:"Ob Sie ein einzelnes Dokument oder eine komplette Fracht versenden – wir verfügen über das Fachwissen und das Netzwerk, um die Sendung sicher und pünktlich ans Ziel zu bringen.",fr:"Que vous expédiiez un seul document ou une cargaison complète, nous disposons de l’expertise et du réseau nécessaires pour l’acheminer en toute sécurité et dans les délais.",ru:"Отправляете ли вы один документ или целый груз, у нас есть опыт и сеть, чтобы доставить его безопасно и вовремя.",zh:"无论您寄送单份文件还是整批货物，我们都具备专业能力和网络，确保安全准时送达。"},
    "Velox Logistics Headquarters & Shared Warehousing Facilities":{de:"Hauptsitz und gemeinsam genutzte Lageranlagen von Velox Logistics",fr:"Siège social et installations d’entreposage partagées de Velox Logistics",ru:"Штаб-квартира и общие складские объекты Velox Logistics",zh:"Velox Logistics 总部及共享仓储设施"},
    "English":{de:"Englisch",fr:"Anglais",ru:"Английский",zh:"英语"},
    "Русский":{de:"Russisch",fr:"Russe",ru:"Русский",zh:"俄语"},
    "Deutsch":{de:"Deutsch",fr:"Allemand",ru:"Немецкий",zh:"德语"},
    "Français":{de:"Französisch",fr:"Français",ru:"Французский",zh:"法语"},
    "Start Shipping":{de:"Versand starten",fr:"Commencer l’expédition",ru:"Начать отправку",zh:"开始寄件"},
    "Learn More →":{de:"Mehr erfahren →",fr:"En savoir plus →",ru:"Подробнее →",zh:"了解更多 →"},
    "Velox Express":{de:"Velox Express",fr:"Velox Express",ru:"Velox Express",zh:"Velox Express"},
    "Express parcel and document shipping options, subject to route and service availability. Ask our team about available services for your origin, destination, and shipment.":{de:"Expressversand für Pakete und Dokumente, abhängig von Route und Serviceverfügbarkeit. Fragen Sie unser Team nach verfügbaren Leistungen für Abgangsort, Zielort und Sendung.",fr:"Options d’expédition express de colis et de documents, sous réserve de la disponibilité de l’itinéraire et du service. Contactez notre équipe pour connaître les services disponibles selon l’origine, la destination et l’envoi.",ru:"Варианты экспресс-доставки посылок и документов при наличии маршрута и услуги. Уточните у нашей команды доступные услуги для вашего пункта отправления, назначения и отправления.",zh:"提供包裹和文件特快运输选项，具体取决于路线和服务可用性。请向我们的团队咨询适用于起运地、目的地和货件的服务。"},
    "Velox Global Forwarding":{de:"Velox Global Forwarding",fr:"Velox Global Forwarding",ru:"Velox Global Forwarding",zh:"Velox Global Forwarding"},
    "Business-only shipping and logistics service options. Ask about freight options for your cargo, route, and destination.":{de:"Nur für Unternehmen verfügbare Versand- und Logistikleistungen. Fragen Sie nach Frachtoptionen für Ihre Waren, Route und Zielregion.",fr:"Options de transport et de logistique réservées aux entreprises. Renseignez-vous sur les solutions de fret adaptées à votre cargaison, votre itinéraire et votre destination.",ru:"Варианты транспортных и логистических услуг только для бизнеса. Уточните варианты перевозки для вашего груза, маршрута и пункта назначения.",zh:"仅面向企业的运输和物流服务选项。请咨询适合您货物、路线和目的地的货运方案。"},
    "6300 Etzel Ave":{de:"6300 Etzel Ave",fr:"6300 Etzel Ave",ru:"6300 Etzel Ave",zh:"6300 Etzel Ave"},
    "Saint Louis, MO 63133":{de:"Saint Louis, MO 63133",fr:"Saint Louis, MO 63133",ru:"Сент-Луис, MO 63133",zh:"美国密苏里州圣路易斯 63133"},
    "Liverpool, United Kingdom":{de:"Liverpool, Vereinigtes Königreich",fr:"Liverpool, Royaume-Uni",ru:"Ливерпуль, Великобритания",zh:"英国利物浦"},
    "Moscow, Russia":{de:"Moskau, Russland",fr:"Moscou, Russie",ru:"Москва, Россия",zh:"俄罗斯莫斯科"},
    "Frankfurt, Germany":{de:"Frankfurt, Deutschland",fr:"Francfort, Allemagne",ru:"Франкфурт, Германия",zh:"德国法兰克福"},
    "Beijing, China":{de:"Peking, China",fr:"Pékin, Chine",ru:"Пекин, Китай",zh:"中国北京"}
  });

  Object.assign(commonText, {
    "Understand invoices, item descriptions and documents commonly needed for cross-border shipping.":{de:"Verstehen Sie Rechnungen, Warenbeschreibungen und häufig benötigte Dokumente für den grenzüberschreitenden Versand.",fr:"Comprenez les factures, les descriptions des articles et les documents couramment nécessaires aux expéditions transfrontalières.",ru:"Разберитесь в счетах, описаниях товаров и документах, которые обычно требуются для трансграничных перевозок.",zh:"了解跨境运输常用的发票、物品描述和文件要求。"},
    "Find official Velox notices and service information as updates are published.":{de:"Hier finden Sie offizielle Mitteilungen und Serviceinformationen von Velox, sobald Aktualisierungen veröffentlicht werden.",fr:"Retrouvez les avis officiels de Velox et les informations sur les services au fur et à mesure de leur publication.",ru:"Здесь публикуются официальные уведомления Velox и информация об услугах по мере обновления.",zh:"查看 Velox 发布的官方通知和服务信息。"},
    "Important service notices will be verified before publication.":{de:"Wichtige Servicehinweise werden vor der Veröffentlichung überprüft.",fr:"Les avis importants sur les services sont vérifiés avant publication.",ru:"Важные уведомления об услугах проверяются перед публикацией.",zh:"重要服务通知将在发布前核实。"},
    "A clearer way to manage":{de:"Eine klarere Möglichkeit zur Verwaltung",fr:"Une façon plus claire de gérer",ru:"Более понятный способ управления",zh:"更清晰的管理方式"},
    "We focus on practical planning, accurate shipment information, and accessible support.":{de:"Wir konzentrieren uns auf praktische Planung, genaue Sendungsinformationen und gut erreichbaren Support.",fr:"Nous privilégions une planification pratique, des informations d’expédition exactes et une assistance accessible.",ru:"Мы уделяем внимание практическому планированию, точной информации об отправлениях и доступной поддержке.",zh:"我们注重实用规划、准确的货件信息和便捷的支持服务。"},
    "Share the origin, destination, cargo type, and handling requirements so service availability can be confirmed before booking.":{de:"Teilen Sie Abgangsort, Zielort, Frachtart und Handhabungsanforderungen mit, damit die Serviceverfügbarkeit vor der Buchung bestätigt werden kann.",fr:"Indiquez l’origine, la destination, le type de cargaison et les exigences de manutention afin que la disponibilité du service puisse être confirmée avant la réservation.",ru:"Укажите пункт отправления, назначения, тип груза и требования к обработке, чтобы доступность услуги можно было подтвердить до бронирования.",zh:"请提供起运地、目的地、货物类型和操作要求，以便在预订前确认服务是否可用。"},
    "Route planning":{de:"Routenplanung",fr:"Planification des itinéraires",ru:"Планирование маршрутов",zh:"路线规划"},
    "Confirm the service before booking":{de:"Service vor der Buchung bestätigen",fr:"Confirmer le service avant la réservation",ru:"Подтвердите услугу до бронирования",zh:"预订前确认服务"},
    "Accurate item descriptions, declared values, and destination-specific paperwork help prepare cross-border shipments.":{de:"Genaue Warenbeschreibungen, deklarierte Werte und zielortspezifische Unterlagen erleichtern die Vorbereitung grenzüberschreitender Sendungen.",fr:"Des descriptions précises des articles, des valeurs déclarées et des documents propres à la destination facilitent la préparation des envois transfrontaliers.",ru:"Точные описания товаров, заявленная стоимость и документы для страны назначения помогают подготовить трансграничные отправления.",zh:"准确的物品描述、申报价值和目的地特定文件有助于准备跨境货件。"},
    "Prepare the shipment information":{de:"Sendungsinformationen vorbereiten",fr:"Préparer les informations d’expédition",ru:"Подготовьте сведения об отправлении",zh:"准备货件信息"},
    "For questions about a shipment or the documents it needs, contact the support team using the published support email address.":{de:"Bei Fragen zu einer Sendung oder den erforderlichen Dokumenten wenden Sie sich über die veröffentlichte Support-E-Mail-Adresse an unser Team.",fr:"Pour toute question concernant un envoi ou les documents requis, contactez l’équipe d’assistance à l’adresse e-mail publiée.",ru:"По вопросам отправления или необходимых документов свяжитесь со службой поддержки по опубликованному адресу электронной почты.",zh:"如对货件或所需文件有疑问，请使用公布的支持邮箱联系支持团队。"},
    "Get help with your enquiry":{de:"Hilfe zu Ihrer Anfrage erhalten",fr:"Obtenir de l’aide pour votre demande",ru:"Получить помощь по запросу",zh:"获取咨询帮助"},
    "Quick Tools":{de:"Schnellwerkzeuge",fr:"Outils rapides",ru:"Быстрые инструменты",zh:"快捷工具"},
    "Send":{de:"Senden",fr:"Envoyer",ru:"Отправить",zh:"发送"},
    "CONTACT US":{de:"KONTAKT",fr:"CONTACTEZ-NOUS",ru:"СВЯЗАТЬСЯ С НАМИ",zh:"联系我们"},
    "READY TO SHIP?":{de:"BEREIT ZUM VERSAND?",fr:"PRÊT À EXPÉDIER ?",ru:"ГОТОВЫ К ОТПРАВКЕ?",zh:"准备好寄件了吗？"},
    "Packaging & Supplies":{de:"Verpackung und Versandmaterial",fr:"Emballages et fournitures",ru:"Упаковка и материалы",zh:"包装与用品"},
    "Feedback":{de:"Feedback",fr:"Commentaires",ru:"Отзывы",zh:"反馈"},
    "Velox Logistics · Global Forwarding":{de:"Velox Logistics · Globale Spedition",fr:"Velox Logistics · Transport international",ru:"Velox Logistics · Международные грузоперевозки",zh:"Velox Logistics · 全球货运代理"},
    "Velox Logistics · Logistics Solutions":{de:"Velox Logistics · Logistiklösungen",fr:"Velox Logistics · Solutions logistiques",ru:"Velox Logistics · Логистические решения",zh:"Velox Logistics · 物流解决方案"},
    "Velox Logistics · Newsroom":{de:"Velox Logistics · Nachrichten",fr:"Velox Logistics · Actualités",ru:"Velox Logistics · Новости",zh:"Velox Logistics · 新闻中心"},
    "Velox Logistics · Website information":{de:"Velox Logistics · Website-Informationen",fr:"Velox Logistics · Informations sur le site",ru:"Velox Logistics · Информация о сайте",zh:"Velox Logistics · 网站信息"},
    "Privacy":{de:"Datenschutz",fr:"Confidentialité",ru:"Конфиденциальность",zh:"隐私"},
    "Terms":{de:"Bedingungen",fr:"Conditions",ru:"Условия",zh:"条款"},
    "Accessibility":{de:"Barrierefreiheit",fr:"Accessibilité",ru:"Доступность",zh:"无障碍"},
    "Official Service Announcements":{de:"Offizielle Serviceankündigungen",fr:"Annonces officielles sur les services",ru:"Официальные объявления об услугах",zh:"官方服务公告"},
    "Velox service notices, holiday schedules and disruption information will be published here after review. Contact our team if you need confirmation about a specific shipment.":{de:"Velox-Servicehinweise, Feiertagspläne und Informationen zu Störungen werden hier nach Prüfung veröffentlicht. Wenden Sie sich an unser Team, wenn Sie eine Bestätigung zu einer bestimmten Sendung benötigen.",fr:"Les avis de service Velox, les horaires des jours fériés et les informations sur les perturbations seront publiés ici après vérification. Contactez notre équipe si vous avez besoin d’une confirmation concernant un envoi précis.",ru:"Уведомления Velox об услугах, праздничные графики и информация о сбоях будут публиковаться здесь после проверки. Свяжитесь с нашей командой, если вам нужно подтверждение по конкретному отправлению.",zh:"Velox 服务通知、节假日安排和中断信息将在审核后发布于此。如需确认特定货件信息，请联系我们的团队。"},
    "Industry news & market coverage":{de:"Отраслевые новости и обзор рынка",fr:"Actualités du secteur et couverture des marchés",ru:"Новости отрасли и обзор рынка",zh:"行业新闻与市场报道"},
    "Explore reporting from established business and maritime publishers. Each link opens the publisher’s website, where its latest articles and updates are maintained.":{de:"Lesen Sie Berichte etablierter Wirtschafts- und Schifffahrtspublikationen. Jeder Link führt zur Website des Herausgebers, auf der aktuelle Artikel und Meldungen bereitgestellt werden.",fr:"Consultez les articles de publications reconnues dans les domaines des affaires et du maritime. Chaque lien ouvre le site de l’éditeur, où sont publiés ses derniers articles et mises à jour.",ru:"Читайте материалы авторитетных деловых и морских изданий. Каждая ссылка открывает сайт издателя с последними статьями и обновлениями.",zh:"阅读知名商业和海事出版机构的报道。每个链接都会打开出版方网站，查看其最新文章和更新。"},
    "Business & markets":{de:"Wirtschaft und Märkte",fr:"Économie et marchés",ru:"Бизнес и рынки",zh:"商业与市场"},
    "Create Your Velox Account":{de:"Erstellen Sie Ihr Velox-Konto",fr:"Créez votre compte Velox",ru:"Создайте аккаунт Velox",zh:"创建您的 Velox 账户"},
    "Contact our team to ask about customer account access. Online registration is not currently available.":{de:"Kontaktieren Sie unser Team, um den Zugang zu einem Kundenkonto zu erfragen. Die Online-Registrierung ist derzeit nicht verfügbar.",fr:"Contactez notre équipe pour vous renseigner sur l’accès au compte client. L’inscription en ligne n’est actuellement pas disponible.",ru:"Свяжитесь с нашей командой, чтобы узнать о доступе к клиентскому аккаунту. Онлайн-регистрация пока недоступна.",zh:"请联系我们的团队咨询客户账户访问事宜。目前暂不提供在线注册。"},
    "Online account registration is not available yet.":{de:"Die Online-Kontoregistrierung ist noch nicht verfügbar.",fr:"L’inscription en ligne au compte n’est pas encore disponible.",ru:"Онлайн-регистрация аккаунта пока недоступна.",zh:"在线账户注册功能尚未开放。"},
    "Please do not enter passwords or sensitive account information on this page. No account will be created here.":{de:"Geben Sie auf dieser Seite keine Passwörter oder vertraulichen Kontoinformationen ein. Hier wird kein Konto erstellt.",fr:"Veuillez ne pas saisir de mot de passe ni d’informations sensibles sur votre compte sur cette page. Aucun compte ne sera créé ici.",ru:"Не вводите на этой странице пароли или конфиденциальные данные аккаунта. Аккаунт здесь создан не будет.",zh:"请勿在此页面输入密码或敏感账户信息。此处不会创建账户。"},
    "Customer portal access is not currently available online.":{de:"Der Zugang zum Kundenportal ist derzeit online nicht verfügbar.",fr:"L’accès au portail client n’est actuellement pas disponible en ligne.",ru:"Доступ к клиентскому порталу пока недоступен онлайн.",zh:"目前无法在线访问客户门户。"},
    "Customer account registration and portal features are not currently available online.":{de:"Die Registrierung von Kundenkonten und die Portal-Funktionen sind derzeit online nicht verfügbar.",fr:"L’inscription au compte client et les fonctions du portail ne sont actuellement pas disponibles en ligne.",ru:"Регистрация клиентских аккаунтов и функции портала пока недоступны онлайн.",zh:"目前无法在线注册客户账户或使用门户功能。"},
    "Contact our support team for assistance with account enquiries.":{de:"Wenden Sie sich bei Fragen zum Konto an unser Support-Team.",fr:"Contactez notre équipe d’assistance pour toute question concernant votre compte.",ru:"По вопросам аккаунта обратитесь в нашу службу поддержки.",zh:"如有账户相关问题，请联系我们的支持团队。"},
    "For account enquiries, contact":{de:"Bei Fragen zum Konto kontaktieren Sie",fr:"Pour toute question concernant votre compte, contactez",ru:"По вопросам аккаунта обратитесь:",zh:"如有账户咨询，请联系"},
    "Customer portal access is not active yet.":{de:"Der Zugang zum Kundenportal ist noch nicht aktiviert.",fr:"L’accès au portail client n’est pas encore actif.",ru:"Доступ к клиентскому порталу пока не активен.",zh:"客户门户访问功能尚未启用。"},
    "Online sign-in is not available. Do not enter your password on this page.":{de:"Die Online-Anmeldung ist nicht verfügbar. Geben Sie Ihr Passwort nicht auf dieser Seite ein.",fr:"La connexion en ligne n’est pas disponible. Ne saisissez pas votre mot de passe sur cette page.",ru:"Онлайн-вход недоступен. Не вводите пароль на этой странице.",zh:"在线登录功能尚不可用。请勿在此页面输入密码。"},
    "Account registration is also not available online at this time.":{de:"Auch die Kontoregistrierung ist derzeit online nicht verfügbar.",fr:"L’inscription au compte n’est pas non plus disponible en ligne pour le moment.",ru:"Регистрация аккаунта также пока недоступна онлайн.",zh:"目前也无法在线注册账户。"},
    "About Velox Logistics":{de:"Über Velox Logistics",fr:"À propos de Velox Logistics",ru:"О Velox Logistics",zh:"关于 Velox Logistics"},
    "Velox Logistics Headquarters & Shared Warehousing Facilities":{de:"Hauptsitz und gemeinsam genutzte Lageranlagen von Velox Logistics",fr:"Siège social et installations d’entreposage partagées de Velox Logistics",ru:"Штаб-квартира и общие складские объекты Velox Logistics",zh:"Velox Logistics 总部及共享仓储设施"},
    "Velox Logistics News & Company Updates":{de:"Velox Logistics Nachrichten und Unternehmensmeldungen",fr:"Actualités et informations de Velox Logistics",ru:"Новости и обновления компании Velox Logistics",zh:"Velox Logistics 新闻与公司动态"},
    "Shipping Information":{de:"Versandinformationen",fr:"Informations d’expédition",ru:"Информация об отправке",zh:"运输信息"},
    "Velox Logistics Account Registration":{de:"Kontoregistrierung bei Velox Logistics",fr:"Inscription au compte Velox Logistics",ru:"Регистрация аккаунта Velox Logistics",zh:"Velox Logistics 账户注册"},
    "Velox Logistics Customer Sign In":{de:"Kundenanmeldung bei Velox Logistics",fr:"Connexion client Velox Logistics",ru:"Вход клиента Velox Logistics",zh:"Velox Logistics 客户登录"},
    "Velox Logistics Customer Support":{de:"Kundendienst von Velox Logistics",fr:"Assistance client Velox Logistics",ru:"Служба поддержки Velox Logistics",zh:"Velox Logistics 客户支持"},
    "Velox Logistics Services & Divisions":{de:"Dienstleistungen und Geschäftsbereiche von Velox Logistics",fr:"Services et divisions de Velox Logistics",ru:"Услуги и подразделения Velox Logistics",zh:"Velox Logistics 服务与业务部门"},
    "Freight Services | Velox Logistics":{de:"Frachtdienstleistungen | Velox Logistics",fr:"Services de fret | Velox Logistics",ru:"Грузовые услуги | Velox Logistics",zh:"货运服务 | Velox Logistics"},
    "Logistics Services | Velox Logistics":{de:"Logistikdienstleistungen | Velox Logistics",fr:"Services logistiques | Velox Logistics",ru:"Логистические услуги | Velox Logistics",zh:"物流服务 | Velox Logistics"},
    "Track Your Shipment Online | Velox Logistics":{de:"Sendung online verfolgen | Velox Logistics",fr:"Suivre votre envoi en ligne | Velox Logistics",ru:"Отслеживайте отправление онлайн | Velox Logistics",zh:"在线追踪货件 | Velox Logistics"},
    "Request a Freight & Shipping Quote | Velox Logistics":{de:"Fracht- und Versandangebot anfordern | Velox Logistics",fr:"Demander un devis de fret et d’expédition | Velox Logistics",ru:"Запросить расчёт стоимости перевозки и доставки | Velox Logistics",zh:"申请货运与运输报价 | Velox Logistics"},
    "Shipment Information & Shipping Enquiries | Velox Logistics":{de:"Sendungsinformationen und Versandanfragen | Velox Logistics",fr:"Informations sur les envois et demandes d’expédition | Velox Logistics",ru:"Информация об отправлениях и запросы на доставку | Velox Logistics",zh:"货件信息与运输咨询 | Velox Logistics"},
    "Global Freight Forwarding | Velox Logistics":{de:"Globale Spedition | Velox Logistics",fr:"Transport international de marchandises | Velox Logistics",ru:"Международная экспедиция грузов | Velox Logistics",zh:"全球货运代理 | Velox Logistics"},
    "Logistics Solutions & Coordination | Velox Logistics":{de:"Logistiklösungen und -koordination | Velox Logistics",fr:"Solutions et coordination logistiques | Velox Logistics",ru:"Логистические решения и координация | Velox Logistics",zh:"物流解决方案与协调 | Velox Logistics"},
    "Privacy Policy | Velox Logistics":{de:"Datenschutzerklärung | Velox Logistics",fr:"Politique de confidentialité | Velox Logistics",ru:"Политика конфиденциальности | Velox Logistics",zh:"隐私政策 | Velox Logistics"},
    "Terms of Use | Velox Logistics":{de:"Nutzungsbedingungen | Velox Logistics",fr:"Conditions d’utilisation | Velox Logistics",ru:"Условия использования Velox Logistics",zh:"使用条款 | Velox Logistics"},
    "Accessibility Statement | Velox Logistics":{de:"Erklärung zur Barrierefreiheit | Velox Logistics",fr:"Déclaration d’accessibilité | Velox Logistics",ru:"Заявление о доступности | Velox Logistics",zh:"无障碍声明 | Velox Logistics"},
    "Velox Logistics Customer Portal Access":{de:"Zugang zum Kundenportal von Velox Logistics",fr:"Accès au portail client Velox Logistics",ru:"Доступ к клиентскому порталу Velox Logistics",zh:"Velox Logistics 客户门户访问"},
    "Velox Logistics Return Label Requests":{de:"Anfragen für Rücksendeetiketten | Velox Logistics",fr:"Demandes d’étiquettes de retour | Velox Logistics",ru:"Запросы этикеток для возврата | Velox Logistics",zh:"Velox Logistics 退货标签申请"},
    "Returns Information & Support | Velox Logistics":{de:"Informationen und Unterstützung zu Rücksendungen | Velox Logistics",fr:"Informations et assistance pour les retours | Velox Logistics",ru:"Информация и поддержка по возвратам | Velox Logistics",zh:"退货信息与支持 | Velox Logistics"},
    "Shipment Claims & Returns Support | Velox Logistics":{de:"Unterstützung bei Schadensfällen und Rücksendungen | Velox Logistics",fr:"Assistance pour les réclamations et les retours | Velox Logistics",ru:"Поддержка по претензиям и возвратам | Velox Logistics",zh:"索赔与退货支持 | Velox Logistics"},
    "Careers at Velox Logistics":{de:"Karriere bei Velox Logistics",fr:"Carrières chez Velox Logistics",ru:"Карьера в Velox Logistics",zh:"Velox Logistics 职业发展"},
    "Business Shipping & Freight Solutions | Velox Logistics":{de:"Geschäftlicher Versand und Frachtlösungen | Velox Logistics",fr:"Solutions d’expédition et de fret pour les entreprises | Velox Logistics",ru:"Деловые перевозки и грузовые решения | Velox Logistics",zh:"企业运输与货运解决方案 | Velox Logistics"}
  });

  Object.assign(commonText, {
    "Shipping Cost Estimator | Velox Logistics":{de:"Versandkostenrechner | Velox Logistics",fr:"Estimateur des frais d’expédition | Velox Logistics",ru:"Калькулятор стоимости доставки | Velox Logistics",zh:"运输费用估算器 | Velox Logistics"},
    "Velox Logistics | Global Logistics & Freight Services":{de:"Velox Logistics | Globale Logistik- und Frachtdienste",fr:"Velox Logistics | Services logistiques et de fret mondiaux",ru:"Velox Logistics | Глобальные логистические и грузовые услуги",zh:"Velox Logistics | 全球物流与货运服务"},
    "About Velox Logistics | Our Company":{de:"Über Velox Logistics | Unser Unternehmen",fr:"À propos de Velox Logistics | Notre entreprise",ru:"О Velox Logistics | Наша компания",zh:"关于 Velox Logistics | 公司介绍"},
    "Velox Logistics Headquarters & Shared Warehousing Facilities":{de:"Hauptsitz und gemeinsam genutzte Lageranlagen von Velox Logistics",fr:"Siège social et installations d’entreposage partagées de Velox Logistics",ru:"Штаб-квартира и общие складские объекты Velox Logistics",zh:"Velox Logistics 总部及共享仓储设施"},
    "Velox Logistics Services & Divisions":{de:"Dienstleistungen und Geschäftsbereiche von Velox Logistics",fr:"Services et divisions de Velox Logistics",ru:"Услуги и подразделения Velox Logistics",zh:"Velox Logistics 服务与业务部门"},
    "Velox Logistics Customer Portal Access":{de:"Zugang zum Kundenportal von Velox Logistics",fr:"Accès au portail client Velox Logistics",ru:"Доступ к клиентскому порталу Velox Logistics",zh:"Velox Logistics 客户门户访问"},
    "Velox Logistics Account Registration":{de:"Kontoregistrierung bei Velox Logistics",fr:"Inscription au compte Velox Logistics",ru:"Регистрация аккаунта Velox Logistics",zh:"Velox Logistics 账户注册"},
    "Velox Logistics Customer Support":{de:"Kundendienst von Velox Logistics",fr:"Assistance client Velox Logistics",ru:"Служба поддержки Velox Logistics",zh:"Velox Logistics 客户支持"},
    "Contact Velox Logistics | Get in Touch":{de:"Kontakt zu Velox Logistics | Kontakt aufnehmen",fr:"Contacter Velox Logistics | Nous joindre",ru:"Связаться с Velox Logistics",zh:"联系 Velox Logistics"},
    "Velox Logistics Customer Sign In":{de:"Kundenanmeldung bei Velox Logistics",fr:"Connexion client Velox Logistics",ru:"Вход клиента Velox Logistics",zh:"Velox Logistics 客户登录"},
    "Velox Logistics Return Label Requests":{de:"Anfragen für Rücksendeetiketten | Velox Logistics",fr:"Demandes d’étiquettes de retour | Velox Logistics",ru:"Запросы этикеток для возврата | Velox Logistics",zh:"Velox Logistics 退货标签申请"},
    "Returns Information & Support | Velox Logistics":{de:"Informationen und Unterstützung zu Rücksendungen | Velox Logistics",fr:"Informations et assistance pour les retours | Velox Logistics",ru:"Информация и поддержка по возвратам | Velox Logistics",zh:"退货信息与支持 | Velox Logistics"},
    "Customs Clearance Services | Velox Logistics":{de:"Zollabfertigungsdienste | Velox Logistics",fr:"Services de dédouanement | Velox Logistics",ru:"Услуги таможенного оформления | Velox Logistics",zh:"清关服务 | Velox Logistics"},
    "Shipping Help Center | Velox Logistics":{de:"Versand-Hilfe-Center | Velox Logistics",fr:"Centre d’aide à l’expédition | Velox Logistics",ru:"Справочный центр по отправке | Velox Logistics",zh:"寄件帮助中心 | Velox Logistics"},
    "Logistics Services | Velox Logistics":{de:"Logistikdienstleistungen | Velox Logistics",fr:"Services logistiques | Velox Logistics",ru:"Логистические услуги | Velox Logistics",zh:"物流服务 | Velox Logistics"},
    "Velox Logistics News & Company Updates":{de:"Velox Logistics Nachrichten und Unternehmensmeldungen",fr:"Actualités et informations de Velox Logistics",ru:"Новости и обновления компании Velox Logistics",zh:"Velox Logistics 新闻与公司动态"},
    "Global Freight Forwarding | Velox Logistics":{de:"Globale Spedition | Velox Logistics",fr:"Transport international de marchandises | Velox Logistics",ru:"Международная экспедиция грузов | Velox Logistics",zh:"全球货运代理 | Velox Logistics"},
    "Shipment Information & Shipping Enquiries | Velox Logistics":{de:"Sendungsinformationen und Versandanfragen | Velox Logistics",fr:"Informations sur les envois et demandes d’expédition | Velox Logistics",ru:"Информация об отправлениях и запросы на доставку | Velox Logistics",zh:"货件信息与运输咨询 | Velox Logistics"},
    "Request a Freight & Shipping Quote | Velox Logistics":{de:"Fracht- und Versandangebot anfordern | Velox Logistics",fr:"Demander un devis de fret et d’expédition | Velox Logistics",ru:"Запросить расчёт стоимости перевозки и доставки | Velox Logistics",zh:"申请货运与运输报价 | Velox Logistics"},
    "Track Your Shipment Online | Velox Logistics":{de:"Sendung online verfolgen | Velox Logistics",fr:"Suivre votre envoi en ligne | Velox Logistics",ru:"Отслеживайте отправление онлайн | Velox Logistics",zh:"在线追踪货件 | Velox Logistics"},
    "About Velox Logistics":{de:"Über Velox Logistics",fr:"À propos de Velox Logistics",ru:"О Velox Logistics",zh:"关于 Velox Logistics"},
    "Privacy Policy | Velox Logistics":{de:"Datenschutzerklärung | Velox Logistics",fr:"Politique de confidentialité | Velox Logistics",ru:"Политика конфиденциальности | Velox Logistics",zh:"隐私政策 | Velox Logistics"},
    "Terms of Use | Velox Logistics":{de:"Nutzungsbedingungen | Velox Logistics",fr:"Conditions d’utilisation | Velox Logistics",ru:"Условия использования Velox Logistics",zh:"使用条款 | Velox Logistics"},
    "Accessibility Statement | Velox Logistics":{de:"Erklärung zur Barrierefreiheit | Velox Logistics",fr:"Déclaration d’accessibilité | Velox Logistics",ru:"Заявление о доступности | Velox Logistics",zh:"无障碍声明 | Velox Logistics"}
  });

  Object.assign(commonText, {
    "SEE PROCESS":{de:"ABLAUF ANSEHEN",fr:"VOIR LE PROCESSUS",ru:"ПОСМОТРЕТЬ ПРОЦЕСС",zh:"查看流程"},
    "Official document certifying the country where the goods were manufactured or produced.":{de:"Offizielles Dokument, das das Land bescheinigt, in dem die Waren hergestellt oder produziert wurden.",fr:"Document officiel certifiant le pays où les marchandises ont été fabriquées ou produites.",ru:"Официальный документ, подтверждающий страну изготовления или производства товаров.",zh:"证明货物制造或生产国家的官方文件。"},
    "Harmonized System codes that accurately categorize your goods for duty and tax calculation.":{de:"Codes des Harmonisierten Systems zur genauen Einordnung Ihrer Waren für die Berechnung von Zöllen und Steuern.",fr:"Codes du Système harmonisé permettant de classer précisément vos marchandises pour le calcul des droits et taxes.",ru:"Коды Гармонизированной системы, точно классифицирующие товары для расчёта пошлин и налогов.",zh:"用于准确归类货物并计算关税和税费的协调制度编码。"},
    "Shipping documents that serve as evidence of the contract of carriage and receipt of goods.":{de:"Versanddokumente als Nachweis des Beförderungsvertrags und des Warenerhalts.",fr:"Documents d’expédition servant de preuve du contrat de transport et de la réception des marchandises.",ru:"Транспортные документы, подтверждающие договор перевозки и получение товаров.",zh:"作为运输合同和货物收据证明的运输文件。"},
    "Documentation to claim preferential duty rates under existing free trade agreements.":{de:"Unterlagen zur Beantragung ermäßigter Zollsätze im Rahmen bestehender Freihandelsabkommen.",fr:"Documents permettant de bénéficier de taux de droits préférentiels dans le cadre des accords de libre-échange existants.",ru:"Документы для получения льготных ставок пошлин в рамках действующих соглашений о свободной торговле.",zh:"根据现有自由贸易协定申请优惠关税税率所需的文件。"},
    "We go beyond clearance to provide strategic advantages for your cross-border business.":{de:"Wir gehen über die Zollabfertigung hinaus und bieten strategische Vorteile für Ihr grenzüberschreitendes Geschäft.",fr:"Nous allons au-delà du dédouanement pour apporter des avantages stratégiques à votre activité transfrontalière.",ru:"Мы предлагаем больше, чем таможенное оформление, обеспечивая стратегические преимущества для вашего международного бизнеса.",zh:"我们不仅提供清关服务，还为您的跨境业务带来战略优势。"},
    "Our streamlined processes and customs relationships ensure your shipments clear quickly, reducing delays and storage costs.":{de:"Unsere optimierten Prozesse und Kontakte zu Zollbehörden unterstützen eine schnelle Abfertigung Ihrer Sendungen und reduzieren Verzögerungen und Lagerkosten.",fr:"Nos processus rationalisés et nos relations avec les services douaniers favorisent un dédouanement rapide de vos envois, réduisant les retards et les frais de stockage.",ru:"Оптимизированные процессы и взаимодействие с таможенными органами помогают ускорить оформление отправлений и сократить задержки и расходы на хранение.",zh:"我们优化的流程和海关合作关系有助于加快货件清关，减少延误和仓储成本。"},
    "We help customers understand documentation and customs requirements relevant to their shipment. Requirements and decisions depend on destination rules and customs authorities.":{de:"Wir helfen Kunden, die für ihre Sendung geltenden Dokumentations- und Zollanforderungen zu verstehen. Anforderungen und Entscheidungen richten sich nach den Vorschriften des Ziellandes und den Zollbehörden.",fr:"Nous aidons nos clients à comprendre les exigences documentaires et douanières applicables à leur envoi. Les exigences et les décisions dépendent des règles de destination et des autorités douanières.",ru:"Мы помогаем клиентам разобраться в документации и таможенных требованиях для их отправления. Требования и решения зависят от правил страны назначения и таможенных органов.",zh:"我们帮助客户了解与其货件相关的文件和海关要求。具体要求和决定取决于目的地法规及海关当局。"},
    "Our experts identify duty savings opportunities through free trade agreements and proper tariff classification.":{de:"Unsere Experten ermitteln Möglichkeiten zur Zollersparnis durch Freihandelsabkommen und korrekte Zolltarifklassifizierung.",fr:"Nos experts identifient les possibilités de réduction des droits grâce aux accords de libre-échange et à une classification tarifaire appropriée.",ru:"Наши специалисты выявляют возможности снижения пошлин за счёт соглашений о свободной торговле и правильной тарифной классификации.",zh:"我们的专家通过自由贸易协定和正确的关税分类，帮助识别节省关税的机会。"},
    "Customs support for international shipments; requirements and availability depend on destination and cargo type.":{de:"Zollunterstützung für internationale Sendungen; Anforderungen und Verfügbarkeit hängen von Zielort und Frachtart ab.",fr:"Assistance douanière pour les envois internationaux ; les exigences et la disponibilité dépendent de la destination et du type de cargaison.",ru:"Таможенная поддержка международных отправлений; требования и доступность зависят от пункта назначения и типа груза.",zh:"为国际货件提供海关支持；具体要求和服务可用性取决于目的地和货物类型。"},
    "Our customs support team can assist with customs enquiries and documentation guidance. Velox Logistics serves customers in 50+ countries.":{de:"Unser Zoll-Support-Team unterstützt Sie bei Zollanfragen und Dokumentationshinweisen. Velox Logistics betreut Kunden in über 50 Ländern.",fr:"Notre équipe d’assistance douanière peut vous aider pour les demandes relatives aux douanes et les conseils documentaires. Velox Logistics dessert des clients dans plus de 50 pays.",ru:"Наша команда таможенной поддержки поможет с таможенными вопросами и документацией. Velox Logistics обслуживает клиентов более чем в 50 странах.",zh:"我们的海关支持团队可协助处理海关咨询和文件指导。Velox Logistics 为 50 多个国家的客户提供服务。"},
    "Contact our team for guidance on the customs documents and information required for your shipment.":{de:"Kontaktieren Sie unser Team, um Hinweise zu den für Ihre Sendung erforderlichen Zolldokumenten und Informationen zu erhalten.",fr:"Contactez notre équipe pour obtenir des conseils sur les documents douaniers et les informations nécessaires à votre envoi.",ru:"Свяжитесь с нашей командой, чтобы получить рекомендации по таможенным документам и сведениям, необходимым для отправления.",zh:"请联系我们的团队，了解您的货件所需的海关文件和信息。"},
    "Clear guidance and careful coordination to help keep your international shipments organised through the customs process.":{de:"Klare Hinweise und sorgfältige Koordination helfen dabei, Ihre internationalen Sendungen während des Zollverfahrens zu organisieren.",fr:"Des conseils clairs et une coordination attentive pour organiser vos envois internationaux tout au long du processus douanier.",ru:"Понятные рекомендации и тщательная координация помогают организовать международные отправления на всех этапах таможенного оформления.",zh:"通过清晰指导和细致协调，帮助您在清关过程中妥善安排国际货件。"},
    "We help organise key shipping documents and check that important details are clear and consistent before submission.":{de:"Wir helfen bei der Zusammenstellung wichtiger Versanddokumente und prüfen vor der Einreichung, ob alle wesentlichen Angaben klar und konsistent sind.",fr:"Nous aidons à organiser les principaux documents d’expédition et vérifions la clarté et la cohérence des informations importantes avant leur soumission.",ru:"Мы помогаем подготовить основные транспортные документы и проверяем ясность и согласованность важных сведений перед подачей.",zh:"我们协助整理关键运输文件，并在提交前检查重要信息是否清晰一致。"},
    "We coordinate shipment information and documentation with the relevant parties involved in your import or export process.":{de:"Wir koordinieren Sendungsinformationen und Dokumente mit den zuständigen Parteien, die an Ihrem Import- oder Exportprozess beteiligt sind.",fr:"Nous coordonnons les informations et les documents d’expédition avec les parties concernées par votre processus d’importation ou d’exportation.",ru:"Мы координируем сведения об отправлении и документы с соответствующими сторонами, участвующими в процессе импорта или экспорта.",zh:"我们与参与您进出口流程的相关方协调货件信息和文件。"},
    "When additional information is requested, we help communicate the requirements and organise the relevant details.":{de:"Wenn zusätzliche Informationen angefordert werden, helfen wir dabei, die Anforderungen zu vermitteln und die entsprechenden Angaben zusammenzustellen.",fr:"Lorsque des informations supplémentaires sont demandées, nous aidons à communiquer les exigences et à organiser les détails nécessaires.",ru:"Если запрашиваются дополнительные сведения, мы помогаем разъяснить требования и подготовить нужную информацию.",zh:"如需补充信息，我们会协助传达相关要求并整理所需详情。"},
    "We help coordinate updates with the parties handling your shipment and keep you informed as the process progresses.":{de:"Wir koordinieren Aktualisierungen mit den an Ihrer Sendung beteiligten Parteien und halten Sie über den Fortschritt auf dem Laufenden.",fr:"Nous coordonnons les mises à jour avec les parties qui traitent votre envoi et vous tenons informé de l’avancement du processus.",ru:"Мы координируем обновления со сторонами, обрабатывающими ваше отправление, и информируем вас о ходе процесса.",zh:"我们与处理您货件的相关方协调更新，并在流程推进时向您提供信息。"},
    "Contact our customs team today for a free consultation and get your shipments moving across borders with confidence.":{de:"Kontaktieren Sie noch heute unser Zollteam für eine kostenlose Beratung und besprechen Sie den sicheren grenzüberschreitenden Transport Ihrer Sendungen.",fr:"Contactez dès aujourd’hui notre équipe douanière pour une consultation gratuite et faites avancer vos envois transfrontaliers en toute confiance.",ru:"Свяжитесь сегодня с нашей таможенной командой для бесплатной консультации и уверенно организуйте трансграничную перевозку отправлений.",zh:"立即联系我们的海关团队进行免费咨询，让您的货件安心跨境运输。"},
    "Channels":{de:"Kanäle",fr:"Canaux",ru:"Каналы",zh:"渠道"},
    "What are your shipping rates?":{de:"Wie hoch sind Ihre Versandkosten?",fr:"Quels sont vos tarifs d’expédition ?",ru:"Каковы тарифы на доставку?",zh:"你们的运输费率是多少？"},
    "quote calculator":{de:"Angebotsrechner",fr:"calculateur de devis",ru:"калькулятор стоимости",zh:"报价计算器"},
    "with your tracking number and details. Submit a support ticket using the form below.":{de:"mit Ihrer Sendungsnummer und den Details. Senden Sie über das folgende Formular ein Support-Ticket.",fr:"avec votre numéro de suivi et les détails. Soumettez un ticket d’assistance à l’aide du formulaire ci-dessous.",ru:"с номером отслеживания и подробностями. Отправьте заявку в поддержку через форму ниже.",zh:"并提供追踪号码和详情。请使用下方表单提交支持工单。"},
    "Freight page":{de:"Frachtseite",fr:"page Fret",ru:"страница грузоперевозок",zh:"货运页面"},
    "Get Help":{de:"Hilfe erhalten",fr:"Obtenir de l’aide",ru:"Получить помощь",zh:"获取帮助"},
    "Submit a":{de:"Einreichen:",fr:"Soumettre un",ru:"Отправить",zh:"提交"},
    "Support Ticket":{de:"Support-Ticket",fr:"ticket d’assistance",ru:"заявку в поддержку",zh:"支持工单"},
    "Fill out the form below and we'll get back to you as soon as possible.":{de:"Füllen Sie das folgende Formular aus. Wir melden uns so bald wie möglich bei Ihnen.",fr:"Remplissez le formulaire ci-dessous et nous vous répondrons dès que possible.",ru:"Заполните форму ниже, и мы свяжемся с вами как можно скорее.",zh:"请填写以下表单，我们会尽快回复您。"},
    "General Inquiry":{de:"Allgemeine Anfrage",fr:"Demande générale",ru:"Общий запрос",zh:"一般咨询"},
    "Tracking Issue":{de:"Problem bei der Sendungsverfolgung",fr:"Problème de suivi",ru:"Проблема с отслеживанием",zh:"追踪问题"},
    "Billing Question":{de:"Frage zur Abrechnung",fr:"Question de facturation",ru:"Вопрос по оплате",zh:"账单问题"},
    "Technical Support":{de:"Technischer Support",fr:"Assistance technique",ru:"Техническая поддержка",zh:"技术支持"},
    "Order / Tracking Number (if applicable)":{de:"Bestell-/Sendungsnummer (falls vorhanden)",fr:"Numéro de commande / suivi (le cas échéant)",ru:"Номер заказа / отслеживания (если имеется)",zh:"订单/追踪号码（如适用）"},
    "Live Support":{de:"Live-Support",fr:"Assistance en direct",ru:"Онлайн-поддержка",zh:"在线支持"},
    "Waiting for a representative…":{de:"Warten auf einen Mitarbeiter …",fr:"En attente d’un conseiller…",ru:"Ожидание ответа специалиста…",zh:"正在等待客服人员…"},
    "Submit Feedback":{de:"Feedback senden",fr:"Envoyer un commentaire",ru:"Отправить отзыв",zh:"提交反馈"},
    "Help us improve by sharing your experience with Velox Logistics. We value your input.":{de:"Helfen Sie uns, besser zu werden, indem Sie Ihre Erfahrungen mit Velox Logistics teilen. Ihr Feedback ist uns wichtig.",fr:"Aidez-nous à nous améliorer en partageant votre expérience avec Velox Logistics. Votre avis compte pour nous.",ru:"Помогите нам стать лучше, поделившись опытом взаимодействия с Velox Logistics. Мы ценим ваше мнение.",zh:"分享您使用 Velox Logistics 的体验，帮助我们改进。我们重视您的反馈。"},
    "Have a specific issue? Submit a support ticket and our team will get back to you as soon as possible.":{de:"Haben Sie ein konkretes Problem? Senden Sie ein Support-Ticket. Unser Team meldet sich so bald wie möglich bei Ihnen.",fr:"Vous rencontrez un problème précis ? Soumettez un ticket d’assistance et notre équipe vous répondra dès que possible.",ru:"Возникла конкретная проблема? Отправьте заявку в поддержку, и наша команда свяжется с вами как можно скорее.",zh:"如有具体问题，请提交支持工单，我们的团队会尽快回复。"},
    "Billing / Invoice":{de:"Abrechnung / Rechnung",fr:"Facturation / facture",ru:"Оплата / счёт",zh:"账单/发票"},
    "Velox Logistics Customer Service & Support":{de:"Kundenservice und Support von Velox Logistics",fr:"Service client et assistance Velox Logistics",ru:"Обслуживание и поддержка клиентов Velox Logistics",zh:"Velox Logistics 客户服务与支持"},
    "© 2026 Velox Logistics — All rights reserved.":{de:"© 2026 Velox Logistics — Alle Rechte vorbehalten.",fr:"© 2026 Velox Logistics — Tous droits réservés.",ru:"© 2026 Velox Logistics — Все права защищены.",zh:"© 2026 Velox Logistics — 版权所有。"},
    "Velox Logistics Administration":{de:"Velox Logistics Verwaltung",fr:"Administration de Velox Logistics",ru:"Администрирование Velox Logistics",zh:"Velox Logistics 管理后台"},
    "View Location Information":{de:"Standortinformationen anzeigen",fr:"Voir les informations sur l’emplacement",ru:"Посмотреть информацию о местоположении",zh:"查看地点信息"}
  });

  Object.assign(commonText, {
    "Use your tracking reference to view recorded shipment updates and contact our team if you need assistance.":{de:"Verwenden Sie Ihre Sendungsreferenz, um erfasste Aktualisierungen einzusehen. Kontaktieren Sie unser Team, wenn Sie Unterstützung benötigen.",fr:"Utilisez votre référence de suivi pour consulter les mises à jour enregistrées et contactez notre équipe si vous avez besoin d’aide.",ru:"Используйте номер отслеживания для просмотра зарегистрированных обновлений и обратитесь в нашу команду, если вам нужна помощь.",zh:"使用您的追踪编号查看已记录的货件更新，如需帮助，请联系我们的团队。"},
    "Check your shipment's recorded progress using the Velox tracking page.":{de:"Prüfen Sie den erfassten Fortschritt Ihrer Sendung auf der Velox-Trackingseite.",fr:"Consultez l’avancement enregistré de votre envoi sur la page de suivi Velox.",ru:"Проверяйте зарегистрированный ход перевозки на странице отслеживания Velox.",zh:"通过 Velox 追踪页面查看货件已记录的运输进度。"},
    "View available shipment status updates and tracking history with your tracking reference.":{de:"Sehen Sie verfügbare Sendungsstatusmeldungen und den Sendungsverlauf mit Ihrer Sendungsreferenz ein.",fr:"Consultez les mises à jour de statut disponibles et l’historique de suivi à l’aide de votre référence.",ru:"Просматривайте доступные обновления статуса и историю отслеживания по номеру отправления.",zh:"使用追踪编号查看可用的货件状态更新和追踪历史。"},
    "Open the Velox tracking page from your phone, tablet, or computer.":{de:"Öffnen Sie die Velox-Trackingseite auf Ihrem Smartphone, Tablet oder Computer.",fr:"Ouvrez la page de suivi Velox depuis votre téléphone, votre tablette ou votre ordinateur.",ru:"Откройте страницу отслеживания Velox на телефоне, планшете или компьютере.",zh:"您可以通过手机、平板电脑或计算机打开 Velox 追踪页面。"},
    "You do not need to register a street address to check a shipment. Use the tracking reference supplied for your shipment.":{de:"Sie müssen keine Straßenadresse registrieren, um eine Sendung zu prüfen. Verwenden Sie die für Ihre Sendung bereitgestellte Sendungsreferenz.",fr:"Vous n’avez pas besoin d’enregistrer une adresse postale pour consulter un envoi. Utilisez la référence de suivi fournie pour votre envoi.",ru:"Чтобы проверить отправление, не нужно регистрировать почтовый адрес. Используйте номер отслеживания, предоставленный для вашей отправки.",zh:"查询货件无需登记街道地址。请使用货件提供的追踪编号。"},
    "Online enrollment and account-based delivery alerts are not currently available. No personal or address information is collected on this page.":{de:"Die Online-Anmeldung und kontobasierte Zustellbenachrichtigungen sind derzeit nicht verfügbar. Auf dieser Seite werden keine persönlichen Daten oder Adressinformationen erfasst.",fr:"L’inscription en ligne et les alertes de livraison liées à un compte ne sont actuellement pas disponibles. Aucune information personnelle ou adresse n’est collectée sur cette page.",ru:"Онлайн-регистрация и уведомления о доставке, привязанные к аккаунту, пока недоступны. На этой странице не собираются личные данные или адресная информация.",zh:"目前无法在线注册或使用基于账户的配送提醒。此页面不会收集个人信息或地址信息。"},
    "Enter your tracking reference on the Velox tracking page to view available updates.":{de:"Geben Sie Ihre Sendungsreferenz auf der Velox-Trackingseite ein, um verfügbare Aktualisierungen anzuzeigen.",fr:"Saisissez votre référence de suivi sur la page de suivi Velox pour consulter les mises à jour disponibles.",ru:"Введите номер отслеживания на странице Velox, чтобы просмотреть доступные обновления.",zh:"在 Velox 追踪页面输入追踪编号，即可查看可用更新。"},
    "No. This page does not require or collect a street address.":{de:"Nein. Diese Seite erfordert oder erfasst keine Straßenadresse.",fr:"Non. Cette page ne demande ni ne collecte d’adresse postale.",ru:"Нет. Эта страница не требует и не собирает почтовый адрес.",zh:"不需要。此页面不会要求或收集街道地址。"},
    "Contact Velox Support with your tracking reference for assistance.":{de:"Wenden Sie sich mit Ihrer Sendungsreferenz an den Velox-Support.",fr:"Contactez l’assistance Velox en indiquant votre référence de suivi.",ru:"Обратитесь в службу поддержки Velox и укажите номер отслеживания.",zh:"如需帮助，请联系 Velox 支持团队并提供追踪编号。"},
    "RETURN LABEL REQUESTS":{de:"ANFRAGEN FÜR RÜCKSENDEETIKETTEN",fr:"DEMANDES D’ÉTIQUETTES DE RETOUR",ru:"ЗАПРОСЫ ЭТИКЕТОК ДЛЯ ВОЗВРАТА",zh:"退货标签申请"},
    "Submit your tracking number and return details. Our support team will review your request and reply with the next steps.":{de:"Geben Sie Ihre Sendungsnummer und Rücksendedetails an. Unser Support-Team prüft Ihre Anfrage und informiert Sie über die nächsten Schritte.",fr:"Indiquez votre numéro de suivi et les détails du retour. Notre équipe d’assistance examinera votre demande et vous indiquera les prochaines étapes.",ru:"Укажите номер отслеживания и сведения о возврате. Наша служба поддержки рассмотрит запрос и сообщит о дальнейших действиях.",zh:"提交您的追踪号码和退货详情。我们的支持团队将审核申请并回复后续步骤。"},
    "Request a Label":{de:"Etikett anfordern",fr:"Demander une étiquette",ru:"Запросить этикетку",zh:"申请标签"},
    "Start Form":{de:"Formular starten",fr:"Ouvrir le formulaire",ru:"Открыть форму",zh:"开始填写"},
    "REQUEST LABEL":{de:"ETIKETT ANFORDERN",fr:"DEMANDER UNE ÉTIQUETTE",ru:"ЗАПРОСИТЬ ЭТИКЕТКУ",zh:"申请标签"},
    "Your Address":{de:"Ihre Adresse",fr:"Votre adresse",ru:"Ваш адрес",zh:"您的地址"},
    "BOOK A SHIPMENT":{de:"SENDUNG BUCHEN",fr:"RÉSERVER UN ENVOI",ru:"ЗАБРОНИРОВАТЬ ОТПРАВЛЕНИЕ",zh:"预订货件"},
    "Fill in the":{de:"Füllen Sie",fr:"Remplissez",ru:"Заполните",zh:"填写"},
    "Details":{de:"Details",fr:"les détails",ru:"данные",zh:"详情"},
    "Insurance":{de:"Versicherung",fr:"Assurance",ru:"Страхование",zh:"保险"},
    "TOTAL":{de:"GESAMT",fr:"TOTAL",ru:"ИТОГО",zh:"总计"},
    "Let Us Handle Your Freight":{de:"Überlassen Sie uns Ihre Fracht",fr:"Confiez-nous votre fret",ru:"Доверьте нам ваш груз",zh:"让我们为您处理货运"},
    "Contact our freight team today for a free consultation and discover how Velox Logistics can move your cargo efficiently and reliably.":{de:"Kontaktieren Sie noch heute unser Frachtteam für eine kostenlose Beratung und erfahren Sie, wie Velox Logistics Ihre Güter effizient und zuverlässig transportieren kann.",fr:"Contactez dès aujourd’hui notre équipe fret pour une consultation gratuite et découvrez comment Velox Logistics peut transporter vos marchandises efficacement et en toute fiabilité.",ru:"Свяжитесь сегодня с нашей командой грузоперевозок для бесплатной консультации и узнайте, как Velox Logistics может перевозить ваши грузы эффективно и надёжно.",zh:"立即联系我们的货运团队进行免费咨询，了解 Velox Logistics 如何高效可靠地运输您的货物。"},
    "Request a Quote →":{de:"Angebot anfordern →",fr:"Demander un devis →",ru:"Запросить расчёт →",zh:"申请报价 →"},
    "Get Shipment Assistance →":{de:"Hilfe zur Sendung erhalten →",fr:"Obtenir de l’aide pour l’envoi →",ru:"Получить помощь по отправлению →",zh:"获取货件帮助 →"},
    "Explore Freight Options →":{de:"Frachtoptionen entdecken →",fr:"Découvrir les options de fret →",ru:"Изучить варианты перевозки →",zh:"探索货运选项 →"},
    "Track Your Shipment →":{de:"Sendung verfolgen →",fr:"Suivre votre envoi →",ru:"Отследить отправление →",zh:"追踪货件 →"},
    "Air":{de:"Luft",fr:"Aérien",ru:"Авиа",zh:"空运"},
    "Ocean":{de:"See",fr:"Maritime",ru:"Море",zh:"海运"},
    "Road":{de:"Straße",fr:"Route",ru:"Авто",zh:"公路"},
    "Rail":{de:"Schiene",fr:"Rail",ru:"Железная дорога",zh:"铁路"},
    "Velox Logistics Customer Service & Support":{de:"Kundenservice und Support von Velox Logistics",fr:"Service client et assistance Velox Logistics",ru:"Обслуживание и поддержка клиентов Velox Logistics",zh:"Velox Logistics 客户服务与支持"}
  });

  Object.assign(commonText, {
    "CLAIMS & RETURNS":{de:"SCHADENSFÄLLE UND RÜCKSENDUNGEN",fr:"RÉCLAMATIONS ET RETOURS",ru:"ПРЕТЕНЗИИ И ВОЗВРАТЫ",zh:"索赔与退货"},
    "Click-N-Ship® Available":{de:"Click-N-Ship® verfügbar",fr:"Click-N-Ship® disponible",ru:"Click-N-Ship® доступен",zh:"提供 Click-N-Ship®"},
    "Free Package Pickup":{de:"Kostenlose Paketabholung",fr:"Enlèvement gratuit des colis",ru:"Бесплатный забор посылок",zh:"免费包裹取件"},
    "Get Label":{de:"Etikett erhalten",fr:"Obtenir une étiquette",ru:"Получить этикетку",zh:"获取标签"},
    "Return eligibility is reviewed by support":{de:"Die Rückgabeberechtigung wird vom Support geprüft",fr:"L’éligibilité au retour est examinée par l’assistance",ru:"Право на возврат проверяется службой поддержки",zh:"退货资格由支持团队审核"},
    "Any applicable return charges are confirmed before issuance":{de:"Etwaige Rücksendekosten werden vor der Ausstellung bestätigt",fr:"Les éventuels frais de retour sont confirmés avant l’émission",ru:"Все применимые сборы за возврат подтверждаются до оформления",zh:"任何适用的退货费用都会在签发前确认"},
    "Label instructions are provided if a return is authorized":{de:"Anweisungen zum Etikett werden bereitgestellt, wenn eine Rücksendung genehmigt wird",fr:"Les instructions relatives à l’étiquette sont fournies si le retour est autorisé",ru:"Инструкции по этикетке предоставляются в случае одобрения возврата",zh:"退货获批后将提供标签使用说明"},
    "View Label Instructions":{de:"Etikettanweisungen anzeigen",fr:"Voir les instructions de l’étiquette",ru:"Посмотреть инструкции к этикетке",zh:"查看标签说明"},
    "Returns":{de:"Rücksendungen",fr:"Retours",ru:"Возвраты",zh:"退货"},
    "Find answers to the most common questions about returns.":{de:"Finden Sie Antworten auf häufig gestellte Fragen zu Rücksendungen.",fr:"Trouvez des réponses aux questions les plus fréquentes sur les retours.",ru:"Найдите ответы на самые распространённые вопросы о возвратах.",zh:"查找有关退货的常见问题解答。"},
    "How long do I have to return an item?":{de:"Wie lange habe ich Zeit, einen Artikel zurückzusenden?",fr:"De combien de temps est-ce que je dispose pour retourner un article ?",ru:"Сколько времени у меня есть на возврат товара?",zh:"我有多长时间可以退货？"},
    "You have up to 30 days from the date of delivery to initiate a return. Items must be in their original condition.":{de:"Sie haben bis zu 30 Tage ab Zustelldatum Zeit, eine Rücksendung einzuleiten. Die Artikel müssen sich im Originalzustand befinden.",fr:"Vous disposez de 30 jours à compter de la date de livraison pour initier un retour. Les articles doivent être dans leur état d’origine.",ru:"Вы можете оформить возврат в течение 30 дней с даты доставки. Товары должны быть в первоначальном состоянии.",zh:"您可以在交付日期起 30 天内发起退货。商品必须保持原始状态。"},
    "Is return shipping free?":{de:"Ist der Rückversand kostenlos?",fr:"Les frais de retour sont-ils gratuits ?",ru:"Обратная доставка бесплатна?",zh:"退货运费是否免费？"},
    "Yes! We provide free return shipping labels for all returns initiated through our portal.":{de:"Ja! Für alle über unser Portal eingeleiteten Rücksendungen stellen wir kostenlose Rücksendeetiketten bereit.",fr:"Oui ! Nous fournissons des étiquettes de retour gratuites pour tous les retours initiés via notre portail.",ru:"Да! Мы предоставляем бесплатные этикетки для всех возвратов, оформленных через наш портал.",zh:"是的！通过我们的门户发起的所有退货均可获得免费退货标签。"},
    "How long does it take to get my refund?":{de:"Wie lange dauert es, bis ich meine Rückerstattung erhalte?",fr:"Combien de temps faut-il pour recevoir mon remboursement ?",ru:"Сколько времени занимает возврат средств?",zh:"退款需要多长时间？"},
    "Once we receive and inspect the returned item, refunds are typically processed within 5-7 business days.":{de:"Sobald wir den zurückgesendeten Artikel erhalten und geprüft haben, werden Rückerstattungen in der Regel innerhalb von 5–7 Werktagen bearbeitet.",fr:"Une fois l’article retourné reçu et inspecté, les remboursements sont généralement traités sous 5 à 7 jours ouvrables.",ru:"После получения и проверки возвращённого товара возврат средств обычно обрабатывается в течение 5–7 рабочих дней.",zh:"收到并检查退回商品后，退款通常会在 5–7 个工作日内处理。"},
    "Can I return an item without a tracking number?":{de:"Kann ich einen Artikel ohne Sendungsnummer zurücksenden?",fr:"Puis-je retourner un article sans numéro de suivi ?",ru:"Можно ли вернуть товар без номера отслеживания?",zh:"没有追踪号码可以退货吗？"},
    "We strongly recommend using the tracking number to initiate the return. If you don't have it, please contact our customer service team for assistance.":{de:"Wir empfehlen dringend, für die Rücksendung die Sendungsnummer zu verwenden. Wenn Sie diese nicht haben, wenden Sie sich bitte an unseren Kundendienst.",fr:"Nous vous recommandons vivement d’utiliser le numéro de suivi pour initier le retour. Si vous ne l’avez pas, contactez notre service client pour obtenir de l’aide.",ru:"Мы настоятельно рекомендуем использовать номер отслеживания для оформления возврата. Если у вас его нет, обратитесь за помощью в службу поддержки клиентов.",zh:"我们强烈建议使用追踪号码发起退货。如果您没有追踪号码，请联系我们的客户服务团队寻求帮助。"},
    "careers@veloxlogist.com":{de:"careers@veloxlogist.com",fr:"careers@veloxlogist.com",ru:"careers@veloxlogist.com",zh:"careers@veloxlogist.com"},
    "Application Received! We will contact you shortly.":{de:"Bewerbung eingegangen! Wir werden uns in Kürze bei Ihnen melden.",fr:"Candidature reçue ! Nous vous contacterons prochainement.",ru:"Заявка получена! Мы свяжемся с вами в ближайшее время.",zh:"已收到申请！我们会尽快与您联系。"},
    "Report":{de:"Melden",fr:"Signaler",ru:"Сообщить",zh:"报告"},
    "Submit":{de:"Absenden",fr:"Soumettre",ru:"Отправить",zh:"提交"},
    "About Us":{de:"Über uns",fr:"À propos de nous",ru:"О нас",zh:"关于我们"},
    "All rights reserved.":{de:"Alle Rechte vorbehalten.",fr:"Tous droits réservés.",ru:"Все права защищены.",zh:"版权所有。"},
    "Cookies":{de:"Cookies",fr:"Cookies",ru:"Файлы cookie",zh:"Cookie"}
  });

  Object.assign(commonText, {
    "Freight Services":{de:"Frachtdienstleistungen",fr:"Services de fret",ru:"Грузовые услуги",zh:"货运服务"},
    "Global Freight":{de:"Globale Fracht",fr:"Fret mondial",ru:"Международные грузоперевозки",zh:"全球货运"},
    "Get Customs Help":{de:"Zollhilfe erhalten",fr:"Obtenir de l’aide douanière",ru:"Получить помощь по таможне",zh:"获取海关帮助"},
    "Contact Support":{de:"Support kontaktieren",fr:"Contacter l’assistance",ru:"Связаться с поддержкой",zh:"联系支持团队"},
    "Understand invoices, item descriptions and documents commonly needed for cross-border shipping.":{de:"Verstehen Sie Rechnungen, Warenbeschreibungen und häufig benötigte Dokumente für den grenzüberschreitenden Versand.",fr:"Comprenez les factures, les descriptions des articles et les documents couramment nécessaires aux expéditions transfrontalières.",ru:"Разберитесь в счетах, описаниях товаров и документах, которые обычно требуются для трансграничных перевозок.",zh:"了解跨境运输常用的发票、物品描述和文件要求。"},
    "Find official Velox notices and service information as updates are published.":{de:"Hier finden Sie offizielle Mitteilungen und Serviceinformationen von Velox, sobald Aktualisierungen veröffentlicht werden.",fr:"Retrouvez les avis officiels de Velox et les informations sur les services au fur et à mesure de leur publication.",ru:"Здесь публикуются официальные уведомления Velox и информация об услугах по мере обновления.",zh:"查看 Velox 发布的官方通知和服务信息。"},
    "Important service notices will be verified before publication.":{de:"Wichtige Servicehinweise werden vor der Veröffentlichung überprüft.",fr:"Les avis importants sur les services sont vérifiés avant publication.",ru:"Важные уведомления об услугах проверяются перед публикацией.",zh:"重要服务通知将在发布前核实。"},
    "Cookies":{de:"Cookies",fr:"Cookies",ru:"Файлы cookie",zh:"Cookie"},
    "Global express and freight solutions built on reliability, speed, and a commitment to sustainable supply chains. Supporting businesses with international logistics solutions.":{de:"Globale Express- und Frachtlösungen, die auf Zuverlässigkeit, Geschwindigkeit und nachhaltigen Lieferketten basieren. Wir unterstützen Unternehmen mit internationalen Logistiklösungen.",fr:"Des solutions express et de fret mondiales fondées sur la fiabilité, la rapidité et l’engagement en faveur de chaînes logistiques durables. Nous accompagnons les entreprises avec des solutions logistiques internationales.",ru:"Глобальные экспресс- и грузовые решения, основанные на надёжности, скорости и приверженности устойчивым цепочкам поставок. Мы поддерживаем бизнес международными логистическими решениями.",zh:"以可靠、快速和可持续供应链承诺为基础的全球快递与货运解决方案。为企业提供国际物流支持。"},
    "About Us":{de:"Über uns",fr:"À propos de nous",ru:"О нас",zh:"关于我们"},
    "Initiate Return":{de:"Rücksendung einleiten",fr:"Initier un retour",ru:"Оформить возврат",zh:"发起退货"},
    "Feedback":{de:"Feedback",fr:"Commentaires",ru:"Отзывы",zh:"反馈"},
    "2026 Velox Logistics — All rights reserved.":{de:"2026 Velox Logistics — Alle Rechte vorbehalten.",fr:"2026 Velox Logistics — Tous droits réservés.",ru:"2026 Velox Logistics — Все права защищены.",zh:"2026 Velox Logistics — 版权所有。"}
  });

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
    const attrs = ["placeholder", "aria-label", "title", "alt", "value"];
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
  function translateDocumentMetadata(lang) {
    const language = normalizeLanguage(lang);
    const title = document.querySelector("head title");
    if (title) {
      const original = title.dataset.veloxOriginalTitle || title.textContent.trim();
      title.dataset.veloxOriginalTitle = original;
      const translated = commonText[original] && commonText[original][language];
      if (translated && title.textContent !== translated) title.textContent = translated;
    }
    const description = document.querySelector('meta[name="description"]');
    if (description) {
      const original = description.dataset.veloxOriginalContent || description.getAttribute("content") || "";
      description.dataset.veloxOriginalContent = original;
      const translated = commonText[original] && commonText[original][language];
      if (translated && description.getAttribute("content") !== translated) description.setAttribute("content", translated);
    }
  }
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
      [...select.options].forEach(function (option) { const raw = (option.value || "").toLowerCase(); if (raw === "zh-cn" || raw === "zh-hans") option.value = "zh"; else if (raw && !supported.includes(raw)) option.remove(); });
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
    translateDocumentMetadata(lang);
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
        if (record.type === "characterData" && record.target) {
          translateCommonText(lang, record.target);
        }
        record.addedNodes.forEach(function (node) {
          if (node.nodeType === Node.ELEMENT_NODE || node.nodeType === Node.TEXT_NODE) {
            translateCommonText(lang, node);
          }
        });
      });
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });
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