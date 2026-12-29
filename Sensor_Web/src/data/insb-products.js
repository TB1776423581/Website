const page = (name, date, url, points, linkLabel = "打开产品页") => ({
  name,
  date,
  url,
  linkLabel,
  points,
});

const part = (name) =>
  `https://www.hamamatsu.com/us/en/product/optical-sensors/infrared-detector/insb-photovoltaic-detector/${name}.html`;

const sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/p5968-060_etc_kird1039e.pdf";

const index =
  "https://www.hamamatsu.com/us/en/product/optical-sensors/infrared-detector/insb-photovoltaic-detector.html";

const docs =
  "相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，文件名是 disclaimer_en.pdf。化合物注意事项 Precautions / Compound opto-semiconductors (photosensors, light emitters) 标 390 KB/PDF，文件名是 kxx-a12047-eng.pdf。选型指南 Selection guide / Infrared detectors 标 2.2 MB/PDF，文件名是 infrared_kird0001e.pdf。技术笔记 Technical note / Compound opto-semiconductor photosensors 标 3.1 MB/PDF，文件名是 compound_kird9004e.pdf。这一页没有列出安全注意事项。";

const body = (name) =>
  `产品页没有写发布日期。导语写 InSb photovoltaic detector。页面标题和 og:title 写成 InSb photovoltaic detector ${name}，型号和竖线之间有一个空格。keywords 写 InSb photovoltaic detectors，只写一次。这一页没有 name="description"。og:description 是空标签，没有 content。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class="Txt__Limit" 里，是一行：Low noise and high-speed IR detector (3 μm to 5 μm band)。detector 是单数。μ 是 U+03BC。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文。第一句写 The ${name} is a photovoltaic detector having high sensitivity in the so-called atmospheric window at 3 μm to 5 μm.，The 后面是普通空格。下一句写 Custom devices are also available to meet your special request.，request 是单数。正文后面直接是特性，中间没有再放一个只含不换行空格的 p。特性前面是 br，Features 是粗体，后面是 br。两条都是连字符后面有一个空格：Cooling hold time: 12 hours、Built-in preamp type available。下载标 Datasheet 331 KB/PDF。面包屑 aria-label 写 InSb photovoltaic detector ${name}。主图 src 写成 k_p5968-060_-100_-200_etc_pp_xx.jpg.thumb.252.252.jpg。主图没有 alt。没有图注。锚点是 Specifications、Spectral response、Dimensional outline (unit: mm) 和 Related documents。unit 的 u 是小写。一级标题写 ${name}。这一页没有 State--New。`;

