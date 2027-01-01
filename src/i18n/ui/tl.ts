/**
 * Bawat string na nakikita ng user sa site, sa Ingles.
 *
 * Ang file na ito ang pinagmumulan ng totoong kopya ng site. Ang mga diksyonaryo
 * sa Ruso at Espanyol sa parehong folder ay may parehong hugis, at ang uri
 * ng object na ito ang uri laban sa kanila sinusuri, kaya ang build ay gagal kapag
 * may kulang o pinapalanag na key, sa halip na mag-publish ng bahagyang isinalin na pahina.
 *
 * Hindi dito nakalagay ang mga string na pag-aari ng mga gabay mismo. Naroon
 * sila sa mga MDX file sa ilalim ng `src/content/guides/<locale>/`, dahil ang gabay ay
 * isang artikulo at ang artikulo ay may sariling file.
  */

export const tl = {
  /** Ang pangalan ng wikang ito, sa wikang ito.  */
  localeName: 'Tagalog',

  /** Maikling paglalarawan ng site, ginagamit sa structured data at meta tag.  */
  tagline: 'Mga calculator na pinapakita ang kanilang kalkulasyon',
  description:
    'Libreng mga financial calculator para sa mortgage payments, rent versus buy, compound interest, take-home pay, federal tax at debt payoff. Ipinapakita ang bawat formula.',

  author: {
    role: 'May-akda',
    bio: 'Nagtrabaho sa IT infrastructure — cloud, CI/CD, infrastructure as code — kung saan hindi ipinapadala ang isang pagbabago kapag hindi ito naberipika. Ang karaniwang trabaho ay panatilihing lean ang mga cloud environment at mabilis ang delivery pipeline; pareho ring standard ang ginagamit sa site na ito. Nasa isang lugar ang lahat ng kalkulasyon, saklaw ng unit test ang mga formula upang suriin ang mga ito laban sa mga nakalathalang loan figure, at may source at petsa ng pagbasa ang bawat datos na galing sa labas. Sumusulat ng mga gabay at nagpapanatili ng calculation engine.',
  },

  reviewer: {
    role: 'Tagasuri ng pinansyal',
    bio: 'Binabasa ang financial content ng isang gabay bago ito ipublish: ang mga datos, ang mga assumption sa likod ng mga ito, at ang mga pinagmulan nila. Binubuo ng may-akda ang calculation engine; binabasa ng reviewer ang resulta mula sa kabilang panig, ang panig ng isang taong humahawak ng pera kaysa code. Lumalabas lamang ang kanyang pangalan sa mga gabay na sinuri niya.',
  },

  nav: {
    tools: 'Mga tool',
    guides: 'Mga gabay',
    sources: 'Mga pinagkukunan',
    about: 'Tungkol',
  },

  footer: {
    taglineNote:
      'Isang nakasulat na formula ang bawat isa, at ikaw ang may hawak ng bawat assumption.',
    calculatorsHeading: 'Mga calculator',
    siteHeading: 'Website',
    calculators: {
      'mortgage-payment': 'Bayad sa mortgage',
      'amortization-calculator': 'Iskedyul ng amortisasyon',
      'rent-vs-buy': 'Upa o pagbili',
      'compound-interest': 'Compound interest',
      'net-pay': 'Netong sahod',
      'income-tax': 'Pederal na buwis sa kita',
      'debt-payoff': 'Pagbabayad ng utang',
      'debt-snowball': 'Snowball',
      'debt-avalanche': 'Avalanche',
    },
    links: {
      guides: 'Mga gabay',
      sources: 'Mga pinagkukunan',
      'editorial-team': 'Editorial team',
      about: 'Tungkol',
      contact: 'Makipag-ugnayan',
      privacy: 'Privacy',
      terms: 'Mga tuntunin',
    },
    cookieSettings: 'Mga setting ng cookie',
    note:
      'Naglalathala ang {name} ng kalkulasyon at paliwanag, hindi ng payo sa pananalapi. Ipinapakita ng mga tool ang aritmetika sa likod ng isang numero at ang mga tuntuning ginamit sa aritmetika. Hindi nito sinusuri ang iyong sitwasyon at hindi nito inirerekomenda ang anumang hakbang. Depende sa mga input na ibinibigay mo ang bawat bilang na nilikha ng isang tool — basahin ang mga tuntunin bago umasa sa anumang resulta. © {founded}–{year} {name}.',
  },

  /** Mga string na lumalabas sa higit sa isang pahina.  */
  ui: {
    skipToContent: 'Lumaktaw sa nilalaman',
    home: 'Home',
    breadcrumb: 'Landas ng pahina',
    primaryNav: 'Pangunahin',
    lastChecked: 'Huling sinuri',
    by: 'Ni',
    whereNumbersComeFrom: 'Saan nagmumula ang mga numero',
    minRead: '{n} minutong pagbasa',
    guidesCount: (n: number) => `${n} ${n === 1 ? 'gabay' : 'mga gabay'}`,
    calculate: 'Kalkulahin',
    open: 'Buksan',
    allGuides: 'Lahat ng gabay →',
    readTheGuide: 'Basahin ang gabay',
    guidesThatGoDeeper: 'Mga gabay na mas malalim',
    commonQuestions: 'Mga karaniwang tanong',
    howThisIsCalculated: 'Paano ito kinakalkula',
    whatThisCalculatorDoesNotDo: 'Ang hindi ginagawa ng calculator na ito',
    sources: 'Mga pinagkukunan',
    sourcesNote: 'Ito ang mga pangunahing pinagmulan ng mga datos at paraang ginamit sa gabay na ito.',
    calculatorsBehindThisGuide: 'Mga calculator sa likod ng gabay na ito',
    relatedGuides: 'Iba pang gabay sa paksang ito',
    relatedCalculators: 'Mga kaugnay na kalkulador',
    published: 'Nailathala',
    lastReviewed: 'Huling sinuri',
    reviewedBy: 'Sinuri ni',
    language: 'Wika',
    languageSuggest: 'Mayroon ding bersyon ng pahinang ito sa Tagalog.',
    languageSuggestSwitch: 'Basahin sa Tagalog',
    languageSuggestDismiss: 'Isara',
    switchTheme: 'Palitan ang tema',
    switchToLight: 'Lumipat sa maliwanag na tema',
    switchToDark: 'Lumipat sa madilim na tema',
    /*
      Shown under a field the site filled in from the region the request came
      from. The state is a default, not a fact about the reader, and the
      sentence says so.
    */
    detectedFromIp:
      'Tinantiya ang estado mula sa iyong IP address, kaya maaaring mali ito: ang isang VPN, proxy o mobile network ay maaaring magturo sa ibang estado. Maaari mo pa ring baguhin ang field.',
  },

  newsletter: {
    emailAddress: 'Email address',
    note: 'Mag-unsubscribe sa isang click mula sa anumang isyu. Ginagamit lang ang address para sa liham na ito.',
    placeholder: 'you@example.com',
    subscribe: 'Mag-subscribe',
  },

  home: {
    title: 'Calccents — mga financial calculator na may formula',
    description:
      'Libreng financial calculator para sa mortgage, upa o bili, compound interest, take-home pay, federal tax at utang. Ipinapakita ang bawat formula.',
    socialDescription:
      'Libreng calculator para sa mortgage, upa o bili, interest, sahod, buwis at utang. Kita ang bawat formula.',
    eyebrow: 'Mga financial calculator',
    heading: 'Alamin ang numero bago ka magpasya',
    lede: 'Ang Calccents ay may siyam na libreng financial calculator — bayad sa mortgage, iskedyul ng amortisasyon, pag-upa laban sa pagbili, compound interest, take-home pay, federal income tax, pagbabayad ng utang, snowball at avalanche — at mga gabay na nagpapaliwanag ng aritmetika sa likod ng mga ito. Isinulat ang bawat formula, ikaw ang may hawak ng bawat assumption, at walang pahinang nagsasabi sa iyo kung ano ang gagawin sa resulta.',
    cta: 'Tingnan ang mga calculator',
    calculatorsEyebrow: 'Ang mga calculator',
    calculatorsHeading: 'Anong mga calculator ang nasa site?',
    workHeading: 'Paano ipinapakita ng bawat numero ang kalkulasyon nito?',
    workPoints: [
      'Nasa tabi ng sagot ang formula, sa payak na wika at sa mga simbolo.',
      'Bawat numero ay may pinagmulan at petsa.',
      'Sinasabi ng bawat tool kung ano ang hindi nito ginagawa, sa payak na salita, direkta sa ibaba ng resulta.',
    ],
    workLink: 'Paano nabuo ang site →',
    sampleMonthlyPayment: 'Buwanang pagbabayad',
    samplePrincipalAndInterest: 'Prinsipal at interes',
    samplePropertyTax: 'Buwis sa ari-arian',
    sampleTotalInterest: 'Kabuuang interes',
    calcTitle: 'Subukan: buwanang pagbabayad ng mortgage',
    calcHomePrice: 'Presyo ng bahay',
    calcDown: 'Down payment',
    calcRate: 'Rate ng interes',
    calcTerm: 'Termino',
    calcYears: '{n} taon',
    calcMonthly: 'Buwanang prinsipal at interes',
    calcLoan: 'Halaga ng loan',
    calcTotalInterest: 'Kabuuang interes',
    calcOpen: 'Buksan ang buong calculator',
    calcNote: 'Prinsipal at interes lamang. Ang property tax, insurance at HOA ay nasa buong calculator.',
    statCalculators: 'mga calculator',
    statGuides: 'mga gabay na nagpapakita ng kalkulasyon',
    statLanguages: 'mga wika',
    statSignups: 'mga sign-up upang magamit ang alinman sa mga ito',
    guidesEyebrow: 'Mga gabay',
    guidesHeading: 'Ano ang ipinapaliwanag ng mga gabay?',
    newsletterHeading: 'Gusto mo bang matanggap ang mga kalkulasyon sa iyong inbox?',
    newsletterLede:
      'Isang maikling liham kapag may bagong calculator na na-live o muling sinuri ang kasalukuyan.',
    tldrLabel: 'Sa madaling sabi:',
    faqHeading: 'Ano ang madalas itanong ng mga mambabasa?',
    faq: [
      {
        q: 'Ano ang Calccents?',
        a: 'Ang Calccents ay libreng website na may siyam na financial calculator (bayad sa mortgage, iskedyul ng amortisasyon, pag-upa laban sa pagbili, compound interest, take-home pay, federal income tax, pagbabayad ng utang, snowball at avalanche) at mga gabay na nagpapaliwanag ng aritmetika sa likod ng mga ito. Ipinapakita ng bawat tool ang formula, mga assumption at mga pinagkukunan nito.',
      },
      {
        q: 'May bayad ba ang mga calculator o kailangan ba ng account?',
        a: 'Wala. Libre ang lahat ng calculator at gabay, walang sign-up at walang account. Pinopondohan ng display advertising ang site, at nananatili sa iyong browser ang mga numerong inilalagay mo sa calculator.',
      },
      {
        q: 'Nagbibigay ba ang Calccents ng payong pinansyal?',
        a: 'Hindi. Naglalathala ang site ng mga kalkulasyon at paliwanag, hindi ng mga rekomendasyon. Ipinapakita ng tool ang aritmetika sa likod ng isang numero at ang mga assumption sa likod ng aritmetika; hindi nito sinusuri ang iyong sitwasyon at hindi ito pumipili ng opsyon para sa iyo.',
      },
      {
        q: 'Saan nagmumula ang mga numero?',
        a: 'Nakasulat ang bawat formula sa tabi ng resulta nito, at bawat numerong galing sa labas ng site, gaya ng tax bracket o interest rate, ay may pangunahing pinagkukunan at petsa kung kailan ito sinuri. Nakalista ang lahat sa pahina ng Mga pinagkukunan.',
      },
      {
        q: 'Sino ang sumusulat at nagrerepaso ng mga gabay?',
        a: 'Nakasaad sa bawat gabay ang may-akda, ang petsa ng paglalathala at ang petsa ng huling pagrepaso; kung binasa ito ng isang financial reviewer, nakasaad din ang pangalan niya. Inilalarawan ng pahina ng editorial team kung sino ang sumusuri ng ano.',
      },
    ],
  },

  /*
   * The key visual in the hero and the illustration on each calculator card.
   *
   * The illustrations are drawn as inline SVG from the design tokens, so
   * they follow the light and the dark theme and carry no image request.
   * The alt text is here because the illustration is a picture of a chart,
   * and a screen reader needs to be told what the chart is about.
   */
  illustration: {
    mortgagePayment: 'Isang mortgage balance na unti-unting lumiliit, kasama ang interes na binabayad',
    rentVsBuy: 'Dalawang linya na nagsasalubong: ang gastos ng pag-upa laban sa halaga ng pagmamay-ari',
    compoundInterest: 'Isang balance na mas mabilis na tumataas habang nadaragdag ang interes',
    netPay: 'Isang bar ng gross pay na nahati sa take-home pay at mga deductions na kinuha rito',
    incomeTax: 'Isang stack ng mga bracket ng buwis, mas malaki ang bawat isa kaysa sa nasa ibaba',
    debtPayoff: 'Dalawang set ng mga bar, isa para sa bawat pagkakasunod-sunod ng pagbabayad ng mga utang',
    amortizationSchedule: 'Balanse ng loan na bumababa sa paglipas ng panahon, kasama ang interes at prinsipal',
    debtSnowball: 'Apat na balanse sa isang hanay, ang pinakamaliit ang unang tinutukoy',
    debtAvalanche: 'Apat na balanse sa isang hanay, ang pinakamahal ang unang tinutukoy',
  },

  heroVisual: {
    label: 'Buwanang pagbabayad',
    caption: 'Isang halimbawa na sinusuri, iginuhit ang paraan ng calculator.',
  },

  /*
   * The labels around a result chart.
   *
   * The chart itself is drawn as inline SVG from the numbers the calculator
   * has already worked out, so nothing is re-computed for the picture and
   * the picture cannot disagree with the figures above it.
   */
  chart: {
    months: 'Mga buwan',
    years: 'Mga taon',
    start: 'Ngayon',
    end: 'Wakas',
    empty: 'Lalabas ang tsart kapag may datos na maaaring iguhit.',
  },

  toolsIndex: {
    title: 'Mga libreng financial calculator',
    description:
      'Siyam na libreng calculator: mortgage, amortisasyon, upa o bili, compound interest, take-home pay, buwis at utang. Ipinapakita ng bawat isa ang formula.',
    heading: 'Mga libreng financial calculator',
    lede: 'Ipinapakita ng bawat calculator ang formula na ginagamit nito, nakalista ang mga assumption sa likod ng resulta, at malinaw na sinasabi kung ano ang hindi nito ginagawa. Walang resultang humihingi ng email address o ng account.',
    whatTheseAre: 'Ano ang mga tool na ito',
    whatTheseAreBody: [
      'Mga aritmetikong tool ito. Kinukuha nila ang mga datos na ibinibigay mo, nag-aaplay ng nakalathalang formula, at ibinabalik ang resulta kasama ang kalkulasyon. Ang mortgage calculator dito ay hindi nakakaalam ng iyong credit score, iyong kita, o kung aling lender ang nag-aalok ng kung ano ngayong linggo, at hindi nito susubukang hulaan.',
      'Ang dahilan ay simple: ang numerong magagawa mong suriin ay mas mahalaga kaysa sa numerong pinili ng iba para sa iyo. Ipinapakita ng bawat tool dito ang formula sa mga simbolo, nagbibigay ng link sa mga pangunahing pinagmulan ng paraan, at may petsa ng pagsusuri upang makita mo kung kailan ito huling sinuri.',
    ],
  },

  guidesIndex: {
    title: 'Mga gabay',
    description:
      '{guideCount} gabay sa aritmetika ng mortgage, pag-upa o pagbili, compound interest, sahod, income tax at utang, bawat isa ay may formula, mga palagay at mga pinagmulan.',
    heading: 'Mga gabay',
    lede: 'Malalim na paliwanag sa aritmetika at mga assumption sa likod ng mga calculator. Ipinapakita ng bawat gabay ang formula, nagbibigay ng link sa mga pangunahing pinagmulan, at may petsa ng pagsusuri.',
    missingHeading: 'May kulang ba?',
    missingBody:
      'Isinulat ang mga gabay batay sa aritmetikang mahirap sundan ng mga mambabasa. Kung walang saklaw na konseptong pinansyal dito, sabihin sa amin kung alin at ano ang nakikita mong nakakalito.',
    suggestTopic: 'Magmungkahi ng paksa',
    groups: {
      home: 'Tahanan at mortgage',
      money: 'Sahod, buwis at utang',
      renting: 'Pag-upa at pagmamay-ari',
      investing: 'Pamumuhunan',
    },
  },

  guide: {
    sourcesTitle: 'Mga pinagkukunan',
    sourcesNote: 'Ito ang mga pangunahing pinagmulan ng mga datos at paraang ginamit sa gabay na ito.',
  },

  about: {
    title: 'Tungkol',
    description:
      'Ano ang site na ito, paano ito ginawa, at anong mga patakaran ang sinusunod nito upang mapatunayan ang bawat numero dito.',
    heading: 'Tungkol sa {name}',
    lede: 'Naglalathala ang {name} ng mga financial calculator at ng mga paliwanag sa mga ito. Maliit na site ito na may iisang layunin: magbigay ng numerong maaari mong suriin, kasama ang kalkulasyong pinagmulan nito.',
    isHeading: 'Ano ang site na ito',
    isBody: [
      'Siyam na calculator, {guideCount} gabay, at ang pangunahing pinagmulan sa likod ng mga ito. Ginagamit ng mga calculator ang mga numerong ibinibigay mo at inilalapat ang isang nailathalang formula: ang amortization formula para sa mortgage at para sa iskedyul ng pautang, ang buwan-buwang paghahambing ng gastos sa pag-upa at sa pagbili ng bahay, ang compound interest formula para sa balanse ng ipon, at ang aritmetika ng pagbabayad ng utang sa alinmang paraan, buwis sa kita at take-home pay.',
      'Pinopondohan ang site ng display advertising, at iyon ang humuhubog sa pagkakagawa nito. Mabilis mag-load ang mga pahina at kaunti ang JavaScript, kaya kasimbilis sumagot ang calculator sa lumang telepono gaya ng sa computer. Walang calculator na humihingi ng email address, at walang resultang nakatago.',
    ],
    isNotHeading: 'Ano ang hindi site na ito',
    isNotBody: [
      'Hindi ito isang brokerage, hindi tumatanggap ng mga aplikasyon, at hindi kumikita ng komisyon mula sa sinumang nag-click. Walang sponsored placement, affiliate link o lead form. Ang advertising ay display advertising lamang, ibig sabihin, ang tanging ibinabayad ng mambabasa sa kanyang pagbisita ay ang kanyang pansin.',
      'Walang tool dito ang nagsusuri sa iyong mga kalagayan. Ang mortgage calculator na nagbabalik ng “maglagay ng 20%” ay mali sa karamihan ng mga pagkakataon, dahil depende ang tamang sagot sa mga bagay na hindi nakikita ng pahina: ang iyong iba pang naipon, ang iyong trabaho, at ang iyong kakayahang tiisin ang isang masamang buwan. Kaya nagkakalkula ang bawat tool at doon na humihinto.',
    ],
    rulesHeading: 'Ang mga patakaran na sinusundan ng site',
    rules: [
      {
        label: 'Ipinapakita ng bawat tool ang mga limitasyon nito.',
        body: 'Sa ilalim ng bawat resulta ay may block na nakalista kung ano ang hindi ginagawa ng tool, sa parehong mga salita sa bawat pahina.',
      },
      {
        label: 'May nakasaad na pinagmulan ang bawat datos na galing sa labas.',
        body: 'Naka-link sa pangunahing pinagmulan ang mga gabay at may kasamang petsa kung kailan binasa ang datos. Ipinapakita nang buo ang sariling kalkulasyon ng site.',
      },
      {
        label: 'May petsa ng pagsusuri ang bawat pahina.',
        body: 'Kapag matagal nang hindi nasusuri ang isang gabay, sinasabi iyon ng gabay mismo.',
      },
      {
        label: 'Mga draft ng AI, pagsusuri ng tao.',
        body: 'Tumutulong ang mga drafting tool sa pagsulat. Bawat pahinang inilathala ay binasa ng isang tao na sumuri sa aritmetika, sa mga yunit at sa mga pahayag.',
      },
    ],
    whoHeading: 'Sino ang nagpapatakbo nito',
    whoBody:
      '{name}. {bio} {reviewerName} ang nagbabasa ng nilalamang pinansyal ng mga gabay bago ilathala ang mga ito. Itinatakda ng {whoEditorialLink} kung ano ang sinusuri bago mag-online ang isang pahina, at {whoCodeLink}: ang mga formula, unit test, at pagsusuri na humahadlang sa paglabas kapag may sirang pahina.',
    whoEditorialLink: 'pahina ng editoryal',
    whoCodeLink: 'pampubliko ang code',
    howHeading: 'Paano gumagana ang mga calculator',
    howBody:
      'Gumagana ang aritmetika sa iyong browser. Walang server na tumatanggap ng mga numerong ini-type mo, at walang bahagi ng kalkulasyon na ipinapadala sa kahit sino. Isinasagawa ang mga formula nang isang beses sa iisang lugar, at saklaw ng unit test na naghahambing sa kanila sa mga kilalang inilathalang numero ng loan at sa mga invariant na kailangan ng matematika — na ang kabuuan ng iskedyul ay katumbas ng halagang hiniram, na eksaktong zero ang loan kapag natapos ito, at na ang balanseng walang interes ay lumalaki lamang sa mga deposito.',
    correctionsHeading: 'Mga pagwawasto',
    correctionsBody:
      'Kung may maling numero, patay na source link, o pahinang nakakasalungat sa sarili, depekto iyon at dapat itong ayusin. Sinasabi ng {contactLink} kung paano ito iulat, at ang bawat pagwawasto ay nagreresulta sa binagong petsa ng pagsusuri sa halip na tahimik na pag-edit.',
    contactLink: 'pahina ng pakikipag-ugnayan',
  },

  contact: {
    title: 'Makipag-ugnayan',
    emailLine: 'I-email ang {email}.',
    description:
      'Paano makipag-ugnayan sa site para sa maling numero, sirang link, nawawalang paksa, o problema sa advertising.',
    heading: 'Makipag-ugnayan',
    lede: 'Isang address, binabasa ng tao. Ang mga sagot ay tumatagal ng ilang araw, karaniwang mas mahaba sa mga unang linggo matapos mailathala ang isang pahina.',
    worthHeading: 'Sulit na isulat',
    worth: [
      {
        label: 'Hindi tama ang numero.',
        body: 'Kung hindi tumutugma ang isang pigura sa pahina sa sarili mong kalkulasyon, ipadala ang mga input na ginamit mo at ang numerong nakuha mo. Ito ay isang pagkakamali at titingnan ito.',
      },
      {
        label: 'Nasira o patay na link ng pinagmulan.',
        body: 'Sinusuri ang mga pinagmulan sa isang iskedyul, ngunit maaaring masira ang isang link sa pagitan ng mga pagsusuri.',
      },
      {
        label: 'Isang paksang nawawala.',
        body: 'Isinulat ang mga gabay tungkol sa aritmetikang pinakamahirap para sa mga mambabasa, kaya ang kulang na paksa ay kadalasang kulang din sa aritmetikang iyon.',
      },
      {
        label: 'Problemang pang-advertisement.',
        body: 'Ang advertisement na mapanloko, sumisira sa pahina, o tumatakip sa nilalaman ay sulit iulat. Ang site ay pinopondohan ng display advertising, kaya sineseryoso ang ganitong uri ng ulat.',
      },
    ],
    nextHeading: 'Ano ang susunod',
    nextBody:
      'Tinutugma ang isang naiulat na pigura sa pinagmulan, at binabago ang pahina kung mali ang pigura. Inililipat ang petsa ng pagsusuri sa pahina kapag sinusuri ang nilalaman, mayroon man itong binago o wala, upang ipakita sa iyo kung kailan huling binasa ng isang tao ang pahina.',
  },

  /**
   * The contact form.
   *
   * The statuses are keyed rather than ordered, because the script picks
   * one by key and the page carries all of them.
   */
  contactForm: {
    heading: 'Magsulat ng mensahe',
    lede: 'Ipinapadala ng form ang mensahe sa taong nagbabasa ng site na ito, at ipinapadala ang sagot sa address na isinusulat mo rito.',
    nameLabel: 'Iyong pangalan',
    emailLabel: 'Ang iyong email address',
    subjectLabel: 'Tungkol sa ano',
    messageLabel: 'Ang iyong mensahe',
    submit: 'Ipadala ang mensahe',
    note: 'Ipinapadala ang mensahe sa email at binabasa ito ng isang tao.',
    statuses: [
      { key: 'sent', text: 'Naipadala ang mensahe. Darating ang sagot sa address na isinulat mo.' },
      { key: 'email', text: 'Mukhang hindi kumpleto ang email address na iyon. Suriin ito at ipadala muli ang mensahe.' },
      { key: 'fields', text: 'Kailangan ng laman ang bawat field.' },
      { key: 'rate', text: 'Maraming mensahe ang ipinadala mula sa address na ito sa maikling panahon. Maghintay ng isang minuto at ipadala itong muli.' },
      { key: 'failed', text: 'Hindi naabot ang mensahe. Sumulat sa address sa itaas sa halip.' },
    ],
  },

  sourcesPage: {
    title: 'Mga pinagkukunan',
    description:
      'Bawat pangunahing pinagmulang ginagamit ng site na ito para sa mga numero at metodolohiya nito, at kung bakit kasama rito ang bawat isa.',
    heading: 'Mga pinagkukunan',
    lede: 'Bawat numero sa site na ito ay mula sa isa sa mga organisasyon sa ibaba, o mula sa aritmetikang ipinapakita nang buo ng site. Walang sinipi mula sa isang blog post, buod, o pangalawang pagkakasaysay.',
    whyHeading: 'Bakit may listahan ng mga pinagmulan',
    whyBody: [
      'Ang isang numero nang walang pinagmulan ay isang pahayag lamang. Isinusulat ang mga pahinang ito para sa mga taong gustong suriin mismo ang aritmetika, na posible lamang kung isang click lang ang orihinal na datos. Kaya\'t may sariling listahan ng mga pinagmulan ang bawat gabay, at ang pahinang ito ang index ng lahat ng mga iyon.',
      'Sadyang makitid ang tuntuning sinusunod ng site: mga ahensiya ng pamahalaan, ang regulator ng securities, ang sentral na bangko at ang mga GSE ng mortgage. Kapag galing sa isang komersyal na survey ang isang numero, sinasabi iyon ng pahina at pinapangalanan ang survey.',
    ],
    howHeading: 'Paano ginagamit ang mga pinagmulan',
    how: [
      {
        label: 'Mga metodolohiya at formula',
        body: 'mula sa ahensiya na naglathala ng metodolohiya. Nakalagay ang formula ng amortization sa sariling gabay ng CFPB; ang mga tuntunin sa compounding frequency ay mula sa glossary ng SEC; at ang mga tax threshold ay mula sa taunang inflation adjustment ng IRS.',
      },
      {
        label: 'Nakalathalang statistic',
        body: 'mula sa ahensiya ng estadistika na naglabas nito, kasama ang petsa kung kailan binasa ang numero.',
      },
      {
        label: 'Mga rate ng merkado',
        body: 'mula sa survey na naglathala nito, at may petsa ang mga ito sa pahina, dahil ang rate mula sa ibang buwan ay ibang numero.',
      },
      {
        label: 'Mga numero ng estado',
        body: 'mula sa Tax Foundation, na nagtitipon ng mga brackets ng buwis sa kita mula sa mga batas at mga anyo ng bawat estado, at ang mga rates ng buwis sa property mula sa American Community Survey na ini-publish nito. Ang mga talahanayan para sa head of household, ang deduction para sa federal income tax na bayad at ang mga credit ng estado ay mula sa mga return at tagubilin ng mga estado mismo.',
      },
    ],
    sources: [
      {
        label: 'Consumer Financial Protection Bureau (CFPB) — mortgage, consumer credit',
        url: 'https://www.consumerfinance.gov/',
      },
      {
        label: 'Internal Revenue Service (IRS) — tax bracket, adjustment sa inflation, mga patakaran sa pagreretiro',
        url: 'https://www.irs.gov/',
      },
      {
        label: 'Social Security Administration (SSA) — rate ng payroll tax, wage base, taunang limitasyon',
        url: 'https://www.ssa.gov/',
      },
      {
        label: 'Freddie Mac — Primary Mortgage Market Survey (PMMS)',
        url: 'https://www.freddiemac.com/pmms',
      },
      {
        label: 'Fannie Mae — pananaliksik at pagsusuri sa merkado',
        url: 'https://www.fanniemae.com/research-and-insights',
      },
      {
        label: 'Department of Housing and Urban Development (HUD) — FHA, HECM, fair housing',
        url: 'https://www.hud.gov/',
      },
      {
        label: 'Bureau of Labor Statistics (BLS) — Consumer Price Index',
        url: 'https://www.bls.gov/cpi/',
      },
      {
        label: 'Federal Reserve Board — datos ng interest rate (H.15)',
        url: 'https://www.federalreserve.gov/releases/h15/',
      },
      {
        label: 'Securities and Exchange Commission (SEC) — Investor.gov',
        url: 'https://www.investor.gov/',
      },
      {
        label: 'Federal Reserve Bank of St. Louis (FRED) — serye ng datos pang-ekonomiya',
        url: 'https://fred.stlouisfed.org/',
      },
      {
        label: 'Bureau of Labor Statistics — calculator ng CPI at mga talahanayan ng datos',
        url: 'https://www.bls.gov/data/',
      },
      {
        label: 'Tax Foundation — Mga Rate at Bracket ng Individual Income Tax ng mga Estado, 2026',
        url: 'https://taxfoundation.org/data/all/state/state-income-tax-rates-2026/',
      },
      {
        label: 'Tax Foundation — Mga Buwis sa Ari-arian ayon sa Estado at County, 2026',
        url: 'https://taxfoundation.org/data/all/state/property-taxes-by-state-county/',
      },
      {
        label: 'Tax Foundation — Facts & Figures 2026, mga rate ng individual income tax ng mga estado noong 28 Abril 2026',
        url: 'https://taxfoundation.org/data/all/state/2026-state-tax-data/',
      },
      {
        label: 'National Conference of State Legislatures (NCSL) — earned income tax credit at child tax credit ng estado',
        url: 'https://www.ncsl.org/human-services/',
      },
      {
        label: 'Tax Policy Center — mga bayarin at credit sa buwis ng estado',
        url: 'https://taxpolicycenter.org/',
      },
      {
        label: 'Prenatal-to-3 Policy Impact Center — mga patakaran sa tax credit ng bata sa estado',
        url: 'https://pn3policy.org/',
      },
    ],
  },

  editorial: {
    title: 'Editorial team',
    description:
      'Sino ang nagsusulat ng mga gabay, sino ang nagsusuri sa kanila, at ano talaga ang sinusuri bago mag-publish ang isang pahina.',
    heading: 'Editorial team',
    lede: 'Isang tao ang nagsusulat ng mga gabay. Isa pang tao ang nagbabasa ng materyal na pinansyal ng bawat gabay bago ito ilabas. Sinasabi ng pahinang ito kung sino sila, ano ang sinusuri ng pagsusuri, at ano ang maaari mong i-check mismo.',
    authorEyebrow: 'May-akda',
    reviewerEyebrow: 'Tagasuri ng pinansyal',
    checkEyebrow: 'Ano ang maaari mong i-check',
    checkHeading: 'Pampublikong aritmetika',
    checkBody:
      'Nasa pampublikong repository ang code ng bawat calculator, kasama ang mga formula na ginagamit nito, ang mga unit test na nagsusuri sa kanila laban sa mga kilalang nai-publish na pigura, at ang mga tseke na humahadlang sa paglabas ng isang bersyon kapag may sirang pahina. Hindi mo kailangang tiwalaan ang mga numero nang walang nakikita, at hindi mo kailangang magtanong.',
    openRepository: 'Buksan ang repository',
    twoNamesHeading: 'Dalawang pangalan, dalawang trabaho',
    twoNamesBody: [
      'Isang pangalan ang nagsusulat ng mga gabay at nagpapanatili ng calculation engine. Isa naman ang nagbabasa ng financial content ng isang gabay bago ito ilathala, na sinusuri ang mga numero, ang mga assumption sa likod nito, at ang mga pinagmulan nito. Hiwalay ang dalawang trabaho nang may layunin: ang taong sumusulat ng isang gabay ay hindi ang taong nagbibigay ng final read dito.',
      'Kapag may pangalan ng reviewer ang isang gabay, siya ang taong nagsuri nito, at lumalabas ang pangalan sa gabay na iyon lamang. Ang pagsusuri ay isang pahayag tungkol sa isang partikular na pahina, kaya nakakabit ito sa pahina, hindi sa buong site.',
      'Inilalarawan ng natitirang bahagi ng pahinang ito ang sinusuri ng review at ang maaaring i-verify ng isang mambabasa nang hindi nagtatanong kaninuman.',
    ],
    reviewHeading: 'Ano ang sinusuri ng review',
    reviewIntro:
      'Bago ilathala ang isang gabay, dumadaan ang reviewer sa parehong listahan sa bawat pagkakataon:',
    review: [
      {
        label: 'Ang aritmetika.',
        body: 'Sinusuri ang bawat formula laban sa pinagmulan nito, at muling kinakalkula mula sa simula ang worked example sa teksto. Kapag lumalabas din ang numero sa code, pinaghahambing ang dalawa.',
      },
      {
        label: 'Ang mga unit.',
        body: 'Mga porsyento laban sa mga decimal, mga buwan laban sa mga taon, dolyar laban sa libu-libong dolyar. Karamihan sa mga kamalian sa isang pinansyal na dokumento ay error sa yunit.',
      },
      {
        label: 'Ang mga edge case.',
        body: 'Isang zero rate, isang zero term, isang negatibong halaga. Sinusuri ang bawat isa upang magbigay ng makatuwirang sagot sa halip na error message.',
      },
      {
        label: 'Ang pananalita.',
        body: 'Hindi dapat sabihin ng pahina sa mambabasa kung ano ang gagawin. Ipinaliliwanag nito ang ibig sabihin ng isang numero at kung saan ito nakadepende, at doon ito humihinto. Isinusulat muli ang gabay na nagrerekomenda ng isang hakbang.',
      },
      {
        label: 'Ang mga pinagmulan.',
        body: 'Binubuksan ang bawat link, sinusuri kung sinusuportahan nito ang claim na nakakabit dito, at nilalagyan ng petsa.',
      },
    ],
    toolsHeading: 'Kung paano ginagamit ang mga drafting tool',
    toolsBody: [
      'Tumutulong ang mga drafting tool sa pagsulat ng prosa. Hindi nila ipinapasya kung ano ang nakasulat sa isang pahina. Isang tao ang sumusulat o sumusuri sa bawat bilang, bawat formula, at bawat claim, at walang pahinang inilalathala nang hindi muna dumadaan sa pagsusuri sa itaas. Ang tool na gumawa ng kapani-paniwala pero maling bilang ang eksaktong uri ng bagay na hinuhuli ng prosesong ito.',
      'Hindi lamang tao ang sumusuri. May unit test ang calculation engine na tumatakbo sa bawat pagbabago at humahadlang sa release kapag may bilang na gumalaw: kailangang tumugma ang kabuuan ng amortization schedule sa halagang hiniram, kailangang eksaktong zero ang pagtatapos ng loan, at kailangang magkatugma ang projection para sa bawat yugto sa closed-form formula sa bawat compounding frequency. Hindi maaaring mabigo ang isang bahagi ng prosa sa ganitong paraan. Maaari naman sa formula, at kapag nangyari iyon, humihinto ang build.',
    ],
    datesHeading: 'Mga petsa ng pagsusuri',
    datesBody:
      'Nakakabit sa bawat guide ang petsa kung kailan ito huling sinuri. Ang guide na nakadepende sa datos mula sa labas ay sinusuri nang hindi bababa sa dalawang beses sa isang taon; ang guide na nagpapaliwanag ng aritmetika ay sinusuri kapag nagbago ang formula sa likod nito, at sa anumang kaso, isang beses sa isang taon. Kapag sinuri ang isang pahina, nagbabago ang petsa nito, mayroon man itong binago o hindi, upang ipakita sa iyo kung kailan huling binasa ng isang tao ang pahina.',
    correctionsHeading: 'Mga pagwawasto',
    correctionsBody:
      'Hayag na ginagawa ang mga pagwawasto. Kapag naitama ang isang pahina, nananatiling updated ang petsa ng pagsusuri nito at inilalarawan ang pagwawasto sa contact thread na pinagmulan nito. Ang guide na may maling bilang ay isang depekto sa pagsusuri, hindi sa pagsulat, at ang proseso ng pagsusuri ang binabago.',
    contactLink: 'makipag-ugnayan',
  },

  privacy: {
    title: 'Privacy',
    description:
      'Ang kinokolekta ng site na ito, ang hindi nito kinokolekta, at kung sinong mga advertising at analytics provider ang lumalabas sa mga pahina.',
    heading: 'Privacy',
    lede: 'Sa maikling bersyon: nananatili sa browser mo ang mga bilang na inilalagay mo sa calculator, at walang sariling tracking cookie ang site.',
    calculatorsHeading: 'Kung ano ang ginagawa ng mga calculator sa iyong input',
    calculatorsBody:
      'Wala. Tumatakbo ang aritmetika sa browser mo gamit ang JavaScript na na-download kasama ang pahina. Hindi ipinapadala kahit saan ang mga halagang inilalagay mo, hindi iniingatan, at hindi nakikita ng site o ng sinumang iba. Kapag isinara mo ang tab, mawawala ang mga ito.',
    stateHeading: 'Ang iyong estado',
    stateBody:
      'Dalawa sa mga calculator ay nangangailangan ng state figure: ang calculator ng federal income tax, na nagdaragdag ng state income tax sa federal tax, at ang calculator ng rent versus buy, na may kasamang property tax sa halaga ng pag-aari ng bahay. Kapag binuksan ang isa sa mga pahinang iyon, tinitingnan ng site kung saang estado galing ang request. Ang sagot ay mula sa network na nagha-serve ng site, na binabasa ang state mula sa address ng request, at ginagamit ito para punan ang isang field. Walang ibang nangyayari rito: hindi ini-store ang sagot, hindi ito sinusulatan sa cookie, at hindi ito ipinapadala sa Google o sa page analytics ng hosting provider. Ang state ay approximate — maaaring magturo ang VPN, proxy o mobile network sa maling estado — at ang field na pinupunan ay maaaring baguhin o burahin; kung gayon, pinapanatili ng pahina ang numero na iyong inilagay.',
    cookiesHeading: 'Mga cookies',
    cookiesBody:
      'Walang sariling cookies na itinatakda ng {name}. Ang analytics ng mismong site ay tumatakbo sa Google Analytics 4, na ini-serve ng Google mula sa sarili nitong mga domain at nag-i-store ng first-party identifier sa iyong browser para maihiwalay ang isang visit mula sa susunod. Hindi ito ginagamit para sa advertising at hindi ito ibinabahagi sa ibang site. Ang page analytics ng hosting provider ay walang itinatakda sa iyong browser: walang cookie, walang local storage, at walang anumang uri ng identifier.',
    advertisingHeading: 'Patalastas',
    advertisingBody:
      'Pinopondohan ng display advertising ang site na ini-serve ng Google AdSense. Maaaring magtakda ng cookies o gumamit ng katulad na mga teknolohiya ang Google at ang mga partner nito para mag-serve at sukatin ang advertising, at maaaring gamitin ang mga ito para mag-serve ng ads batay sa iyong mga dating pagbisita sa site na ito o sa iba pang website. Maaari mong suriin at baguhin ang iyong mga pagpipilian sa {adsSettingsLink}, at ang sariling explainer ng Google kung paano nito ginagamit ang data mula sa mga site at app na gumagamit ng mga serbisyo nito ay nasa {policiesLink}.',
    adsSettingsLink: 'Google Ads Settings',
    policiesLink: 'policies.google.com',
    analyticsPoliciesLink: 'policies.google.com',
    analyticsHeading: 'Analytics',
    analyticsBody:
      'Ini-record ang page views gamit ang Google Analytics 4, na ini-serve ng Google mula sa googletagmanager.com. Limitado ang ginagamit na data sa mismong pahina, referring source, at pangkalahatang lokasyon sa antas ng bansa o lungsod; pinuputol ang IP address sa halip na ito ay i-store nang buo. Ginagamit ito para bilangin ang mga visit at matukoy kung aling mga pahina ang binabasa. Ang sariling explainer ng Google kung paano nito ginagamit ang data mula sa mga site at app na gumagamit ng mga serbisyo nito ay nasa {analyticsPoliciesLink}. Tumatakbo ang script sa bawat pahina sa consent mode. Para sa mambabasa sa European Economic Area, United Kingdom o Switzerland, nagsisimula ito nang nakapatay ang cookie: hangga\'t hindi ka pumapayag sa consent message ng Google, o kung tumanggi ka, wala itong itinatakda o binabasang cookie at ang ipinapadala lang nito sa Google ay isang cookieless na senyas na may binuksang pahina, nang walang identifier na nag-uugnay sa isang pagbisita sa susunod; ginagamit ng Google ang mga senyas na ito para tantiyahin ang mga pagbisitang hindi nito mabilang. Kapag pumayag ka, bubuksan ng analytics ang cookie nito. Sa ibang bansa, bukas ang analytics cookie mula sa unang pahina.',
    hostingAnalyticsHeading: 'Hosting at page performance',
    hostingAnalyticsBody:
      'Naka-host ang site sa Cloudflare, at ang sariling Web Analytics ng Cloudflare ay tumatakbo sa bawat pahina. Isang maliit na script na ini-serve mula sa static.cloudflareinsights.com ang sumusukat sa page view: kung aling pahina ang binuksan, kung saan galing ang visit, kung anong browser at operating system ang ginamit, kung saang bansa galing ang request, at gaano katagal bago ma-load ang pahina. Ginagamit ang IP address sa edge ng Cloudflare para matukoy ang bansa at ito ay itinatapon doon sa halip na i-store. Walang cookie na itinatakda ng script, walang isinusulat sa local storage, at walang identifier na maaaring sundan ka mula sa isang pahina sa susunod. Ang resulta ay bilang ng page views at visit, at sukat kung mabilis mag-load ang mga pahina. Dahil wala itong iniimbak, hindi nito hinihintay ang tanong tungkol sa cookie. Hindi binibilang ang mga mambabasa sa European Union: hindi nilo-load ang script para sa kanila.',
    newsletterHeading: 'Newsletter',
    newsletterBody:
      'Kung mag-subscribe ka sa newsletter, ipinapadala ang address na iyong inilagay sa Buttondown, ang serbisyo na nagpapadala ng mail, at ini-store ito doon para maipadala ang newsletter. Ginagamit lamang ang address na iyon para sa newsletter, at may unsubscribe link ang bawat isyu.',
    appHeading: 'Ang mobile app',
    appBody:
      'Mayroon ding app ang {name} para sa Android at iPhone, na may parehong mga calculator at gabay sa loob nito. Tumatakbo ang mga kalkulasyon sa telepono, nang walang koneksyon, at ang mga halagang inilalagay mo ay hindi ipinapadala kahit saan at hindi iniimbak. Walang advertising at walang analytics ang app, hindi ito humihingi ng account, hindi nito hinihingi ang lokasyon mo, at hindi nito inaalam ang iyong estado. Dalawang setting ang itinatago nito sa telepono, ang wika at ang maliwanag o madilim na tema na pinili mo; hindi ipinapadala sa amin ang mga ito. Ang link sa pahinang wala sa app, gaya ng contact form o ng patakarang ito, ay nagbubukas ng website na ito sa browser mo, at doon nalalapat ang iba pang bahagi ng pahinang ito. Inilalarawan ng mga seksyon tungkol sa iyong estado, cookies, advertising, analytics, at hosting ang website, hindi ang app.',
    contactHeading: 'Ang contact form',
    contactBody:
      'Kung magsusulat ka ng mensahe sa pamamagitan ng contact form, ipapadala sa email ang pangalan, email address, subject, at mismong mensahe sa taong nagpapatakbo ng site, at ito ay itatago sa mailbox na iyon. Mula sa site na ito ibinibigay ang form at napupunta ang tugon sa address na isinulat mo, upang maaari mong ipagpatuloy ang usapan. Walang ipinapadala ang form sa Google at walang sariling cookie na itinatakda; ang advertising at analytics na inilarawan sa itaas ay bahagi ng buong pahina at sumusunod sa pagpiling ipinaliliwanag sa ibaba. Walang itinatago ang site mismo sa isinusulat mo, at hindi ipinapasa ang mensahe sa kaninuman.',
    thirdPartyHeading: 'Mga link ng third-party',
    thirdPartyBody:
      'Nag-u-link ang mga gabay sa pangunahing mapagkukunan — mga ahensya ng pamahalaan, ang SEC, ang Federal Reserve. May sariling privacy policy ang mga site na iyon, na hindi kontrolado ng site na ito at hindi pa binabasa para sa iyo.',
    changesHeading: 'Mga pagbabago',
    changesBody:
      'Kung magbago ang mga provider sa itaas, magbabago rin ang pahinang ito kasama nila. Ang petsa sa ibaba ng pahina ay ang petsa kung kailan huling sinuri ang tekstong ito.',
    consentHeading: 'Ang iyong pagpili',
    consentBody:
      'Ang tanong tungkol sa cookie ay itinatanong ng consent message ng Google, isang consent platform na sertipikado sa ilalim ng IAB Transparency and Consent Framework, at doon lamang kung saan ito hinihingi ng batas: sa European Economic Area, United Kingdom at Switzerland. Doon, hangga\'t hindi ka sumasagot, walang itinatakdang cookie ang Google Analytics at naghahatid ang Google ng advertising ayon sa sagot mo; iniimbak ng mensahe ng Google ang sagot mo sa iyong browser, at muling binubuksan ito ng link na “Mga setting ng cookie” sa footer. Sa ibang lugar walang itinatanong: tumatakbo ang advertising at ang analytics cookie mula sa unang pahina, at mababago mo kung paano isinasapersonal ng Google ang mga ad sa Google Ads Settings. Sa alinmang kaso, hindi nilo-load ang page analytics ng hosting provider para sa mambabasa sa European Union. Ang estadong inilarawan sa itaas ay binabasa sa dalawang pahina ng calculator at hindi bahagi ng pagpiling ito: walang cookie na itinatakda para rito at walang anumang tungkol dito ang umaabot sa isang analytics provider.',
    lastReviewed: 'Huling sinuri: {date}.',
  },

  terms: {
    title: 'Mga tuntunin',
    description:
      'Ang mga tuntunin kung saan inilalathala ang site na ito, ang saklaw at hindi saklaw ng mga calculator nito, at ang hangganan ng maaari nitong ipangako.',
    heading: 'Mga tuntunin ng paggamit',
    lede: 'Malinaw na tuntunin para sa isang site na naglalathala ng kalkulasyon sa halip na mga rekomendasyon.',
    providesHeading: 'Ang ibinibigay ng site na ito',
    providesBody:
      'Nagla-publish ang {name} ng mga calculator at nakasulat na paliwanag ng aritmetika sa likod nila. Inilalapat ng mga calculator ang mga nakalathalang formula sa mga halagang ibinibigay mo at ibinabalik ang resulta kasama ang pagkalkula. Iyon lamang ang buong serbisyo.',
    notProvidesHeading: 'Ano ang hindi ibinibigay ng site na ito',
    notProvidesBody: [
      'Walang anuman dito ang payo sa pananalapi, buwis, batas, o pamumuhay, at walang anuman dito ang rekomendasyong bumili, magbenta, maghawak, mag-upa, magkaroon ng ari-arian, mag-refinance, o pumirma sa kahit anuman. Ang resulta ay nagpapakita ng mga input na ipinasok mo at ang formula sa pahina. Kapag binago mo ang isang input, nagbabago rin ang resulta; iyon ang dahilan kung bakit ito kalkulasyon at hindi konklusyon.',
      'Hindi nakikita ng calculator ang iyong pananalapi, kita, kredito, timeframe o pagpapahalaga sa panganib, at hindi nito tinatangkang hulaan ang mga ito. Magkakaroon ng iba’t ibang konklusyon ang dalawang tao na may parehong input at magkakaibang kalagayan, at hindi tungkulin ng calculator na sabihin kung alin sa kanila ang tama.',
    ],
    figuresHeading: 'Mga numero, pinagmulan, at petsa',
    figuresBody:
      'Kapag galing sa panlabas na pinagmulan ang isang numero, nagli-link ang pahina sa pinagmulang iyon at ibinibigay ang petsa kung kailan ito binasa. Nagbabago ang panlabas na datos: binabago ang mga tax threshold, ang mga nailathalang rate at opisyal na istatistika. Tama ang numero sa isang pahina sa petsa ng pagsusuri ng pahinang iyon at hindi na pagkatapos nito, at nakalagay doon ang petsa ng pagsusuri upang makita mo kung gaano na ito luma.',
    errorsHeading: 'Mga error',
    errorsBody:
      'Isinasagawa ang mga kalkulasyon sa isang lugar lamang, at sinusuri. Gayunpaman, posible pa ring magkamali. Kung makita mo ang isa, ipinapaliwanag ng contact page kung paano ito iulat, at inaayos ang mga naiulat na depekto at ina-update ang petsa ng pagsusuri.',
    advertisingHeading: 'Patalastas',
    advertisingBody:
      'Pinopondohan ng display advertising ang site. Ang mga patalastas ay inihahain ng third party at hindi kontrolado ng site. May label ang mga patalastas at pinaghihiwalay mula sa sariling nilalaman ng site. Walang advertiser ang nagbabayad para sa isang pahina, placement, placement sa resulta ng paghahanap, o pagbanggit ng produkto sa isang guide.',
    useHeading: 'Paggamit ng site',
    useBody:
      'Inilathala ang site para sa personal na paggamit. Maaari mong basahin, i-print, at mag-link dito. Hindi mo maaaring i-republish ang malaking bahagi ng mga guide bilang sarili mong gawa, o gamitin ang mga calculator upang bumuo ng produkto na nakikipagkumpitensya sa site.',
    changesHeading: 'Mga pagbabago',
    changesBody:
      'Maaaring magbago ang mga tuntunin na ito habang nagbabago ang site. Ang petsa ng pagsusuri sa ibaba ay ang petsa kung kailan huling binasa ang tekstong ito.',
    lastReviewed: 'Huling sinuri: {date}.',
    contactLink: 'pahina ng pakikipag-ugnayan',
  },

  notFound: {
    title: 'Hindi nahanap ang pahina',
    description: 'Hindi umiiral ang pahinang iyon sa site na ito. Narito kung nasaan talaga ang lahat.',
    heading: 'Hindi nahanap ang pahina',
    lede: 'Hindi umiiral ang URL na iyon dito. Ang lahat na inilalathala ng site ay isa sa siyam na calculator, ang mga gabay sa likod ng mga ito, o ang mga pahinang nagpapaliwanag kung saan nagmumula ang mga numero.',
    calculators: {
      title: 'Mga calculator',
      text: 'Pagbayad ng mortgage, paghahambing ng upa at pagbili, compound interest.',
    },
    guides: {
      title: 'Mga gabay',
      text: 'Detalyado ang aritmetika sa likod ng bawat calculator.',
    },
    sources: {
      title: 'Mga pinagkukunan',
      text: 'Lahat ng pangunahing pinagkukunang inaasahan ng site.',
    },
    contact: {
      title: 'Makipag-ugnayan',
      text: 'Sabihin sa amin kung ano ang kulang o mali.',
    },
  },

  /**
   * The three calculators.
   *
   * The `tools` key in `src/config/tools.ts` holds the parts that never
   * change (the slug, the category). Everything a reader sees comes from
   * here.
   */
  tool: {
    'mortgage-payment': {
      name: 'Calculator ng Pagbayad ng Mortgage',
      title: 'Calculator ng Pagbayad ng Mortgage na may Amortization',
      description:
        'Kalkulahin ang buwanang bayad sa mortgage, ang kabuuang PITI at amortization schedule. Tingnan ang bawat dolyar ng interes at epekto ng dagdag na bayad.',
      short: 'Buwanang principal at interes, ang buong bayad kasama ang tax at insurance (PITI), iskedyul ng amortisasyon at epekto ng karagdagang bayad.',
      category: 'Bahay',
      methodNote:
        'Inilalarawan sa ibaba ang formula ng bayad, iskedyul ng amortisasyon at paraan ng paglalapat ng karagdagang bayad. Walang anuman sa pahinang ito ang live na market quote.',
      fields: {
        homePrice: 'Presyo ng bahay',
        downPayment: 'Down payment',
        percentOfPrice: 'porsyento ng presyo',
        interestRate: 'Rate ng interes',
        annualFixed: 'taunan, nakapirmi',
        loanTerm: 'Termino ng loan',
        propertyTax: 'Buwis sa ari-arian',
        percentOfPricePerYear: '% ng presyo kada taon',
        homeInsurance: 'Insurance ng bahay',
        perYear: 'kada taon',
        hoaFee: 'Bayad sa HOA o condo',
        perMonth: 'kada buwan',
        extraPrincipal: 'Karagdagang bayad sa prinsipal',
        firstPayment: 'Unang bayad',
        month: 'buwan',
        seeAmortization: 'Tingnan ang amortization taon-taon',
      },
      terms: {
        years: (n: number) => `${n} taon`,
      },
      table: {
        year: 'Taon',
        principal: 'Prinsipal',
        interest: 'Interes',
        balance: 'Balanse',
      },
      result: {
        headlineLabel: 'Kabuuang buwanang bayad (PITI)',
        principalAndInterest: 'Prinsipal at interes',
        propertyTax: 'Buwis sa ari-arian',
        insurance: 'Insurance',
        hoa: 'HOA',
        totalInterest: 'Kabuuang interes',
        paidOff: 'Bayad na ang loan',
        note: 'Prinsipal, interes, property tax, insurance at HOA, gamit ang mga numerong inilagay mo.',
      },
      resultNote:
        'Palitan ang anumang field at magbabago ang mga datos habang nagta-type ka. Walang ipinapadala sa kahit saan: ang pagkalkula ay isinasagawa sa pahinang ito.',
      chart: {
        title: 'Ang balanse at ang interes, taon sa taon',
        note: 'Bumababa ang balanse habang binabayaran ang loan, at bumababa rin ang interes na binabayad taon sa taon.',
        xAxis: 'years',
        series: [
          { key: 'balance', label: 'Balanse' },
          { key: 'interest', label: 'Interes na binayaran' },
        ],
      },
      formula: 'M = P · r(1 + r)ⁿ / ((1 + r)ⁿ − 1)',
      method: [
        'Galing sa karaniwang amortization formula ang nakatakdang monthly payment:',
        'Ang P ay ang halagang hiniram, na kinakalkula ng pahinang ito bilang presyo ng bahay minus ang down payment. Ang r ay ang taunang rate na inilagay mo na hinati sa 12, at ang n ay ang term sa mga buwan. Mula sa iisang numerong ito, nagtatayo ang calculator ng iskedyul buwan sa buwan: sinisingil ang interes sa balanseng hindi pa bayad sa simula ng buwan, at ibinabawas sa balanse ang natitirang bahagi ng bayad pagkatapos ng interes.',
        'Ang buong monthly payment ay ang prinsipal at interes, kasama ang property tax na hinati sa 12, ang insurance na hinati sa 12, at anumang HOA fee. Iyon ang tatlong bagay na ikaw ang nagtatakda: walang alam ang calculator kung magkano ang iyong local assessment o ang singil ng iyong insurer, at hindi nito huhulaan ang mga ito para sa iyo.',
        'Inilalapat ang karagdagang monthly payment sa prinsipal, kaya ibinababa nito ang balanseng pinagbabatayan ng interes sa susunod na buwan. Hindi nagbabago ang nakatakdang bayad, mas maagang natatapos ang loan, at lumiliit ang kabuuang interes.',
      ],
      limits: [
        'Hindi nito sinusuri kung kwalipikado ka para sa loan, at hindi nito tinitingnan ang iyong credit score, kita, debt-to-income ratio o anumang underwriting rules ng lender.',
        'Hindi nito kinukuha ang kasalukuyang market rates para sa iyong ZIP code. Ang interest rate na ipinasok mo ang rate na gagamitin mo, at walang live na laman ang pahinang ito.',
        'Hindi nito isinasama ang private mortgage insurance, points, loan origination fees, closing costs, o ang escrow timing na nagpapasya kung saang buwan babagsak ang tax bill.',
        'Hindi nito sinasabi sa iyo kung dapat kang bumili ng bahay. Nagbibigay ito ng isang numero at ang kalkulasyon sa likod nito.',
      ],
      faq: [
        {
          q: 'Ano ang ibig sabihin ng PITI?',
          a: 'Principal, Interest, Taxes at Insurance. Ito ang apat na bahagi ng buwanang bayarin sa pabahay: ang bahagi na nagbabayad ng loan, ang bahagi na nagbabayad sa lender para sa paghiram, property tax, at homeowners insurance. Ipinapakita ng calculator na ito ang bawat bahagi nang hiwalay upang makita mo kung ano ang bumubuo sa kabuuan.',
        },
        {
          q: 'Paano kinakalkula ang buwanang principal at interest payment?',
          a: 'Ito ang karaniwang formula ng amortisasyon: M = P · r(1 + r)ⁿ / ((1 + r)ⁿ − 1), kung saan ang P ay ang halagang hiniram, ang r ay ang buwanang interest rate, at ang n ay bilang ng buwanang pagbabayad. Sa iskedyul, lumiliit ang bahaging interes at lumalaki ang bahaging principal bawat buwan, kaya karamihan ng mga unang bayad ay napupunta sa interes.',
        },
        {
          q: 'Ano ang nangyayari sa huling payment?',
          a: 'Ini-round ang nakatakdang payment sa pinakamalapit na sentimo, kaya may ilang sentimo na natitira sa dulo ng term. Iniaadjust ang huling nakatakdang payment upang eksaktong zero ang balanse ng loan sa dulo, gaya ng ginagawa ng lender sa huling payment.',
        },
        {
          q: 'Pinapaikli ba ng dagdag na bayad ang loan o ang payment?',
          a: 'Pinapaikli nito ang loan. Ang karagdagang payment ay inilalapat sa principal, kaya bumababa ang balanseng pinagbabatayan ng interes sa susunod na buwan. Nananatiling pareho ang nakatakdang payment, at mas maagang natatapos ang loan na may mas mababang kabuuang interest.',
        },
        {
          q: 'Naaapektuhan ba ng tax at insurance inputs ko ang kabuuang interest?',
          a: 'Hindi. Ang kabuuang interest ay para lang sa loan. Ang property tax, insurance, at HOA ay mga gastos sa pabahay na nagpapatuloy pagkatapos mabayaran ang loan, kaya hiwalay na iniuulat ng calculator ang mga ito bilang kabuuang gastos sa pabahay.',
        },
        {
          q: 'Sinasama ba ng calculator ang inflation?',
          a: 'Hindi. Lahat ng numero ay nasa dolyar na ipinasok mo. Ang mortgage payment sa loob ng 30 taon ay napakaliit na bahagi ng kita kumpara sa parehong payment ngayon, at walang numero sa pahinang ito na inaayos para sa inflation.',
        },
      ],
      sources: [
        {
          label: 'CFPB — Paano kalkulahin ang bayad sa mortgage',
          url: 'https://www.consumerfinance.gov/ask-cfpb/how-do-i-calculate-my-mortgage-payment-en-144/',
        },
        {
          label: 'Freddie Mac — Primary Mortgage Market Survey (metodolohiya ng rate)',
          url: 'https://www.freddiemac.com/pmms',
        },
        {
          label: 'HUD — Mga kinakailangan sa FHA loan at insurance sa mortgage',
          url: 'https://www.hud.gov/helping_american_homeowners',
        },
        {
          label: 'BLS — Consumer Price Index (inflation, para sa tala ng real na halaga)',
          url: 'https://www.bls.gov/cpi/',
        },
      ],
      relatedGuides: [
        { slug: 'mortgage-payment-calculator-explained', title: 'Paliwanag sa calculator ng bayad sa mortgage' },
        { slug: 'how-mortgage-amortization-works', title: 'Paano gumagana ang amortization ng mortgage' },
        { slug: 'monthly-payment-vs-total-cost-mortgage', title: 'Buwanang bayarin kumpara sa kabuuang gastos ng mortgage' },
        { slug: 'extra-mortgage-payments-math', title: 'Ang matematika sa likod ng dagdag na mortgage payment' },
        { slug: 'how-to-read-an-amortization-schedule', title: 'Paano basahin ang amortization schedule' },
      ],
    },

    'rent-vs-buy': {
      name: 'Calculator ng Pag-upa o Pagbili',
      title: 'Rent vs Buy Calculator: Ihambing ang tunay na gastos',
      description:
        'Ihambing ang pag-upa at pagbili sa mga numero: buwanang gastos, unang bayad, equity at ang buwan kung kailan nagtatagpo ang dalawang landas. Walang hatol.',
      short: 'Buwanang gastos, unang bayad, pagtatipon ng equity at ang crossover month.',
      category: 'Bahay',
      methodNote:
        'Ang comparison ay cash outflow at equity. Sadyang hindi ito nagbibigay ng hatol — ang crossover month ay katotohanan tungkol sa mga numerong ipinasok mo, hindi isang rekomendasyon.',
      sections: {
        theHome: 'Ang bahay',
        theRent: 'Ang upa',
        runningCosts: 'Mga regular na gastos',
        assumptions: 'Mga assumption',
      },
      fields: {
        purchasePrice: 'Presyo ng pagbili',
        downPayment: 'Down payment',
        percentOfPrice: 'porsyento ng presyo',
        mortgageRate: 'Rate ng mortgage',
        annualFixed: 'taunan, nakapirmi',
        loanTerm: 'Termino ng loan',
        monthlyRent: 'Buwanang upa',
        rentersInsurance: "Insurance ng nangungupahan",
        perMonth: 'kada buwan',
        propertyTax: 'Buwis sa ari-arian',
        percentOfPricePerYear: '% ng presyo kada taon',
        homeInsurance: 'Insurance ng bahay',
        perYear: 'kada taon',
        hoaFee: 'Bayad sa HOA o condo',
        maintenance: 'Pagpapanatili',
        annualChangeInValue: 'Taunang pagbabago sa halaga',
        negativeModelsAFall: 'negatibo para sa pagbagsak',
        compareOver: 'Ihambing sa loob ng',
        closingCosts: 'Closing costs',
        percentOfPriceOnce: '% ng presyo, minsan',
        sellingCosts: 'Mga gastos sa pagbebenta',
        percentOfFinalValue: '% ng huling halaga',
      },
      terms: {
        years: (n: number) => `${n} taon`,
      },
      result: {
        headlineLabel: 'Buwanang pagkakaiba (pagmamay-ari minus pag-upa)',
        monthlyRent: 'Buwanang upa',
        monthlyOwnership: 'Buwanang gastos ng pagmamay-ari',
        monthlyOwnershipAfterLoan: 'Buwanang gastos ng pagmamay-ari kapag natapos na ang loan',
        upfrontOutlay: 'Paunang gastos',
        equityBuilt: 'Naipong equity',
        homeValueAtHorizon: 'Halaga ng bahay sa dulo ng panahon',
        sellingCostsAtHorizon: 'Mga gastos sa pagbebenta sa dulo ng panahon',
        netCostAtHorizon: 'Netong gastos ng pag-aari sa dulo ng panahon',
        crossover: 'Crossover month',
        note: 'Kasama sa ownership ang mortgage payment habang umiiral ang loan, at ang property tax, insurance, HOA at maintenance pagkatapos nito. Ang equity ay ang halaga ng bahay minus ang balanse na hindi pa nabayaran, minus ang mga gastos sa pagbebenta kung ipinagbenta ang bahay sa puntong iyon.',
      },
      resultNote:
        'Ang crossover ay ang unang buwan kung saan ang net cost ng pagmamay-ari — cash na bayad minus ang equity na maiiwan sa iyo kapag nagbenta — ay mas mababa sa cash cost ng pag-upa. Ito ay isang katotohanan tungkol sa mga numerong ito, hindi isang rekomendasyon.',
      chart: {
        title: 'Ang gastos ng pag-upa kumpara sa gastos ng pagmamay-ari',
        note: 'Parehong pinagsamang cumulative cash: ang ibinayad sa upa, at ang pera na ginugol sa bahay pagkatapos ng equity na nabuo, net ng mga gastos sa pagbebenta kung ipinagbenta ang bahay sa puntong iyon.',
        xAxis: 'years',
        series: [
          { key: 'rent', label: 'Ibinayad sa upa' },
          { key: 'ownership', label: 'Net cost ng pagmamay-ari' },
        ],
      },
      method: [
        'Bawat buwan, pinapatakbo ng calculator ang dalawang ledger nang magkasabay. Ang ledger ng pag-upa ay nagdaragdag ng iyong upa at renter’s insurance. Ang ledger ng pagmamay-ari ay nagdaragdag ng mortgage payment mula sa karaniwang amortization formula, property tax, insurance, HOA at allowance para sa maintenance, at ang down payment at closing costs sa unang buwan. Humihinto ang mortgage payment kapag nabayaran na ang loan; nagpapatuloy ang iba pang regular na gastos habang hawak mo ang bahay.',
        "Kasama ang pangalawang talaan, sinusundan nito ang halaga ng bahay, na lumalaki o lumiliit bawat buwan sa taunang rate na inilagay mo, at ang balanseng natitira pa sa loan. Ang pagkakaiba sa dalawa ay ang iyong equity:",
        'Ang net cost ng pagmamay-ari ay ang cash na nabayad mo, minus ang equity na nabuo mo, plus ang mga gastos sa pagbebenta kung ipinagbenta ang bahay sa puntong iyon. Ang crossover month ay ang unang buwan kung saan mas mababa ang halagang ito sa upa na mababayaran mo sa parehong panahon. Hindi bahagi ng monthly payment ang mga gastos sa pagbebenta dahil hindi mo ito binabayaran hangga’t hindi ka nagbebenta; nasa equity ito, kung saan nangyayari ang pagbebenta.',
      ],
      formula: 'equity = halaga ng bahay − natitirang balanse ng loan',
      limits: [
        'Hindi nito sinasabi kung aling option ang mas mainam para sa iyo. Ikinukumpara ang dalawang landas batay sa mga numerong ibinigay mo at iniuulat lamang ang crossover month.',
        'Hindi nito isinasama ang tax treatment ng pagbebenta, mortgage interest deduction, o ang depreciation ng property sa paglipas ng panahon.',
        'Hindi nito pinepresyuhan ang isang partikular na loan. Ang mortgage rate na ilalagay mo ang rate na ginagamit; walang live quotes o impormasyon ng lender ang pahina.',
        'Hindi nito hinuhulaan ang presyo ng bahay. Ang taunang pagbabago ng halaga na ilalagay mo ay inilalapat buwan-buwan sa buong panahon, pataas man o pababa kung maglagay ka ng negatibong numero.',
        'Hindi nito isinasama ang gastos ng paglipat mula sa inuupahang bahay. Ang deposit, bayad sa agent at gastos sa paglipat ay nasa labas ng paghahambing sa panig ng pag-upa.',
        'Hindi nito ginagamit ang rate ng isang partikular na county o lungsod. Ang property tax rate na kayang punan ng pahina ay average ng estado, at lokal na itinakda ang property tax, kaya karaniwang iba ang rate ng isang hurisdiksiyon sa rate ng susunod.',
      ],
      faq: [
        {
          q: 'Ano ang ibig sabihin ng crossover month?',
          a: 'Ito ang unang buwan kung saan ang net cost ng pagmamay-ari — ang pera mong bayad, minus ang equity na naipon mo, plus ang mga gastos sa pagbebenta sa panahong iyon — ay mas mababa sa perang ibabayad mo sana sa upa sa parehong panahon. Bago ang puntong iyon, mas mababa ang gastos ng pagbabayad ng upa sa cash. Pagkatapos nito, mas mababa ang gastos ng pagmamay-ari kapag isinama ang equity.',
        },
        {
          q: 'Bakit kasama sa kalkulasyon ang maintenance allowance?',
          a: 'May gastos ang pagpapanatili ng bahay sa maayos na kondisyon, may mortgage man o wala, at hindi ito lumalabas sa anumang closing statement. Inilalapat ng calculator ito bilang porsyento ng presyo ng pagbili kada taon, at ang porsyentong iyon ay input na itinakda mo.',
        },
        {
          q: 'Ano ang nangyayari sa halaga ng bahay sa kalkulasyon?',
          a: 'Tumutubo o lumiliit ito kada buwan ayon sa taunang rate na ilalagay mo, pagkatapos ay inihahambing sa natitirang balanse ng loan upang makuha ang equity. Ang negatibong rate ay para sa bumabagsak na merkado; ang zero rate ay nagpapatigil sa presyo.',
        },
        {
          q: 'Kasama ba ang mga gastos sa pagbebenta?',
          a: 'Oo. Sinisingil ang mga gastos sa pagbebenta sa presyo ng bahay kapag ipinagbili ito, kaya hindi ito bahagi ng monthly payment. Binabawasan nito ang equity na maiuuwi mo mula sa pagbebenta, at kaya ito bahagi ng net cost ng pagmamay-ari at ng crossover month. Hiwalay itong iniulat sa dulo ng panahon.',
        },
        {
          q: 'Ano ang nangyayari sa mortgage payment kapag natapos na ang loan?',
          a: 'Humihinto ito. Natatapos ang principal at interest ng loan kasama ang loan, habang patuloy ang property tax, insurance, HOA at maintenance habang pag-aari mo ang bahay. Kapag lampas sa katapusan ng term ang paghahambing, ang mga buwan pagkatapos nito ay may kasamang patuloy na gastos lamang.',
        },
        {
          q: 'Ano ang pagkakaiba ng kabuuang upa at net cost ng pagmamay-ari?',
          a: 'Ang kabuuang upa ay ang bayad mo sa upa bawat buwan na pinarami ng bilang ng buwan. Ang netong halaga ng pag-aari ay ang bayad mo sa mortgage, buwis, seguro, HOA at pagkukumpuni, kasama ang paunang bayad, minus ang equity na naipon mo, kasama ang mga gastos sa pagbebenta ng ari-arian. Maaaring negatibo ang pangalawang bilang, na nangangahulugang mas marami na equity ang naipon mo kaysa sa kabuuang bayad mo.',
        },
        {
          q: 'Kasama ba rito ang buwis na bunga ng pagbebenta ng bahay?',
          a: 'Hindi. Anumang kita sa pagbebenta at anumang exemption na nalalapat dito ay wala sa saklaw ng tool na ito. Ang paghahambing dito ay paghahambing ng cash at equity, hindi paghahambing ng buwis.',
        },
        {
          q: 'Saan galing ang tax rate ng property?',
          a: 'Isa itong input. Kapag natukoy ng network kung saang estadong nagmumula ang request, pupunan ng pahina ang field na ito gamit ang average effective property tax rate ng estadong iyon, na kinuha mula sa American Community Survey para sa 2024 at inilathala ng Tax Foundation para sa 2026. Itinatakda ng mga lokal na pamahalaan ang property tax, kaya karaniwang iba ang rate sa isang partikular na county o lungsod kaysa sa average ng estado, at maaari mo pa ring baguhin ang field na iyon.',
        },
      ],
      sources: [
        {
          label: 'CFPB — Mga gastos sa pabahay, pag-upa at pagmamay-ari',
          url: 'https://www.consumerfinance.gov/consumer-tools/mortgages/',
        },
        {
          label: 'HUD — Gabay sa mga gastos sa pabahay, property taxes at seguro',
          url: 'https://www.hud.gov/helping_american_homeowners',
        },
        {
          label: 'BLS — Consumer Price Index (inflation, para sa tala sa pagtaas ng halaga)',
          url: 'https://www.bls.gov/cpi/',
        },
        {
          label: 'FRED — Serye ng index ng presyo ng mga bahay na ginagamit para sa pagbabago ng presyo sa mahabang panahon',
          url: 'https://fred.stlouisfed.org/series/HPINUS',
        },
        {
          label: 'Tax Foundation — Mga Buwis sa Ari-arian ayon sa Estado at County, 2026',
          url: 'https://taxfoundation.org/data/all/state/property-taxes-by-state-county/',
        },
      ],
      relatedGuides: [
        { slug: 'rent-vs-buy-calculator-explained', title: 'Paliwanag sa calculator ng paghahambing ng pag-upa at pagbili' },
        { slug: 'rent-vs-buy-common-mistakes', title: 'Karaniwang kamalian sa paghahambing ng pag-upa at pagbili' },
        { slug: 'estimating-property-tax-and-home-insurance', title: 'Pagtataya ng buwis sa property at insurance ng tahanan' },
        { slug: 'down-payment-and-closing-costs-explained', title: 'Paliwanag sa down payment at closing costs' },
        { slug: 'monthly-payment-vs-total-cost-mortgage', title: 'Buwanang bayarin kumpara sa kabuuang gastos ng mortgage' },
      ],
      script: {
        notWithinHorizon: 'Wala sa loob ng napiling panahon',
        month: 'Buwan {n}',
        propertyTaxDetected: 'Pinunan para sa {state}: ang average na epektibong rate ng buwis sa property ng estado.',
      },
    },

    'compound-interest': {
      name: 'Calculator ng Compound Interest',
      title: 'Compound Interest Calculator na may Buwanang Kontribusyon',
      description:
        "Tantiyahin ang balanse na may regular na kontribusyon, piliin ang dalas ng pag-compound at tingnan ang resulta sa dolyar ngayon pagkatapos ng inflation.",
      short: 'Balanse, kontribusyon, kinitang interes at halagang naka-adjust sa inflation.',
      category: 'Pamumuhunan',
      methodNote:
        'Kinakalkula ang projection nang isa-isang panahon, kaya ang taunang talahanayan ay ginagawa ng parehong aritmetikang ginagamit para sa huling numero.',
      fields: {
        startingBalance: 'Simulang balanse',
        today: 'ngayon',
        monthlyContribution: 'Buwanang kontribusyon',
        addedEachMonth: 'idinagdag bawat buwan',
        interestRate: 'Rate ng interes',
        annualNominal: 'taunan, nominal',
        time: 'Tagal',
        years: 'taon',
        compounding: 'Pag-compound',
        contributionTiming: 'Timing ng kontribusyon',
        inflation: 'Inflation',
        annualForRealValue: 'taunan, para sa halaga sa kasalukuyang pera',
        seeBalance: 'Tingnan ang balanse taon-taon',
      },
      frequencies: {
        monthly: 'Buwanan',
        quarterly: 'Kada quarter',
        twiceAYear: 'Dalawang beses sa isang taon',
        annually: 'Taunan',
        everyTwoMonths: 'Bawat dalawang buwan',
        everyFourMonths: 'Bawat apat na buwan',
      },
      timing: {
        endOfMonth: 'Dulo ng buwan',
        startOfMonth: 'Simula ng buwan',
      },
      table: {
        year: 'Taon',
        balance: 'Balanse',
        contributed: 'Naidagdag',
        interest: 'Interes',
        inTodaysDollars: "Sa kasalukuyang dolyar",
      },
      result: {
        headlineLabel: 'Balanse sa dulo ng panahon',
        totalContributions: 'Kabuuang kontribusyon',
        interestEarned: 'Kinitang interes',
        inTodaysDollars: "Sa kasalukuyang dolyar",
        effectiveAnnualRate: 'Epektibong taunang rate',
        realAnnualRate: 'Tunay na taunang rate',
        horizon: 'Haba ng panahon',
        note: 'Ang balanse ay nasa dolyar na inilagay mo. Ang halagang naka-adjust sa inflation ay katumbas ng kapangyarihang bumili sa unang taon.',
      },
      resultNote:
        'Ang rate na ilalagay mo ay ginagamit nang eksakto gaya ng inilagay sa buong panahon. Hindi naghahanap ng market rate ang pahinang ito.',
      chart: {
        title: 'Ano ang bumubuo sa balanse',
        note: 'Ang linya ay ang balanse. Ang band sa ilalim nito ay ang bahagi ng balanse na nagmula sa interes, hindi sa mga kontribusyon.',
        xAxis: 'years',
        series: [
          { key: 'balance', label: 'Balanse' },
          { key: 'contributed', label: 'Naidagdag' },
        ],
      },
      method: [
        'Sumusulong ang projection nang isang compounding period bawat hakbang. Sa bawat panahon, kumikita ang balanse ng interes sa rate ng panahong iyon, at pagkatapos ay idinadagdag ang contribution para sa panahong iyon — sa dulo ng panahon o sa simula nito, depende sa setting. Ang pagpapatakbo ng mga panahon nang isa-isa sa halip na paggamit ng iisang closed expression ang lumilikha ng year-by-year table, at pareho ang final balance kahit anong paraan.',
        'Sa closed form, pareho ang resulta:',
        'kung saan ang P ay ang starting balance, ang r ay ang annual rate na hinati sa bilang ng compounding periods kada taon, ang n ay ang bilang ng panahon, at ang PMT ay ang contribution na ginagawa sa bawat panahon. Ang contribution na ginagawa sa simula ng panahon ay kumikita ng interes sa buong panahong iyon, kaya pinararami ng (1 + r) ang contribution term sa ganitong kaso.',
        'Mula sa dalawang adjustment ang mga tunay na numero. Ang effective annual rate ay (1 + r) na itinaas sa bilang ng periods kada taon, na siyang aktuwal na halaga ng 7 % nominal rate kapag isang taon ng monthly compounding ang ginamit. Ang real rate ay ang effective rate na ito na hinati sa inflation factor, at ang balanse sa dolyar ngayon ay ang nominal balance na hinati sa inflation na compounded sa parehong panahon.',
      ],
      formula: 'FV = P(1 + r)ⁿ + PMT · ((1 + r)ⁿ − 1) / r',
      limits: [
        'Hindi nito hinuhulaan ang isang return. Ang rate na inilagay mo ay ginagamit nang eksakto bilang inilagay sa buong panahon; walang historical average, walang forecast, at walang market data na nagpapatakbo sa pahinang ito.',
        "Hindi nito isinasama ang taxes, fees, o account charges. Mag-iiba ang balanse ng totoong account depende sa kinukuha ng provider.",
        'Hindi nito isinasama ang market volatility. Bumababa ang mga tunay na balanse sa mga taon kapag bumaba ang mga tunay na merkado, at walang fixed rate na makakakuha niyon.',
        'Hindi nito sasabihin sa iyo kung paano mag-invest o kung dapat kang mag-ipon. Nagpo-project ito ng isang numero batay sa mga assumption na ibinigay mo.',
      ],
      faq: [
        {
          q: 'Bakit 1, 2, 3, 4, 6, o 12 lang ang maaaring compounding frequency?',
          a: 'Sapagkat monthly ang mga contribution na ginagawa rito, at pinapanatili ng calculator na pareho ang compounding period at contribution period. Ang anumang frequency na nahahati sa labindalawa ay nagpapanatili ng eksaktong aritmetika sa halip na approximation. Sa praktika, saklaw ng anim na frequency ang daily-to-yearly compounding laban sa monthly deposits.',
        },
        {
          q: 'Ano ang pagkakaiba ng nominal rate at effective annual rate?',
          a: 'Ang nominal rate ay ang numero sa account: 7 %. Ang effective rate ay ang aktuwal na kinikita ng balanse kapag isang taon ng compounding ang ginamit, kaya ang 7 % na compounded monthly ay 7.229 %. Ipinapakita ng pahina ang dalawa, dahil mahalaga ang pagkakaiba sa mahabang panahon.',
        },
        {
          q: 'Ano ang ibig sabihin ng real value?',
          a: 'Ito ang panghuling balanse, na ipinahayag sa kapangyarihang bumili sa unang taon. Hinahati ng kalkulasyon ang nominal na balanse sa rate ng inflation na compounded sa parehong panahon, na nagpapakita kung magkano sa balanse ang tunay na paglago at magkano ang epekto lamang ng inflation.',
        },
        {
          q: 'Binabago ba ng timing ng kontribusyon ang resulta?',
          a: 'Oo, at ipinapakita ng pahina ang dalawa. Ang ambag na ginawa sa simula ng bawat panahon ay kumikita ng interes sa buong panahong iyon, kaya mas malaki ang kinahihinatnan nito kaysa sa parehong ambag na ginawa sa dulo. Maliit ang pagkakaiba sa bawat bayad, ngunit compounded ito sa loob ng ilang dekada.',
        },
        {
          q: 'Ano ang mangyayari sa zero interest rate?',
          a: 'Ang balanse ay lumalaki batay sa ambag lamang, walang interes. May hiwalay na kalkulasyon para sa sitwasyong ito sa halip na maghati sa zero, kaya eksaktong katumbas ng mga deposito ang bilang.',
        },
        {
          q: 'Kailangan ba ng regular na kontribusyon?',
          a: 'Hindi. Ang pagtatakda ng buwanang ambag sa zero ay ginagawang simpleng compound interest projection ang kalkulasyon para sa panimulang balanse, at ito ang tamang modelo para sa lump sum na naka-invest na.',
        },
      ],
      sources: [
        {
          label: 'SEC — Investor.gov: compound interest at ang gastos ng mga bayarin',
          url: 'https://www.investor.gov/introduction-investing/investing-basics/glossary/compound-interest',
        },
        {
          label: 'BLS — Consumer Price Index (para sa mga bilang na in-adjust sa inflation)',
          url: 'https://www.bls.gov/cpi/',
        },
        {
          label: 'Federal Reserve — datos ng time deposit at savings rate',
          url: 'https://www.federalreserve.gov/releases/h15/',
        },
        {
          label: 'IRS — compound interest at paglago ng tradisyonal na IRA',
          url: 'https://www.irs.gov/retirement-plans/traditional-iras',
        },
      ],
      relatedGuides: [
        { slug: 'compound-interest-calculator-explained', title: 'Paliwanag sa calculator ng compound interest' },
        { slug: 'compound-vs-simple-interest', title: 'Compound interest laban sa simple interest' },
        { slug: 'how-compounding-frequency-changes-results', title: 'Paano binabago ng dalas ng compounding ang resulta' },
        { slug: 'inflation-and-real-returns-explained', title: 'Paliwanag sa inflation at real returns' },
        { slug: 'understanding-apr', title: 'Pag-unawa sa APR (annual percentage rate)' },
      ],
      script: {
        yearsOne: '1 taon',
        yearsOther: '{n} taon',
      },
    },
    'net-pay': {
      name: 'Calculator ng Take-Home Pay',
      title: 'Take-Home Pay Calculator para sa 2026 Tax Year',
      description:
        'Kalkulahin kung magkano ang natitira sa sahod pagkatapos ng federal income tax, Social Security, Medicare at state tax, para sa anumang panahon ng sahod.',
      short: 'Ang natitira sa sahod pagkatapos ng pederal na buwis, payroll tax, at buwis sa estado.',
      category: 'Sahod',
      methodNote:
        'Ang mga numero ay para sa tax year 2026: Rev. Proc. 2025-32 para sa mga pederal na bracket at karaniwang deduction, at ang Social Security Administration para sa mga limitasyon ng payroll tax. Walang anuman sa pahinang ito ang sipi mula sa isang payroll provider.',
      fields: {
        grossPay: 'Gross na sahod',
        payPeriod: 'Panahon ng sahod',
        filingStatus: 'Filing status',
        stateRate: 'Rate ng buwis sa kita ng estado',
        stateRateHint: 'ang rate para sa iyong bracket',
        retirementContribution: 'Ambag sa 401(k) o 403(b)',
        retirementHint: 'taon — may payroll tax pa rin',
        healthContribution: 'Ambag sa HSA o FSA',
        healthHint: 'taon — hindi napapatawan ng mga payroll tax',
        perYear: 'kada taon',
        debtName: 'Utang',
        balance: 'Balanse',
        rate: 'Rate',
        minimum: 'Minimum na bayad',
      },
      terms: {
        payPeriods: {
          year: 'Taunan',
          month: 'Buwanan',
          week: 'Lingguhan',
          day: 'Araw-araw',
          hour: 'Oras-oras',
        },
        filingStatuses: {
          single: 'Single',
          married: 'Mag-asawa na mag-file nang magkasama',
          head: 'Head of household',
        },
      },
      result: {
        headlineLabel: 'Netong sahod',
        annualGross: 'Gross na sahod para sa taon',
        federalTax: 'Pederal na buwis sa kita',
        socialSecurity: 'Social Security',
        medicare: 'Medicare',
        additionalMedicare: 'Karagdagang Medicare tax',
        stateTax: 'Buwis sa kita ng estado',
        totalTax: 'Kabuuang tax',
        netPerMonth: 'Take-home kada buwan',
        effectiveRate: 'Epektibong rate ng tax',
        note:
          'Ang take-home amount ay ang gross pay minus ang mga deduction sa itaas, na hinati sa bilang ng panahon ng sahod sa isang taon.',
        negativeNote:
          'Ang mga deductions ay halos pareho sa gross pay, at may payroll tax pa rin ang mga ito, kaya ang take-home figure ay nasa ibaba ng zero. Hindi sinusuri rito ang mga taunang limitasyon sa mga kontribusyon.',
      },
      resultNote:
        'Gumagamit ang payroll system ng mga withholding na napili sa W-4 at ng halagang na-withhold na sa loob ng taon, kaya bahagyang nagbabago ang figure sa aktuwal na paycheck mula buwan sa buwan.',
      chart: {
        title: 'Saan napupunta ang gross pay',
        note: 'Isang bar para sa taon, na nahahati sa bahaging napupunta sa iyo at sa mga bahaging kinukuha rito.',
        xAxis: 'none',
        series: [
          { key: 'net', label: 'Netong sahod' },
          { key: 'federal', label: 'Pederal na buwis sa kita' },
          { key: 'socialSecurity', label: 'Social Security' },
          { key: 'medicare', label: 'Medicare' },
          { key: 'state', label: 'Buwis sa kita ng estado' },
        ],
      },
      formula:
        'take-home = gross pay − mga deduction bago ang tax − federal income tax − Social Security − Medicare − state income tax',
      method: [
        'Nagsisimula ang kalkulasyon sa gross pay at ibinabawas ang mga deduction sa pagkakasunod-sunod na ginagamit ng payroll system. Unang ibinabawas ang mga pre-tax deduction dahil kinukuha ang kontribusyon sa 401(k) o sa health account mula sa sahod bago ito buwisan. Ang natitira ay ang taxable wage.',
        'Ang dalawang deduction ay hindi itinuturing nang pareho. Ang kontribusyon sa 401(k) o 403(b) ay hindi kasama sa kita, ngunit ito ay itinuturing pa ring sahod para sa Social Security at Medicare, kaya pinapababa nito ang federal tax at hindi binabago ang payroll tax. Ang kontribusyon sa HSA o FSA na kinuha mula sa paycheck ay hindi kasama sa kita at sa Social Security wages, kaya pinapababa nito ang dalawa.',
        'Kinakalkula ang federal income tax sa taxable wage na iyon. Ibinabawas ang standard deduction para sa filing status, at inilalapat sa resulta ang 2026 bracket table. Ang bawat bracket ay may nakapirming halaga ng tax dagdag ang porsyento ng kita na lampas sa ibabang hangganan ng bracket na iyon, na siyang paraan ng paglathala ng IRS ng talahanayan.',
        'Susunod ang payroll tax. Kinakalkula ito sa sahod pagkatapos ibawas ang anumang kontribusyon sa HSA o FSA, dahil nananatili sa sahod ang kontribusyon sa 401(k) para sa mga layunin na ito. Ang Social Security ay 6.2% ng sahod hanggang sa taxable maximum na $184,500 para sa 2026. Ang Medicare ay 1.45% ng buong sahod nang walang ceiling, at ang Additional Medicare Tax ay 0.9% ng bahagi na higit sa $200,000 para sa single filer, o higit sa $250,000 para sa mag-asawang filing jointly.',
        'Ang state income tax ay ang rate na tina-type ng mambabasa, na inilalapat sa taxable income. Ito ay pagtatantya: karamihan sa mga estado ay nagbubuwis sa mga band, kaya ang iisang rate na inilalapat sa buong kita ay lumalampas sa aktuwal na bayad ng karamihan sa mga tao. Ang huling numero ay ang natitira, na hinati sa bilang ng pay period sa isang taon.',
      ],
      limits: [
        'Hindi nito sinusuri ang mga tax credit. Ang child tax credit, earned income credit at education credits ay nagbabago ng huling numero at wala sa kalkulasyon.',
        'Hindi nito sinusuri ang capital gains, kita mula sa sariling negosyo, o ang pagtrato sa kita na lampas sa Social Security wage base, kung saan Medicare na lang ang nalalapat at hindi na ang Social Security.',
        'Hindi nito sinusuri ang local tax. Ang income tax ng lungsod at county ay hiwalay sa rate ng estado.',
        'Ang bilang ng panahon ng sahod ay karaniwan: 12 buwan, 52 linggo, 260 araw ng trabaho, o 2,080 oras para sa 40 oras na trabaho sa loob ng 52 linggo. Maaaring magpasok ng taunang halaga ang mambabasa na may iba pang iskedyul ng sahod.',
        'Ang kontribusyon sa HSA at FSA ay itinuturing na bawas sa sahod na kinuha mula sa payslip, kaya libre ito mula sa Social Security at Medicare. Ang kontribusyon sa HSA na direktang galing sa account ng bangko ay sahod para sa Social Security, at hindi kasama ang sitwasyong iyon sa kalkulasyon.',
        'Ang kontribusyon sa 401(k) na lampas sa taunang limitasyon para sa 2026 ay bahagyang napapatawan muli ng payroll tax, at sinisingil ng kalkulasyong ito ang payroll tax sa buong kontribusyon.',
        'Hindi nito sinusuri ang taunang limitasyon sa mga kontribusyon. Kapag ang kontribusyon sa 401(k) o HSA ay halos katumbas ng buong sahod, nagiging negatibo ang take-home figure dahil sinisingil pa rin dito ang payroll tax.',
      ],
      faq: [
        {
          q: 'Bakit mas mababa ang aking take-home pay kaysa sa gross minus ang income tax?',
          a: 'Dahil binabawasan ng Social Security at Medicare ang sahod bukod pa sa income tax. Mga payroll tax ito sa mismong trabaho, hiwalay sa income tax sa payslip.',
        },
        {
          q: 'Binabawasan ba ng kontribusyon sa 401(k) ang aking Social Security at Medicare?',
          a: 'Hindi. Kinuha ito mula sa sahod bago kalkulahin ang federal income tax, ngunit sahod pa rin ito para sa payroll tax, kaya may Social Security at Medicare pa rin ito. Iba ang kontribusyon sa HSA o FSA na kinuha mula sa payslip: kinuha rin ito mula sa base ng mga tax na iyon. Kaya magkahiwalay na inilalagay ang dalawa.',
        },
        {
          q: 'Ginagamit ba nito ang aking aktuwal na tax bracket?',
          a: 'Ginagamit nito ang bracket table ng 2026 at ang standard deduction para sa filing status, kaya malapit ang resulta sa kinakalkula ng payroll system para sa manggagawa na walang iba pang kita. Walang alam ito tungkol sa mga credit, iba pang deduction o iba pang kita.',
        },
        {
          q: 'Ano ang pagkakaiba ng effective rate at marginal rate?',
          a: 'Ang marginal rate ay ang rate na ipinapataw sa susunod na dolyar ng taxable income, at ito ang pinakamataas na bracket na naaabot ng kita. Ang effective rate ay ang kabuuang tax na hinati sa kabuuang kita, at mas mababa ito dahil ang mas mataas na bracket ay nalalapat lamang sa bahagi ng kita na lampas sa bracket na iyon.',
        },
        {
          q: 'Aling rate ng estado ang dapat kong gamitin?',
          a: 'Ang rate na nalalapat sa iyong sariling bracket sa iyong estado. Karamihan sa mga estado ay may mga band ng taxation, kaya mas mababa ang effective rate kaysa sa pinakamataas na rate. Eksaktong tama ang iisang bilang sa isang estado na may flat rate at sa isang estado na walang income tax.',
        },
        {
          q: 'Bakit may limitasyon ang Social Security tax ngunit wala ang Medicare tax?',
          a: 'May maximum na halagang binubuwisan ang Social Security na itinatakda taun-taon, $184,500 para sa 2026, at hindi binubuwisan para sa Social Security ang kita na lampas dito. Walang limitasyon ang Medicare, kaya nalalapat ito sa bawat dolyar ng sahod.',
        },
        {
          q: 'Maaari ko bang gamitin ito upang malaman ang halaga ng aking tax bill?',
          a: 'Hindi. Kinakalkula nito ang tax na ibinabawas sa sahod. Iba ang kalkulasyon sa tax return: kasama rito ang iba pang kita, deductions, credits, at mga bayad na naitala na, at isinusumite ito isang beses sa isang taon sa halip na sa bawat panahon ng sahod.',
        },
      ],
      sources: [
        {
          label: 'IRS — Rev. Proc. 2025-32, mga pagsasaayos dahil sa inflation para sa tax year ng 2026',
          url: 'https://www.irs.gov/irb/2025-45_IRB',
        },
        {
          label: 'Social Security Administration — 2026 wage base at COLA',
          url: 'https://www.ssa.gov/cola/',
        },
        {
          label: 'Social Security Administration — Publication 15, Gabay ng Employer sa Buwis',
          url: 'https://www.ssa.gov/pubs/EN-05-10035.pdf',
        },
        {
          label: 'IRS — Tax Topic 401, Mga sahod at suweldo',
          url: 'https://www.irs.gov/taxtopics/tc401',
        },
        {
          label: 'Social Security Administration — POMS RS 01402.038, Mga plano ng kalusugang may kaugnayan sa tax',
          url: 'https://secure.ssa.gov/poms.nsf/lnx/0301402038',
        },
        {
          label: 'IRS — Tax Topic 511, Withholding',
          url: 'https://www.irs.gov/taxtopics/tc511',
        },
      ],
      relatedGuides: [
        {
          slug: 'net-pay-calculator-explained',
          title: 'Paano kinakalkula ang take-home pay',
        },
      ],
    },

    'income-tax': {
      name: 'Calculator ng Federal Income Tax',
      title: 'Federal Income Tax Calculator para sa 2026 Tax Year',
      description:
        'Kalkulahin ang 2026 federal income tax kasama ang state tax ng iyong estado, filing status at deduction, at ang effective at marginal rates nang magkatabi.',
      short: 'Federal at state income tax sa isang taon ng kita, kasama ang dalawang rate.',
      category: 'Sahod',
      methodNote:
        'Ang federal brackets at standard deduction ay ang mga 2026 na datos mula sa Rev. Proc. 2025-32, na inilathala noong 3 Nobyembre 2025. Ang state tax ay kinakalkula mula sa 2026 brackets, standard deduction, personal exemption, at credits ng estadong pipiliin mo, na kinuha mula sa mga talahanayan ng Tax Foundation noong 28 Abril 2026. Ang talahanayan ng head of household, federal income tax deduction, at state credits ay mula mismo sa mga form ng mga estadong kaugnay nito. Hindi kasama sa kalkulasyong ito ang payroll taxes na bawas sa sahod; nasa take-home pay calculator ang mga ito.',
      script: {
        stateDetected: 'Pinunan para sa {state}: ang estadong pinanggalingan ng iyong request.',
        childrenTotal: 'Kabuuang bilang ng mga kwalipikadong anak: {count}',
      },
      fields: {
        grossIncome: 'Gross income para sa taon',
        filingStatus: 'Filing status',
        itemisedDeduction: 'Itemized deduction',
        standardDeduction: 'Standard deduction',
        useStandard: 'Gumamit ng standard deduction',
        state: 'Estado',
        stateHint: 'para sa buwis ng estado',
        stateNone: 'Walang estado',
        children: 'Mga kwalipikadong anak',
        childrenHint: 'batay sa edad sa dulo ng taon ng buwis',
        childBand: 'Anak na may edad na {range}',
        stateTaxOverride: 'Ang sarili mong buwis ng estado',
        stateTaxOverrideHint: 'iwanang blangko upang gamitin ang modelo',
        preTax: 'Mga deduction bago ang buwis',
        preTaxHint: '401(k), HSA, FSA kada taon',
        perYear: 'kada taon',
      },
      terms: {
        filingStatuses: {
          single: 'Single',
          married: 'Mag-asawa na mag-file nang magkasama',
          head: 'Head of household',
        },
      },
      result: {
        headlineLabel: 'Pederal na buwis sa kita',
        taxableIncome: 'Taxable income',
        deductionApplied: 'Nailapat na deduction',
        standardDeduction: 'Standard deduction',
        itemisedDeduction: 'Itemized deduction',
        federalTax: 'Pederal na buwis sa kita',
        stateTaxableIncome: 'Taxable income ng estado',
        stateCredits: 'Mga credit ng estado',
        stateChildCredit: 'Credit ng child tax ng estado',
        federalTaxDeducted: 'Federal tax na ibinawas',
        stateTax: 'Buwis sa kita ng estado',
        totalTax: 'Kabuuang tax',
        effectiveRate: 'Epektibong rate',
        marginalRate: 'Marginal na rate',
        afterTax: 'Kitaon pagkatapos ng buwis',
        note:
          'Ang applied na deduction ay ang mas malaki sa dalawa: ang standard deduction para sa filing status, o ang itemized deduction na inilagay mo. Kinakalkula ang state tax batay sa estado na pipiliin mo.',
      },
      resultNote:
        'Ang numero ay ang buwis na dapat bayaran, hindi ang halagang na-withhold mula sa sahod. Ang pederal na numero ay hindi kasama ang mga pederal na credit o ang mga bayad na nagawa na sa loob ng taon; ang numero ng estado ay kasama ang mga credit ng estado na dala ng modelo.',
      chart: {
        title: 'Ang natitira sa kita',
        note: 'Isang bar para sa taon, na nahahati sa bahaging nananatili sa iyo at bahaging napupunta sa buwis.',
        xAxis: 'none',
        series: [
          { key: 'afterTax', label: 'Kitaon pagkatapos ng buwis' },
          { key: 'federal', label: 'Pederal na buwis sa kita' },
          { key: 'state', label: 'Buwis sa kita ng estado' },
        ],
      },
      formula:
        'taxable income = gross income − mga deduction bago ang tax − deduction; tax = bracket table na applied sa taxable income; state tax = state brackets na applied sa adjusted gross income pagkatapos ng state standard deduction at exemption, pagkatapos ng federal income tax na binayaran kung allowed ito ng state, at pagkatapos ng state credits',
      method: [
        'Nagsisimula ang kalkulasyon sa gross income para sa taon at ibinabawas ang mga pre-tax deduction dahil hindi binubuwisang kita ang ambag sa 401(k) o sa health account.',
        'Susunod ang deduction. Ginagamit ang standard deduction para sa filing status kung walang itemized deduction na inilalagay ang mambabasa, at ang mas malaki sa dalawa ang naaangkop. Ang standard deduction para sa 2026 ay $16,100 para sa single filer, $32,200 para sa married filing jointly, at $24,150 para sa head of household.',
        'Ang natitira ay taxable income, at ang buwis ay ang 2026 bracket table na nalalapat dito. Ang bawat bracket ay may nakapirming halagang buwis dagdag ang porsyento ng kita na lampas sa ibabang hangganan ng bracket na iyon, gaya ng ini-publish ng IRS.',
        'Sinasagot ng dalawang rate ang iba\'t ibang tanong. Ang marginal rate ay ang rate na ipinapataw sa susunod na dolyar ng taxable income, na siyang pinakamataas na bracket na maaabot ng kita. Ang effective rate ay ang kabuuang buwis na hinati sa buong kita, at mas mababa ito dahil ang mas mataas na bracket ay nalalapat lamang sa bahagi ng kita na lampas sa mga ito.',
        'Ang buwis ng estado ay kinakalkula nang hiwalay. Nagsisimula ang estado sa adjusted gross income, ibinabawas ang sarili nitong standard deduction at personal exemption kung ibinibigay ito bilang bawas sa kita, inilalapat ang sarili nitong brackets, at ibinabawas ang mga credit na ibinibigay nito. Sa mga estadong nagbibigay ng exemption o standard deduction bilang credit, ibinabawas ito sa buwis, kung saan binibilang ang mga credit na iyon.',
        'Ginagamit ang talaan ng filing status. May sariling head of household table ang mga estadong naglalathala nito, na kinuha rito mula sa kanilang sariling mga form. Ang mga estadong walang sariling talaan ay kinakalkula mula sa talaan ng single filer.',
        'Tatlong estado ang nagpapahintulot sa taxpayer na ibawas ang binayarang federal income tax: Alabama, Missouri, at Oregon. Sa mga estadong iyon, ibinabawas ang deduction sa kita bago ilapat ang brackets ng estado, na may limit at bahagi na itinatakda ng bawat estado.',
        'Kinakalkula ang mga credit ng estado batay sa edad ng mga anak, dahil doon nakasalalay ang mga ito. Nagbibigay ang New York ng $1,000 para sa batang wala pang apat na taon at $500 para sa batang apat hanggang labing-anim na taon, nagbibigay ang Minnesota ng $1,800 para sa batang wala pang labing-walong taon, at walang ibinibigay ang ilang estado para sa batang lumampas na sa isang partikular na edad.',
      ],
      limits: [
        'Hindi nito isinasama ang mga federal tax credit. Pinabababa ng federal child tax credit, federal earned income credit, at education credits ang buwis at wala sa kalkulasyon.',
        'Hindi nito isinasama ang pagkakaiba sa pagitan ng capital gains at ordinary income, kaya ang taon na may investment income ay kinakalkula sa mga ordinary rate.',
        'Hindi nito isinasama ang senior deduction, o anumang deduction sa labas ng mga standard at itemized na halagang inilagay mo.',
        'Hindi nito isinasama ang self-employment tax, na sinisingil sa net earnings ng self-employed na tao at may sariling base at rate.',
        'Hindi nito isinasama ang state at local income tax deduction na pinapayagan ng maraming estado sa loob ng kanilang mga itemized deduction.',
        'Hindi nito isinasama ang mga rate ng capital gains, ang mga surtax na ipinapataw ng ilang estado sa matataas na kita, o ang mga buwis ng lungsod at county.',
        'Hindi nito ginagamit ang head of household table ng Vermont, na paunang datos pa lamang ang mga rate para sa 2026, kaya ang head of household sa Vermont ay kinakalkula mula sa talaan ng single filer.',
        'Hindi nito kasama ang lahat ng credit ng estado. Naroroon dito ang state earned income tax credit para sa mga estadong itinatakda ito bilang porsiyento ng federal credit at para sa tatlong estadong kinakalkula nang sarili nila, at naroroon din ang child tax credit para sa mga estadong nakasalalay ang credit sa edad ng anak. Wala rito ang mga credit ng iba pang estado.',
      ],
      faq: [
        {
          q: 'Aling deduction ang dapat kong gamitin?',
          a: 'Ang standard deduction, maliban kung mas malaki ang kabuuan ng mga itemized deduction. Ipapakita ng calculator nang magkatabi ang standard deduction para sa filing status at ang itemized na halaga, kaya isang sulyap lang ang paghahambing.',
        },
        {
          q: 'Ano ang pagkakaiba ng effective rate at marginal rate?',
          a: 'Ang marginal rate ay ang rate na ipinapataw sa susunod na dolyar ng taxable income. Ang effective rate ay ang kabuuang tax na hinati sa buong kita, at mas mababa ito dahil ang mga bracket sa itaas ng una ay nalalapat lamang sa bahagi ng kita na lampas sa mga bracket na iyon.',
        },
        {
          q: 'Bakit tumataas ang tax sa ilang partikular na kita?',
          a: 'Iyan ang hangganan ng bracket. Kapag lampas na rito, ang susunod na dolyar ay binubuwisan sa mas mataas na rate, kaya mas mabilis tumataas ang tax kaysa kita. Ipinapakita ng marginal rate kung saang band ng kita ka nabibilang.',
        },
        {
          q: 'Kasama ba rito ang Social Security at Medicare?',
          a: 'Hindi. Mga payroll tax ang mga ito na ibinabawas sa sahod, may sarili silang ceilings, at kinakalkula sa take-home pay calculator.',
        },
        {
          q: 'Ano ang bilang ng state tax?',
          a: 'Ang tax na ipinapataw mismo ng estado, kinakalkula mula sa mga bracket ng estado para sa 2026, standard deduction nito, personal exemption nito, at mga credit nito. Napipili ang estado mula sa listahan, at pinupunan ito ng pahina batay sa iyong request kapag natukoy ng network ang estado. Kapag nagpalit ka ng estado, nagbabago rin ang kabuuang bilang.',
        },
        {
          q: 'Maaari ba akong magpasok ng sarili kong state tax?',
          a: 'Oo. Ang field sa ilalim ng estado ay tumatanggap ng bilang at pinapalitan nito ang kinalkulang bilang. Walang laman ito sa simula, at habang walang laman ito, ang kalkulasyon ang ipinapakita ng pahina.',
        },
        {
          q: 'Bakit hinihingi ng pahina ang edad ng bawat anak?',
          a: 'Dahil nakadepende ang mga state child tax credit sa edad ng anak. Nagbibigay ang New York ng $1,000 para sa anak na wala pang apat na taon at $500 para sa anak na mula apat hanggang labing-anim na taon, nagbibigay ang Minnesota ng $1,800 para sa anak na wala pang labing-walong taon, at walang ibinibigay ang ilang estado para sa anak na lumampas na sa ilang partikular na edad. Ang mga band ay ang mga edad kung saan naghahati ang mga estado, at ang dami ng mga anak sa bawat band ay siyang binibilang ng earned income credit.',
        },
        {
          q: 'Ito ba ang halagang babayaran ko?',
          a: 'Ito ang tax bago ang mga credit at bago ang mga bayad na ginawa na sa loob ng taon. Idinaragdag ng return ang mga credit, idinaragdag ang iba pang kita na hindi dumaan sa payroll, at ibinabawas ang mga naunang bayad.',
        },
      ],
      sources: [
        {
          label: 'IRS — Rev. Proc. 2025-32, mga pagsasaayos dahil sa inflation para sa tax year ng 2026',
          url: 'https://www.irs.gov/irb/2025-45_IRB',
        },
        {
          label: 'IRS — Tax Topic 505, Tax Withholding at Estimated Tax',
          url: 'https://www.irs.gov/taxtopics/tc505',
        },
        {
          label: 'IRS — Tax Topic 611',
          url: 'https://www.irs.gov/taxtopics/tc611',
        },
        {
          label: 'Tax Foundation — Mga Rate at Bracket ng Individual Income Tax ng mga Estado, 2026',
          url: 'https://taxfoundation.org/data/all/state/state-income-tax-rates-2026/',
        },
        {
          label: 'Tax Foundation — Facts & Figures 2026, mga rate ng individual income tax ng mga estado noong 28 Abril 2026',
          url: 'https://taxfoundation.org/data/all/state/2026-state-tax-data/',
        },
      ],
      relatedGuides: [
        {
          slug: 'income-tax-calculator-explained',
          title: 'Paano kinakalkula ang federal income tax',
        },
      ],
    },

    'debt-payoff': {
      name: 'Calculator ng Pagbabayad ng Utang',
      title: 'Debt Payoff Calculator: Avalanche at Snowball',
      description:
        'Ihambing ang pagbabayad ng ilang utang nang sabay: minimum lang, avalanche o snowball, kasama ang mga buwan bago maging debt-free at ang matitipid na interes.',
      short: 'Bayaran ang ilang utang nang sabay at ihambing ang pagkakasunod-sunod.',
      category: 'Utang',
      methodNote:
        'Ang modelo ay isang simulasyon buwan sa buwan: ang interes ay naiipon sa balanse sa simula ng bawat buwan, ang bawat utang na hindi pa bayad ay may sariling minimum na bayad, at ang natitirang pera ay napupunta sa utang na itinuturo ng napiling pagkakasunod-sunod.',
      fields: {
        debtName: 'Utang',
        balance: 'Balanse',
        rate: 'Rate ng interes',
        minimum: 'Minimum na bayad',
        addDebt: 'Magdagdag ng utang',
        removeDebt: 'Alisin ang utang na ito',
        extraPayment: 'Karagdagang bayad kada buwan',
        extraPaymentHint: 'sa ibabaw ng bawat minimum na bayad',
      },
      terms: {
        strategies: {
          minimum: 'Minimum lamang',
          avalanche: 'Avalanche',
          snowball: 'Snowball',
        },
        orderHints: {
          avalanche: 'pinakamataas na rate ng interes muna',
          snowball: 'pinakamaliit na balanse muna',
        },
      },
      result: {
        headlineLabel: 'Natipid na interes',
        interestSaved: 'Natipid na interes kumpara sa minimum lamang',
        monthsToFree: 'Mga buwan hanggang maging debt-free',
        totalInterest: 'Kabuuang interes',
        totalPaid: 'Kabuuang bayad',
        minimumOnly: 'Minimum lamang',
        avalanche: 'Avalanche',
        snowball: 'Snowball',
        minimumsNeverCover: 'Hindi kailanman nababayaran',
        minimumsNeverCoverNote:
          'Hindi bababa sa isa sa mga utang na ito ang may buwanang interes na mas malaki kaysa sa bayad, kaya lumalaki ang balanse nito sa halip na lumiit. Ang isang takbo na hindi kailanman nakakapagbayad ng mga utang ay walang tapos na iskedyul, kaya walang ipinapakita na buwan at walang interes: ang mga numerong iyon ay naglalarawan sa pagtatapos ng simulation at hindi sa mga utang.',
        note:
          'Inuuna ng avalanche ang pinakamataas na rate at ito ang may pinakamaliit na kabuuang interes. Inuuna ng snowball ang pinakamaliit na balanse at mas maagang natatapos ang utang na iyon. Ang pagkakaiba sa dalawa ay ang halaga ng pagkakasunod-sunod.',
      },
      resultNote:
        'Ginagamit ng tatlong takbo ang parehong mga utang at parehong dagdag na bayad. Ang tanging nagbabago ay ang pagkakasunod-sunod kung saan ilalagay ang dagdag na pera.',
      chart: {
        title: 'Ang balanse sa ilalim ng bawat pagkakasunod-sunod',
        note: 'Hindi isinama ang isang takbo na hindi kailanman nakakapagbayad ng mga utang: lumalaki ang balanse nito sa halip na lumiliit, at ang hugis ng linya ay naglalarawan sa pagtatapos ng simulation at hindi sa isang iskedyul. Ang linya para sa dagdag na bayad ay umaabot sa zero.',
        xAxis: 'years',
        series: [
          { key: 'avalanche', label: 'Avalanche' },
          { key: 'snowball', label: 'Snowball' },
          { key: 'minimumOnly', label: 'Minimum lamang' },
        ],
      },
      formula:
        'interest para sa buwan = balanse sa simula ng buwan × annual rate ÷ 12; bawat bukas na debt ay may sariling minimum payment, interest muna at principal pagkatapos; ang natitirang pera ay napupunta sa debt na itinuturo ng pagkakasunod-sunod',
      method: [
        'Ang kalkulasyon ay simulation ng buwan sa buwan. Sa simula ng bawat buwan, sinisingil ang interes sa balanse at idinadagdag dito. Ang perang available sa buwang iyon ay kabuuan ng lahat ng minimum na bayad at ang karagdagang bayad na inilagay mo. Bawat utang na mayroon pang balanse ay may sariling minimum na bayad, at saklaw ng bayad na iyon ang interes muna at ang principal pagkatapos.',
        'Kapag nabayaran na ang isang utang, wala na itong minimum na bayad, at napupunta ang minimum na iyon sa perang para sa susunod na utang. Ito ang mekanismo sa likod ng pagkakaiba ng mga pagkakasunod-sunod: ang parehong buwanang halaga, na ginagastos sa ibang utang, ay mas maagang nagpapahinto sa ibang mga balanse.',
        'Sa avalanche order, napupunta muna ang karagdagang pera sa pinakamataas na rate ng interes. Ito ang may pinakamaliit na kabuuang interes, dahil ang interes na pinahihinto nito ang pinakamahal na perang binabayaran ng mambabasa.',
        'Sa snowball order, napupunta muna ang karagdagang pera sa pinakamaliit na balanse. Mas malaki ang kabuuang interes nito pero mas maagang natatapos ang isang account, at ibang uri iyon ng resulta. Ipinapakita ng calculator ang dalawa, at ang natipid na interes sa bawat kaso, upang maihambing ang dalawa gamit ang parehong mga numero.',
      ],
      limits: [
        'Hindi nito isinasama ang mga variable na rate. Ang credit card na may variable na rate ay nagbabago ng interes habang gumagalaw ang index, at ipinapalagay ng iskedyul na nakasulat dito na nananatiling pareho ang rate na inilagay.',
        'Hindi nito isinasama ang mga bayarin: ang mga late fee, balance transfer fee at taunang bayarin sa card ay wala sa kabuuan.',
        'Kada buwan nito sinisingil ang interes. Ang credit card na nagko-compound araw-araw ay may bahagyang mas malaking interes sa isang taon, at karaniwang bahagyang mas mataas ang totoong halaga sa balanse ng card kaysa sa ipinapakita rito.',
        'Hindi nito isinasama ang paraan ng pagbubuwis ng interes, na maaaring i-deduct sa ilang utang ngunit hindi sa iba.',
        'Hindi nito isinasama ang pagbabago sa mga minimum na bayad, na minsan ay ibinababa ng mga lender dahil sa kahirapan at minsan ay itinataas habang lumiliit ang balanse.',
      ],
      faq: [
        {
          q: 'Ano ang pagkakaiba ng avalanche at snowball?',
          a: 'Ang pagkakaayos lamang. Sa avalanche, ipinapadala ang karagdagang pera sa pinakamataas na interes muna; sa snowball, sa pinakamaliit na balanse muna. Pareho ang mga utang, minimum payment, at karagdagang bayad sa dalawang kalkulasyon.',
        },
        {
          q: 'Alin ang nakakatipid ng mas maraming pera?',
          a: 'Avalanche, dahil sa interes. Inuuna ng karagdagang pera ang pinakamahal na utang, kaya mas kaunting interes ang naiipon habang buhay ang mga utang. Ipinapakita ng calculator ang pagkakaiba ng naipong interes sa bawat pagkakaayos.',
        },
        {
          q: 'Bakit may snowball kung mas mahal ito?',
          a: 'Inuuna nitong bayaran ang pinakamaliit na balanse, kaya mas maagang umaabot sa zero ang isang balanse. Iba ito sa resultang sinusukat ng interes, at ipinapakita ng calculator ang dalawa upang maihambing sa parehong mga numero.',
        },
        {
          q: 'Paano kinakalkula ang interes?',
          a: 'Batay sa balanse sa simula ng bawat buwan, sa annual rate na hinati sa labindalawa, at idinadagdag sa balanse. Pagkatapos, ang bayad ay napupunta muna sa interes at pagkatapos ay sa principal.',
        },
        {
          q: 'Ano ang nangyayari sa minimum payment ng utang na nabayaran na?',
          a: 'Idinadagdag ito sa perang papunta sa susunod na utang, kaya hindi kailanman bumababa ang buwanang halagang napupunta sa mga utang. Iyan ang dahilan kung bakit mas maikli ang mga petsa ng pagbabayad kaysa sa kabuuan ng hiwalay na iskedyul.',
        },
        {
          q: 'Isinasa-account ba nito ang daily compounding ng credit card?',
          a: 'Hindi. Isang beses sa isang buwan naniningil ng interes ang modelo. Ang card na nagko-compound araw-araw ay bahagyang mas mahal sa isang taon, kaya karaniwang bahagyang mas mataas ang totoong numero ng balanse ng card kaysa sa ipinapakita rito.',
        },
      ],
      sources: [
        {
          label: 'CFPB — Magtanong sa CFPB, mga tanong at sagot ng mga consumer',
          url: 'https://www.consumerfinance.gov/ask-cfpb/',
        },
        {
          label: 'CFPB — Mga tool para sa credit card at gabay para sa mga consumer',
          url: 'https://www.consumerfinance.gov/consumer-tools/credit-cards/',
        },
      ],
      relatedGuides: [
        {
          slug: 'debt-payoff-calculator-explained',
          title: 'Paano gumagana ang pagbabayad ng ilang utang',
        },
      ],
    },

    'debt-snowball': {
      name: 'Kalkulador ng Snowball sa Utang',
      title: 'Kalkulador ng snowball: mas maliit na balanse muna',
      description:
        'Kalkulador ng snowball sa utang: bawat sobrang piso ay napupunta sa pinakamaliit na balanse muna, kasama ang mga buwan hanggang mabayaran ang lahat at ang interes.',
      short: 'Bayaran muna ang pinakamaliit na balanse, kasama ang mga buwan hanggang wala nang utang.',
      category: 'Utang',
      methodNote:
        'Ang modelo ay ang buwan-buwang simulation na gamit ng site sa bawat pagkakasunod-sunod ng bayad. Ang snowball ay isa sa dalawang order; pinapatakbo ng kalkulador ng pagbabayad ng utang ang parehong mga utang sa dalawa.',
      fields: {
        debtName: 'Utang',
        balance: 'Balanse',
        rate: 'Rate ng interes',
        minimum: 'Minimum na bayad',
        addDebt: 'Magdagdag ng utang',
        removeDebt: 'Alisin ang utang na ito',
        extraPayment: 'Karagdagang bayad kada buwan',
        extraPaymentHint: 'sa ibabaw ng bawat minimum na bayad',
      },
      result: {
        headlineLabel: 'Natipid na interes kumpara sa minimum lamang',
        monthsToFree: 'Mga buwan hanggang maging debt-free',
        totalInterest: 'Kabuuang interes',
        totalPaid: 'Kabuuang bayad',
        minimumOnly: 'Minimum lamang',
        minimumsNeverCover: 'Hindi kailanman nababayaran',
        minimumsNeverCoverNote:
          'Hindi bababa sa isa sa mga utang na ito ang may buwanang interes na mas malaki kaysa sa bayad, kaya lumalaki ang balanse nito sa halip na lumiit. Ang isang takbo na hindi kailanman nakakapagbayad ng mga utang ay walang tapos na iskedyul, kaya walang ipinapakita na buwan at walang interes: ang mga numerong iyon ay naglalarawan sa pagtatapos ng simulation at hindi sa mga utang.',
        note: 'Ang order na snowball, sa mga utang at karagdagang bayad na inilagay mo.',
      },
      resultNote:
        'Pareho ang mga utang at pareho ang karagdagang bayad sa dalawang linya. Ang tanging nagbabago ay kung saan napupunta ang sobrang pera.',
      chart: {
        title: 'Ang balanse sa order na snowball',
        note: 'Hindi isinama ang takbo na hindi kailanman nakakapagbayad ng mga utang: lumalaki ang balanse nito sa halip na lumiliit. Ang linya para sa dagdag na bayad ay umaabot sa zero.',
        xAxis: 'years',
        series: [
          { key: 'order', label: 'Snowball' },
          { key: 'minimumOnly', label: 'Minimum lamang' },
        ],
      },
      formula:
        'interes ng buwan = balanse sa simula ng buwan × taunang rate ÷ 12; bawat bukas na utang ay kumukuha ng sariling minimum na bayad; ang natitira ay napupunta sa pinakamaliit na balanse, at pagkatapos itong mabayaran ay sa susunod',
      method: [
        'Ang kalkulasyon ay simulation buwan-buwan. Sa simula ng bawat buwan, sinisingil ang interes sa balanse at idinadagdag ito. Ang perang magagamit sa buwang iyon ay ang kabuuan ng lahat ng minimum na bayad at ang karagdagang bayad na inilagay sa kaliwa.',
        'Sa snowball, ang sobrang pera ay napupunta sa utang na may pinakamaliit na balanse. Binabayaran muna ng bayad ang interes ng buwang iyon at ang natitira ang nagpapababa sa balanse. Kapag nabayaran na ang utang, ang minimum na bayad nito ay sumasama sa perang napupunta sa susunod na pinakamaliit na balanse, kaya hindi bumababa ang perang lumalabas sa account bawat buwan.',
        'Iyan ang buong pagkakaiba nito sa order na avalanche: parehong buwanang kabuuan, ibang utang lang ang pinupuntahan. Naabot ng pinakamaliit na balanse ang zero nang mas maaga, at ang interes sa buong plano ay mas mataas kaysa sa avalanche sa parehong mga numero.',
      ],
      limits: [
        'Hindi nito isinasama ang mga variable na rate. Ang credit card na may variable na rate ay nagbabago ng interes habang gumagalaw ang index, at ipinapalagay ng iskedyul na nakasulat dito na nananatiling pareho ang rate na inilagay.',
        'Hindi nito isinasama ang mga bayarin: ang mga late fee, balance transfer fee at taunang bayarin sa card ay wala sa kabuuan.',
        'Kada buwan nito sinisingil ang interes. Ang credit card na nagko-compound araw-araw ay may bahagyang mas malaking interes sa isang taon, at karaniwang bahagyang mas mataas ang totoong halaga sa balanse ng card kaysa sa ipinapakita rito.',
        'Hindi nito isinasama ang pagbabago sa minimum na bayad, na kung minsan ay binabawasan ng nagpapautang kapag nahihirapan ang nangungutang at kung minsan ay itinataas kapag bumababa ang balanse.',
      ],
      faq: [
        {
          q: 'Ano ang order na snowball?',
          a: 'Bawat utang ay kumukuha ng sariling minimum na bayad, at ang sobrang pera ay napupunta sa utang na may pinakamaliit na balanse hanggang mabayaran ito. Pagkatapos, ang minimum na bayad nito ay sumasama sa perang napupunta sa susunod na pinakamaliit na balanse.',
        },
        {
          q: 'Bakit mas maagang nababayaran ng snowball ang isang utang?',
          a: 'Dahil ang sobrang pera ay nakatuon sa balanse na pinakakonting piso ang kailangan bago mawala. Naabot ng pinakamaliit na utang ang zero sa mga unang buwan, at ang bayad na dating napupunta doon ay libre na para sa susunod.',
        },
        {
          q: 'Magkano ang mas mahal ng snowball kumpara sa avalanche?',
          a: 'Mas mataas ang kabuuang interes, sa parehong mga utang at parehong karagdagang bayad. Hinihinto muna ng sobrang pera ang pinakamaliit na balanse at hindi ang pinakamahal na utang, kaya nagpapatuloy ang mamahaling interes sa daan. Ipinapakita ng kalkulador ng pagbabayad ng utang ang pagkakaiba ng dalawang takbo sa dolyar.',
        },
        {
          q: 'Paano kinakalkula ang interes dito?',
          a: 'Sa balanse sa simula ng bawat buwan, gamit ang taunang rate na hinati sa labindalawa, at idinadagdag ito sa balanse. Pagkatapos, ang mga bayad ay napupunta muna sa interes na iyon at pagkatapos sa prinsipal.',
        },
      ],
      sources: [
        {
          label: 'CFPB — Magtanong sa CFPB, mga tanong at sagot ng mga consumer',
          url: 'https://www.consumerfinance.gov/ask-cfpb/',
        },
        {
          label: 'CFPB — Mga tool para sa credit card at gabay para sa mga consumer',
          url: 'https://www.consumerfinance.gov/consumer-tools/credit-cards/',
        },
      ],
      relatedGuides: [
        {
          slug: 'debt-payoff-calculator-explained',
          title: 'Paano gumagana ang pagbabayad ng ilang utang',
        },
      ],
    },

    'debt-avalanche': {
      name: 'Kalkulador ng Avalanche sa Utang',
      title: 'Kalkulador ng avalanche: pinakamataas na interes muna',
      description:
        'Kalkulador ng avalanche sa utang: bawat sobrang piso ay napupunta sa pinakamataas na rate ng interes muna, kasama ang mga buwan hanggang mabayaran ang lahat at ang natipid na interes.',
      short: 'Bayaran muna ang pinakamataas na rate ng interes, kasama ang natipid na interes.',
      category: 'Utang',
      methodNote:
        'Ang modelo ay ang buwan-buwang simulation na gamit ng site sa bawat pagkakasunod-sunod ng bayad. Ang avalanche ay isa sa dalawang order; pinapatakbo ng kalkulador ng pagbabayad ng utang ang parehong mga utang sa dalawa.',
      fields: {
        debtName: 'Utang',
        balance: 'Balanse',
        rate: 'Rate ng interes',
        minimum: 'Minimum na bayad',
        addDebt: 'Magdagdag ng utang',
        removeDebt: 'Alisin ang utang na ito',
        extraPayment: 'Karagdagang bayad kada buwan',
        extraPaymentHint: 'sa ibabaw ng bawat minimum na bayad',
      },
      result: {
        headlineLabel: 'Natipid na interes kumpara sa minimum lamang',
        monthsToFree: 'Mga buwan hanggang maging debt-free',
        totalInterest: 'Kabuuang interes',
        totalPaid: 'Kabuuang bayad',
        minimumOnly: 'Minimum lamang',
        minimumsNeverCover: 'Hindi kailanman nababayaran',
        minimumsNeverCoverNote:
          'Hindi bababa sa isa sa mga utang na ito ang may buwanang interes na mas malaki kaysa sa bayad, kaya lumalaki ang balanse nito sa halip na lumiit. Ang isang takbo na hindi kailanman nakakapagbayad ng mga utang ay walang tapos na iskedyul, kaya walang ipinapakita na buwan at walang interes: ang mga numerong iyon ay naglalarawan sa pagtatapos ng simulation at hindi sa mga utang.',
        note: 'Ang order na avalanche, sa mga utang at karagdagang bayad na inilagay mo.',
      },
      resultNote:
        'Pareho ang mga utang at pareho ang karagdagang bayad sa dalawang linya. Ang tanging nagbabago ay kung saan napupunta ang sobrang pera.',
      chart: {
        title: 'Ang balanse sa order na avalanche',
        note: 'Hindi isinama ang takbo na hindi kailanman nakakapagbayad ng mga utang: lumalaki ang balanse nito sa halip na lumiliit. Ang linya para sa dagdag na bayad ay umaabot sa zero.',
        xAxis: 'years',
        series: [
          { key: 'order', label: 'Avalanche' },
          { key: 'minimumOnly', label: 'Minimum lamang' },
        ],
      },
      formula:
        'interes ng buwan = balanse sa simula ng buwan × taunang rate ÷ 12; bawat bukas na utang ay kumukuha ng sariling minimum na bayad; ang natitira ay napupunta sa pinakamataas na rate ng interes, at pagkatapos itong mabayaran ay sa susunod',
      method: [
        'Ang kalkulasyon ay simulation buwan-buwan. Sa simula ng bawat buwan, sinisingil ang interes sa balanse at idinadagdag ito. Ang perang magagamit sa buwang iyon ay ang kabuuan ng lahat ng minimum na bayad at ang karagdagang bayad na inilagay sa kaliwa.',
        'Sa avalanche, ang sobrang pera ay napupunta sa utang na may pinakamataas na rate ng interes. Binabayaran muna ng bayad ang interes ng buwang iyon at ang natitira ang nagpapababa sa balanse. Kapag nabayaran na ang utang, ang minimum na bayad nito ay sumasama sa perang napupunta sa susunod na pinakamataas na rate, kaya hindi bumababa ang perang lumalabas sa account bawat buwan.',
        'Napili ang order na ito para ihinto muna ang pinakamahal na interes, kaya sa parehong mga utang at parehong karagdagang bayad, mas mababa ang interes ng avalanche sa dalawang order. Hindi nito naabot ang zero sa isang balanse nang kasing aga ng snowball, at ipinapakita ng kalkulador ang mga buwan sa pareho.',
      ],
      limits: [
        'Hindi nito isinasama ang mga variable na rate. Ang credit card na may variable na rate ay nagbabago ng interes habang gumagalaw ang index, at ipinapalagay ng iskedyul na nakasulat dito na nananatiling pareho ang rate na inilagay.',
        'Hindi nito isinasama ang mga bayarin: ang mga late fee, balance transfer fee at taunang bayarin sa card ay wala sa kabuuan.',
        'Kada buwan nito sinisingil ang interes. Ang credit card na nagko-compound araw-araw ay may bahagyang mas malaking interes sa isang taon, at karaniwang bahagyang mas mataas ang totoong halaga sa balanse ng card kaysa sa ipinapakita rito.',
        'Hindi nito isinasama ang pagbabago sa minimum na bayad, na kung minsan ay binabawasan ng nagpapautang kapag nahihirapan ang nangungutang at kung minsan ay itinataas kapag bumababa ang balanse.',
      ],
      faq: [
        {
          q: 'Ano ang order na avalanche?',
          a: 'Bawat utang ay kumukuha ng sariling minimum na bayad, at ang sobrang pera ay napupunta sa utang na may pinakamataas na rate ng interes hanggang mabayaran ito. Pagkatapos, ang minimum na bayad nito ay sumasama sa perang napupunta sa susunod na pinakamataas na rate.',
        },
        {
          q: 'Bakit mas mababa ang interes ng avalanche?',
          a: 'Dahil ang sobrang pera ay dumadapo sa balanseng pinakamahal ang singil bawat buwan. Bawat piso ng prinsipal na inaalis sa balanseng iyon ay pumipigil sa pinakamataas na rate sa plano, kaya mas kaunti ang interes na naipon sa buong panahon ng mga utang.',
        },
        {
          q: 'Magkano ang natitipid ng avalanche kumpara sa minimum lamang?',
          a: 'Ipinapakita ng kalkulador ang pagkakaiba ng takbo ng avalanche at ng parehong mga utang na binabayaran lamang ng minimum. Halaga ito sa dolyar para sa mga numerong inilagay mo, at blangko ito kapag hindi kayang bayaran ng minimum ang mga utang.',
        },
        {
          q: 'Paano kinakalkula ang interes dito?',
          a: 'Sa balanse sa simula ng bawat buwan, gamit ang taunang rate na hinati sa labindalawa, at idinadagdag ito sa balanse. Pagkatapos, ang mga bayad ay napupunta muna sa interes na iyon at pagkatapos sa prinsipal.',
        },
      ],
      sources: [
        {
          label: 'CFPB — Magtanong sa CFPB, mga tanong at sagot ng mga consumer',
          url: 'https://www.consumerfinance.gov/ask-cfpb/',
        },
        {
          label: 'CFPB — Mga tool para sa credit card at gabay para sa mga consumer',
          url: 'https://www.consumerfinance.gov/consumer-tools/credit-cards/',
        },
      ],
      relatedGuides: [
        {
          slug: 'debt-payoff-calculator-explained',
          title: 'Paano gumagana ang pagbabayad ng ilang utang',
        },
      ],
    },

    'amortization-calculator': {
      name: 'Kalkulador ng Amortisasyon',
      title: 'Kalkulador ng amortisasyon: iskedyul ng loan kada taon',
      description:
        'Kalkulador ng amortisasyon: ang buwanang bayad sa isang loan na may nakapirming rate, ang kabuuang interes, at ang prinsipal, interes at natitirang balanse sa bawat taon.',
      short: 'Ang buwanang bayad, kabuuang interes at iskedyul kada taon ng isang loan.',
      category: 'Bahay',
      methodNote:
        'Ang bayad, iskedyul at epekto ng karagdagang bayad sa prinsipal ay nakasaad sa ibaba. Ang loan lang ang isinasama ng pahinang ito: wala rito ang property tax, insurance at HOA.',
      fields: {
        loanAmount: 'Halaga ng loan',
        interestRate: 'Rate ng interes',
        annualFixed: 'taunan, nakapirmi',
        loanTerm: 'Termino ng loan',
        extraPrincipal: 'Karagdagang bayad sa prinsipal',
        perMonth: 'kada buwan',
        firstPayment: 'Unang bayad',
        month: 'buwan',
      },
      terms: {
        years: (n: number) => `${n} taon`,
      },
      table: {
        heading: 'Ang iskedyul, taon sa taon',
        year: 'Taon',
        principal: 'Prinsipal',
        interest: 'Interes',
        balance: 'Balanse',
      },
      result: {
        headlineLabel: 'Buwanang bayad (prinsipal at interes)',
        totalInterest: 'Kabuuang interes',
        totalPaid: 'Kabuuang bayad',
        paidOff: 'Bayad na ang loan',
        note: 'Ang bayad, interes at balanse, gamit ang mga numerong inilagay mo.',
      },
      resultNote:
        'Palitan ang anumang field at muling binubuo ang iskedyul habang nagta-type ka. Sa pahinang ito isinasagawa ang pagkalkula; walang ipinapadala sa kahit saan.',
      chart: {
        title: 'Ang balanse at ang interes, taon sa taon',
        note: 'Bumababa ang balanse habang nababayaran ang loan, at bumababa rin ang interes na sinisingil bawat taon.',
        xAxis: 'years',
        series: [
          { key: 'balance', label: 'Balanse' },
          { key: 'interest', label: 'Interes na binayaran' },
        ],
      },
      formula: 'M = P · r(1 + r)ⁿ / ((1 + r)ⁿ − 1)',
      method: [
        'Ang buwanang bayad sa iskedyul ay mula sa karaniwang pormula ng amortisasyon, ang pormulang ginagamit din ng nagpapautang:',
        'Ang P ay ang halagang inutang, ang r ay ang taunang rate na hinati sa labindalawa, at ang n ay ang termino sa mga buwan. Mula sa isang numerong iyon, binubuo ang iskedyul buwan-buwan: sinisingil ang interes sa balanseng natitira sa simula ng buwan, at ang natitira ng bayad pagkatapos ng interes ay nagpapababa sa balanse.',
        'Pinagsasama ng talahanayan ang mga buwan sa mga taon. Bawat hilera ay isang taon ng mga bayad: ang prinsipal na napunta sa balanse, ang interes na sinisingil, at ang balanseng natitira sa katapusan ng taon.',
        'Ang karagdagang buwanang bayad ay napupunta sa prinsipal, kaya binabawasan nito ang balanseng pagsisingilan ng interes sa susunod na buwan. Nananatili ang bayad sa iskedyul, mas maagang matatapos ang loan, at bumababa ang kabuuang interes.',
      ],
      limits: [
        'Nakapirming rate lamang ang isinasama nito. Ang loan na may variable na rate o credit line ay nagbabago ng interes habang gumagalaw ang index, at ipinapalagay ng iskedyul na ito na nananatiling pareho ang rate na inilagay.',
        'Ang loan lang ang saklaw nito. Ang property tax, insurance sa bahay at HOA ay mga gastos sa tabi ng loan at wala sa mga numerong ito.',
        'Hindi kasama ang mga bayarin: ang origination charge, points, closing cost at late fee ay wala sa kabuuan.',
        'Ipinapalagay nito ang isang bayad bawat buwan na walang laktaw o atraso, at rate na hindi nagbabago bago mabayaran ang loan.',
      ],
      faq: [
        {
          q: 'Ano ang iskedyul ng amortisasyon?',
          a: 'Ito ang loan na nakasulat bayad sa bawat bayad: magkano sa bawat bayad ang interes, magkano ang nagpapababa sa balanse, at ano ang natitira pagkatapos. Ang talahanayan sa pahinang ito ay ang parehong iskedyul na pinagsama kada taon.',
        },
        {
          q: 'Paano kinakalkula ang buwanang bayad?',
          a: 'Gamit ang karaniwang pormula ng amortisasyon: M = P · r(1 + r)ⁿ / ((1 + r)ⁿ − 1), kung saan ang P ay ang halagang inutang, ang r ay ang buwanang rate at ang n ay ang bilang ng mga bayad. Pantay ang bayad; ang paghahati lang nito sa interes at prinsipal ang nagbabago.',
        },
        {
          q: 'Bakit halos interes ang mga unang bayad?',
          a: 'Dahil sinisingil ang interes sa balanseng natitira sa simula ng buwan, at sa unang taon ang balanseng iyon ay malapit sa buong loan. Kaya kinukuha ng interes ang malaking bahagi ng bayad at maliit ang prinsipal, at nagpapalitan sila sa paglipas ng termino.',
        },
        {
          q: 'Magkano ang buwanang bayad sa loan na $320,000 sa 6.5% sa loob ng 30 taon?',
          a: 'Ito ay $2,022.62 kada buwan, at ang interes sa buong panahon ng loan ay $408,140.64. Sa kabuuan, $728,140.64 ang ibinabalik para sa $320,000 na inutang.',
        },
        {
          q: 'Ano ang nangyayari sa huling bayad?',
          a: 'Ang binilog na buwanang bayad ay nag-iiwan ng ilang sentimo sa dulo ng termino, kaya inaayos ang huling bayad para magsara ang loan sa eksaktong zero. Ganito rin inaayos ng nagpapautang ang huling bayad.',
        },
        {
          q: 'Ang karagdagang bayad ba ay nagpapaikli ng loan o nagpapababa ng bayad?',
          a: 'Nagpapaikli ito ng loan. Ang sobra ay napupunta sa prinsipal, kaya mas maliit ang balanseng pagsisingilan ng interes sa susunod na buwan habang nananatiling pareho ang bayad sa iskedyul. Mas maagang matatapos ang loan at bumababa ang kabuuang interes.',
        },
      ],
      sources: [
        {
          label: 'CFPB — Paano kalkulahin ang bayad sa mortgage',
          url: 'https://www.consumerfinance.gov/ask-cfpb/how-do-i-calculate-my-mortgage-payment-en-144/',
        },
      ],
      relatedGuides: [
        {
          slug: 'how-to-read-an-amortization-schedule',
          title: 'Paano Basahin ang Iskedyul ng Amortisasyon',
        },
        {
          slug: 'how-mortgage-amortization-works',
          title: 'Paano Gumagana ang Amortisasyon ng Mortgage',
        },
      ],
    },

  },
};
