const page = (name, date, url, points, linkLabel = "打开产品页") => ({
  name,
  date,
  url,
  linkLabel,
  points,
});

const part = (name) =>
  `https://www.hamamatsu.com/us/en/product/optical-sensors/infrared-detector/type2-superlattice/${name}.html`;

const sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/p15409-901_kird1137e.pdf";

const index =
  "https://www.hamamatsu.com/us/en/product/optical-sensors/infrared-detector/type2-superlattice.html";

const infocus =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/static/ssd/in_focus/hamahot_2019_t2sl_e.pdf";

export const t2slProducts = [
  {
    id: "p15409",
    date: "2026-07",
    companyId: "hamamatsu",
    category: "product",
    title: "P15409：滨松 Type II 超晶格红外探测器",
    summary:
      "产品页没有写发布日期。手册文件名是 p15409-901_kird1137e.pdf。末页写 Cat. No. KIRD1137E04 和 Jul. 2026 DN，并写 Information described in this material is current as of July 2026，记为约 2026 年 7 月。索引 newState 是 false，是第 1 行，也是这一索引唯一一行。封装 Metal dewar，封装类别 Side-on type，冷却 Liquid nitrogen。感光面 φ0.1 mm，峰值 5.4 μm，截止 14.5 μm。产品页光灵敏度写成 2.6 mA/W，手册写成 2.6 A/W。",
    applications: ["scientific"],
    technologies: [],
    models: [
      page("P15409-901", "2026-07", part("P15409-901"), [
        "产品页没有写发布日期。导语写 Type II superlattice infrared detector。页面标题和 og:title 写成 Type II superlattice infrared detector P15409-901，型号和竖线之间有一个空格。keywords 写 Type II superlattice infrared detector，只写一次，detector 是单数。这一页没有 name=\"description\"。og:description 是空标签，没有 content。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class=\"Txt__Limit\" 里，是一行：High sensitivity and high-speed IR detector (up to 14 μm band)。detector 是单数。μ 是 U+03BC。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文。第一句写 P15409-901 is a Type II superlattice infrared detector with a sensitivity extended to 14 μm band using Hamamatsu unique crystal growth technology and process technology.，句首没有 The，Hamamatsu 后面没有所有格。下一句写 This product is environmentally friendly infrared detector and does not use mercury or cadmium which are substances restricted by the RoHS directive.，detector 是单数，cadmium 后面没有逗号，directive 的 d 是小写，也没有写 lead。末句写 It is a replacement for conventional products containing these substances.。正文后面直接是特性。特性前面是 br，Features 是粗体，后面是 br。三条都是连字符后面有一个空格：High sensitivity、High-speed response、Excellent linearity。下载标 Datasheet 398 KB/PDF。面包屑 aria-label 写 Type II superlattice infrared detector P15409-901。主图 src 写成 k_p15409-901_pp_xx.jpg.thumb.252.252.jpg。主图没有 alt。没有图注。锚点是 Specifications、Spectral response、Dimensional outline (unit: mm) 和 Related documents。unit 的 u 是小写。这一页没有 Linearity 锚点。相关产品列出 Amplifier for infrared detector C4159-01 和 Infrared detector module with preamp C15780-401。C4159-01 是放大器，不是传感器，不放进这一页。C15780-401 是带前置放大器的模块，前缀不同，不放进这一页。一级标题写 P15409-901。这一页没有 State--New。",
        "规格表元件数 1。感光面 φ0.1 mm，φ 是 U+03C6。封装 Metal dewar。封装类别 Side-on type。冷却 Liquid nitrogen。峰值波长典型 5.4 μm。截止波长典型 14.5 μm。光灵敏度典型 2.6 mA/W。探测率典型 1.6 × 10<sup>10</sup> cm・Hz<sup>1/2</sup>/W，× 是 U+00D7，中间的点是 U+30FB。噪声等效功率典型 5.5 × 10<sup>-12</sup> W/Hz<sup>1/2</sup>。上升时间典型 150 ns。端子电容典型 50 pF。规格表没有分流电阻和窗材料。测量条件写 Td=-196 ℃，℃ 是 U+2103，Cutoff wavelength: Wavelength at which signal/noise=1，Detectivity D*: λ=λp, fc=1200 Hz, Δf=1 Hz。光谱图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_15_new_Product_graph_svg/kirdb0673eb.svg，文件名是小写，并且带 eb。coreimg 文件名写成小写 kirdb0673eb.svg，时间戳 1635494742111。光谱图没有 alt。外形图题写 Dimensional outline (unit: mm)。外形图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_14_new_Product_Dimensional outline_svg/KIRDA0190.svg。coreimg 文件名写成小写 kirda0190.svg，时间戳 1787205869381。外形图没有 alt。相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，文件名是 disclaimer_en.pdf。安全注意事项 Safety consideration / Opto-semiconductors 标 34 KB/PDF，文件名是 notice_safe_e.pdf。化合物注意事项 Precautions / Compound opto-semiconductors (photosensors, light emitters) 标 390 KB/PDF，文件名是 kxx-a12047-eng.pdf。选型指南 Selection guide / Infrared detectors 标 2.2 MB/PDF，文件名是 infrared_kird0001e.pdf。技术笔记 Technical note / Compound opto-semiconductor photosensors 标 3.1 MB/PDF，文件名是 compound_kird9004e.pdf。In Focus 一栏列出 In Focus / Type II superlattice infrared detector P15409-901，标 288 KB/PDF，文件名是 hamahot_2019_t2sl_e.pdf。缩略图 alt 也写这一句。",
        "索引一级标题写 Type II superlattice infrared detector，detector 是单数。页面标题写 Type II superlattice infrared detector | Hamamatsu Photonics。说明写 Type II superlattice infrared detector with a sensitivity up extended to 14 μm band using Hamamatsu unique crystal growth technology and process technology.，sensitivity 后面多写了 up。这一行是第 1 行，newState 是 false。productType 写成 Liquid nitrogen cooling type。productName 写 Type II superlattice infrared detector。productExp 写 High sensitivity and high-speed IR detector (up to 14 μm band)。thumbAlt 是 null。缩略图文件名是 k_p15409-901_pp_xx.jpg。typeNameSort 写成 P15409-0901。封装的值写成 Metal，显示写成 Metal dewar。封装类别的值写成 Side-on，显示写成 Side-on type。冷却的值写成 Liquid，显示写成 Liquid nitrogen。感光面的值写成 φ0.1，显示写成 φ0.1 mm。截止波长的值写成 14.5，显示写成 14.5 μm。峰值的值写成 5.4，显示写成 5.4 μm。光灵敏度 2.6 mA/W。探测率 1.6 × 10<sup>10</sup>。噪声等效功率 5.5 × 10<sup>-12</sup>。上升时间 150 ns。端子电容 50 pF。手册标 398 KB。索引地址 " +
          index +
          "。联系地址末尾没有 .html。这一索引一共 1 行。",
        "手册 " +
          sheet +
          "。文件名是 p15409-901_kird1137e.pdf。pdf 信息里的 Title 写 Type II superlattice infrared detector P15409-901。Author 没有写。封面写 Type II superlattice infrared detector，再写 P15409-901。副题写成 High sensitivity and high-speed IR detector (up to 14 µm band)，µm 是 U+00B5。产品页二级标题把 µm 写成 μm。正文第一句和产品页相同。手册下一句写 This product is environmentally friendly infrared detector and does not use mercury or cadmium, which are substances restricted by the RoHS Directive.，cadmium 后面有逗号，Directive 的 D 是大写。产品页没有这个逗号，并把 Directive 写成 directive。手册末句写 It is a replacements for conventional products containing these substances.，replacements 是复数。产品页写成 replacement。手册特性标题写 Feature，是单数，三条内容相同。应用写 FTIR、Gas detection、Radiation thermometers。结构表感光面 ϕ0.1，ϕ 是 U+03D5。产品页和索引写成 φ0.1，φ 是 U+03C6。窗材料 ZnSe。封装 Metal dewar。冷却 Liquid nitrogen。反向电压 0.1 V。工作温度 -40 to +60 °C，贮存温度 -55 to +60 °C，° 是 U+00B0。注 *1 写 No dew condensation，正文把 surrounding 写成 surounding，把 characteristics 写成 charactaristics，把 reliability 写成 relaiablity，environment 是单数。电特性表头写 Tchip=-196 °C。峰值参数名写成 Peak sensitivity wavelangth，wavelength 少了一个 e，典型 5.4 µm。截止典型 14.5 µm。注 *2 写 Wavelength at which signal/noise=1。光灵敏度典型 2.6 A/W。产品页和索引写成 2.6 mA/W。分流电阻典型 2.5 kΩ，Ω 是 U+2126，条件 VR=10 mV。端子电容 50 pF。探测率最小 5.0 × 10^9、典型 1.6 × 10^10，单位写成 cm·Hz1/2/W，中间的点是 U+00B7，条件 (λp, 1200, 1)。噪声等效功率典型 5.5 × 10-12、最大 1.8 × 10-11。上升时间 150 ns，条件 VR=0 V，RL=50 Ω，0 to 63%。光谱图题写 Spectral response (D*)，条件 Typ. Tchip=-196 °C，纵轴写 D* (cm∙Hz1/2/W)，中间的点是 U+2219，图号 KIRDB0673EB。产品页资源名是 kirdb0673eb.svg。线性图题写 Linearity，条件 Typ. Tchip=-196 °C, λ=1.55 µm，横轴写 Incident light level (μW)，这里的 μ 是 U+03BC，图号 KIRDB0677EB。产品页没有这张线性图。外形图题写 Dimensional outline (unit: mm)，outline 是单数。图上写 LN2 fill port ɸ12.5 ± 0.5、ɸ51 ± 1、LN2 fill port plug、32 ± 1、ɸ63.5 ± 1、44.5 ± 1、46 ± 1、Pump-out pipe ɸ9.5 ± 0.5、ɸ28.5 ± 0.5、6.5 ± 0.5、72 ± 1、Output、95 ± 1、102 ± 1、Photosensitive surface、lead、172 ± 2、10 ± 1、37 ± 1、10.4 ± 0.5、ɸ66.8 ± 1、Detector (anode)、NC、Detector (cathode)。ɸ 是 U+0278，± 是 U+00B1。图号 KIRDA0190EF。产品页资源名是 KIRDA0190.svg。相关产品写 C4159-01 和 C15780-401。手册注意事项列出 Disclaimer、Safety consideration / Opto-semiconductor products、Precautions / Compound opto-semiconductors (photosensors, light emitters)。产品页安全注意事项写成 Safety consideration / Opto-semiconductors。手册没有列出 In Focus。产品页列出了。In Focus 文件 " +
          infocus +
          "。pdf 信息里的 Title 写 In Focus / Type II superlattice infrared detector P15409-901。封面写 Type II Superlattice Infrared Detector P15409-901，Superlattice 的 S 是大写，并写 Compound Opto-semiconductor that Can Detect up to 14.5 μm。这一份不是产品手册，日期仍按手册末页。末页写 Information described in this material is current as of July 2026。目录号写 Cat. No. KIRD1137E04。日期写 Jul. 2026 DN。并写 Created in Japan。记为约 2026 年 7 月。产品页峰值、截止、探测率、噪声等效功率、上升时间和端子电容对得上手册典型值。产品页光灵敏度单位和手册不同。产品页测量条件写 Td=-196 ℃，手册电特性写 Tchip=-196 °C。手册应用写 FTIR，对得上医疗与科学。Gas detection 和 Radiation thermometers 对不上本站另外几个应用标签。没有写 TOF，也没有写飞行时间。这一只是单点长波探测器，光谱响应是探测率曲线，不是按波段成像，所以不放在光谱探测下面。",
      ]),
    ],
  },
];