export const insbProducts = [
  {
    id: "p5968",
    date: "2026-07",
    companyId: "hamamatsu",
    category: "product",
    title: "P5968：滨松液氮制冷 InSb 光伏红外探测器",
    summary:
      "四只产品页都没有写发布日期。手册文件名是 p5968-060_etc_kird1039e.pdf。末页写 Cat. No. KIRD1039E11 和 Jul. 2026 DN，并写 Information described in this material is current as of July 2026，记为约 2026 年 7 月。索引 newState 都是 false，分别是第 1 到第 4 行。四只封装都是 Metal dewar，冷却都是 Liquid nitrogen，峰值 5.3 μm，截止 5.5 μm。感光面分别是 φ0.6 mm、φ1 mm、φ2 mm 和 φ3 mm。上升时间分别是 30 ns、70 ns、150 ns 和 600 ns。",
    applications: ["scientific"],
    technologies: [],
    models: [
      page("P5968-060", "2026-07", part("P5968-060"), [
        body("P5968-060") +
          "相关产品列出 Amplifier for infrared detector C4159-01 和 Infrared detector module with preamp P7751-01。C4159-01 是放大器，不是传感器，不放进这一页。P7751-01 是带前置放大器的模块，前缀不同，不放进这一页。",
        "规格表元件数 1。感光面 φ0.6 mm，φ 是 U+03C6。封装 Metal dewar。冷却 Liquid nitrogen。峰值波长典型 5.3 μm。截止波长典型 5.5 μm。上升时间典型 30 ns。规格表没有光灵敏度、探测率、噪声等效功率、分流电阻和端子电容。测量条件写 Td=-196 ℃，℃ 是 U+2103，Detectivity D*: λ=λp, fc=1200 Hz, Δf=1 Hz，尽管这一页没有列出探测率。光谱图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_15_new_Product_graph_svg/KIRDB0063.svg。coreimg 文件名写成小写 kirdb0063.svg，时间戳 1787212340454。光谱图没有 alt。外形图题写 Dimensional outline (unit: mm)。外形图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_14_new_Product_Dimensional outline_svg/KIRDA0190.svg。coreimg 文件名写成小写 kirda0190.svg，时间戳 1787212340625。外形图没有 alt。" +
          docs,
        "索引一级标题写 InSb photovoltaic detectors。页面标题写 InSb photovoltaic detectors | Hamamatsu Photonics。说明写 High-speed, low-noise infrared detectors that deliver high sensitivity in the atmospheric window between 3 μm to 5 μm. Infrared light in the 5 μm band can be detected with peak sensitivity and high response speed.。这一行是第 1 行，newState 是 false。productType 写成 Liquid nitrogen。productName 写 InSb photovoltaic detector。productExp 写 Low noise and high-speed IR detector (3 μm to 5 μm band)。thumbAlt 是 null。缩略图文件名是 k_p5968-060_-100_-200_etc_pp_xx.jpg。typeNameSort 写成 P05968-0060。感光面的值写成 φ0.6，显示写成 φ0.6 mm。元件数 1。冷却的值写成 Liquid，显示写成 Liquid nitrogen。上升时间 30 ns。封装的值写成 Metal，显示写成 Metal dewar。手册标 331 KB。索引地址 " +
          index +
          "。联系地址末尾没有 .html。其余三只 P5968 是同一前缀，放在这一页。这一索引一共 4 行。",
        "手册 " +
          sheet +
          "。文件名是 p5968-060_etc_kird1039e.pdf。pdf 信息里的 Title 写 InSb photovoltaic detectors P5968 series。Author 没有写。封面写 InSb photovoltaic detectors，再写 P5968 series。副题写成 Low noise and high-speed IR detectors (3 µm to 5 µm band)，detectors 是复数，µm 是 U+00B5。产品页二级标题写成 detector，并把 µm 写成 μm。正文写 The P5968 series are photovoltaic detectors having high sensitivity in the so-called atmospheric window at 3 to 5 µm.。并写 Custom devices are also available to meet your special requests.，requests 是复数。特性写 Cooling hold time: 12 hours or more (at the time of shipment)、Built-in preamp type available、Built-in preamp allows high precision photometry.、P7751-01 (Uses P5968-060.)、P7751-02 (Uses P5968-200.)。产品页特性写成 Cooling hold time: 12 hours，没有写 or more。应用写 Thermometers (radiometers)、Gas analysis、FTIR、Spectrophotometry。结构表窗材料 Si，注写 Window material Si=silicon (with AR coated)。封装 Metal dewar。冷却写成两行 Liquid nitrogen。P5968-060 感光面 ɸ0.6，ɸ 是 U+0278。元件数 1。反向电压 0.5 V。工作温度 -40 to +60 °C，贮存温度 -55 to +60 °C，° 是 U+00B0。注 *2 写 No dew condensation。电特性表头写 Typ. unless otherwise noted。芯片温度 -196 °C，四只共用。峰值 5.3 µm，截止 5.5 µm，光灵敏度 2.5 A/W，探测率最小 1.1 × 10^11、典型 1.6 × 10^11，这几项四只共用。P5968-060 分流电阻 1 × 10^7 Ω，Ω 是 U+2126。噪声等效功率 3.3 × 10-13。上升时间 30 ns，条件 VR=0 V，RL=50 Ω，0 to 63 %。端子电容 30 pF。光谱图题写 Spectral response，条件 Typ. Tchip=-196 ˚C，˚ 是 U+02DA。纵轴写 D* (λp, 1200, 1) (cm ∙ Hz1/2/W)，中间的点是 U+2219。图号 KIRDB0063EG。产品页资源名是 KIRDB0063.svg。线性图题写 Linearity (P5968-100)，条件 Typ. Tchip=-196 °C，这里的 ° 是 U+00B0。图号 KIRDB0466EB。外形图题写 Dimensional outline (unit: mm)，outline 是单数。图上写 LN2 fill port ɸ12.5 ± 0.5、ɸ51 ± 1、ɸ63.5 ± 1、ɸ28.5 ± 0.5、Pump-out pipe ɸ9.5 ± 0.5、Photosensitive surface、172 ± 2、ɸ66.8 ± 1。ɸ 是 U+0278，± 是 U+00B1。图号 KIRDA0190EF。产品页资源名是 KIRDA0190.svg。相关产品写 C4159-01 (P5968-060/-100)、C4159-04 (P5968-200)，并写 Custom amplifier is also available for use with P5968-300 (ϕ3 mm)。手册注意事项列出 Disclaimer、Safety consideration、Precautions / Compound opto-semiconductors (photosensors, light emitters)。产品页没有列出 Safety consideration。末页写 Information described in this material is current as of July 2026。目录号写 Cat. No. KIRD1039E11。日期写 Jul. 2026 DN。并写 Created in Japan。记为约 2026 年 7 月。产品页峰值、截止和上升时间对得上手册。产品页测量条件写 Td=-196 ℃。手册电特性写 Tchip -196 °C。手册应用写 FTIR 和 Spectrophotometry，对得上医疗与科学。Thermometers 和 Gas analysis 对不上本站另外几个应用标签。没有写 TOF，也没有写飞行时间。这一只是单点中红外探测器，不是按波段成像，所以不放在光谱探测下面。",
      ]),
      page("P5968-100", "2026-07", part("P5968-100"), [
        body("P5968-100") +
          "相关产品只列出 Amplifier for infrared detector C4159-01。C4159-01 是放大器，不是传感器，不放进这一页。",
        "规格表元件数 1。感光面 φ1 mm，φ 是 U+03C6。封装 Metal dewar。冷却 Liquid nitrogen。峰值波长典型 5.3 μm。截止波长典型 5.5 μm。上升时间典型 70 ns。规格表没有光灵敏度、探测率、噪声等效功率、分流电阻和端子电容。测量条件与 P5968-060 相同。光谱图仍是 KIRDB0063.svg，coreimg 时间戳 1787212419558。外形图仍是 KIRDA0190.svg，coreimg 时间戳 1787212419718。相关文档和 P5968-060 相同。",
        "索引这一行是第 2 行，newState 是 false。productExp 和 P5968-060 相同。thumbAlt 是 null。缩略图和 P5968-060 相同。typeNameSort 写成 P05968-0100。感光面的值写成 φ1，显示写成 φ1 mm。上升时间 70 ns。手册标 331 KB。",
        "手册结构表 P5968-100 感光面 ɸ1。分流电阻 1 × 10^6 Ω。噪声等效功率 5.5 × 10-13。上升时间 70 ns。端子电容 100 pF。线性图标的是 P5968-100。手册相关产品把 C4159-01 写给 P5968-060/-100。手册应用和日期与 P5968-060 相同。没有写 TOF。这一只也是单点探测器，不放在光谱探测下面。",
      ]),
      page("P5968-200", "2026-07", part("P5968-200"), [
        body("P5968-200") +
          "相关产品列出 Amplifier for infrared detector C4159-04 和 Infrared detector module with preamp P7751-02。C4159-04 是放大器，不是传感器，不放进这一页。P7751-02 是带前置放大器的模块，前缀不同，不放进这一页。",
        "规格表元件数 1。感光面 φ2 mm，φ 是 U+03C6。封装 Metal dewar。冷却 Liquid nitrogen。峰值波长典型 5.3 μm。截止波长典型 5.5 μm。上升时间典型 150 ns。规格表没有光灵敏度、探测率、噪声等效功率、分流电阻和端子电容。测量条件与 P5968-060 相同。光谱图仍是 KIRDB0063.svg，coreimg 时间戳 1787212532655。外形图仍是 KIRDA0190.svg，coreimg 时间戳 1787212532705。相关文档和 P5968-060 相同。",
        "索引这一行是第 3 行，newState 是 false。productExp 和 P5968-060 相同。thumbAlt 是 null。缩略图和 P5968-060 相同。typeNameSort 写成 P05968-0200。感光面的值写成 φ2，显示写成 φ2 mm。上升时间 150 ns。手册标 331 KB。",
        "手册结构表 P5968-200 感光面 ɸ2。分流电阻 1 × 10^5 Ω。噪声等效功率 1.1 × 10-12。上升时间 150 ns。端子电容 200 pF。手册相关产品写 C4159-04 (P5968-200)，并写 P7751-02 使用 P5968-200。手册应用和日期与 P5968-060 相同。没有写 TOF。这一只也是单点探测器，不放在光谱探测下面。",
      ]),
      page("P5968-300", "2026-07", part("P5968-300"), [
        body("P5968-300") +
          "相关产品这一块是空的，class 是 JS__Load--ContentsRelated1 State--Hide，没有列型号。",
        "规格表元件数 1。感光面 φ3 mm，φ 是 U+03C6。封装 Metal dewar。冷却 Liquid nitrogen。峰值波长典型 5.3 μm。截止波长典型 5.5 μm。上升时间典型 600 ns。规格表没有光灵敏度、探测率、噪声等效功率、分流电阻和端子电容。测量条件与 P5968-060 相同。光谱图仍是 KIRDB0063.svg，coreimg 时间戳 1787212521836。外形图仍是 KIRDA0190.svg，coreimg 时间戳 1787212521884。相关文档和 P5968-060 相同。",
        "索引这一行是第 4 行，newState 是 false。productExp 和 P5968-060 相同。thumbAlt 是 null。缩略图和 P5968-060 相同。typeNameSort 写成 P05968-0300。感光面的值写成 φ3，显示写成 φ3 mm。上升时间 600 ns。手册标 331 KB。这一行是索引最后一行。",
        "手册结构表 P5968-300 感光面 ɸ3。分流电阻 5 × 10^4 Ω。噪声等效功率 1.6 × 10-12。上升时间 600 ns。端子电容 900 pF。手册相关产品写 Custom amplifier is also available for use with P5968-300 (ϕ3 mm)。产品页相关产品没有列出放大器。手册应用和日期与 P5968-060 相同。没有写 TOF，也没有写飞行时间。这一只是单点中红外探测器，不是按波段成像，所以不放在光谱探测下面。",
      ]),
    ],
  },
];
