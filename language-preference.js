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