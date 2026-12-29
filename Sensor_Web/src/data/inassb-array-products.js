const page = (name, date, url, points, linkLabel = "打开产品页") => ({
  name,
  date,
  url,
  linkLabel,
  points,
});

const part = (name) =>
  `https://www.hamamatsu.com/us/en/product/optical-sensors/infrared-detector/inassb-photovoltaic-detector-array/${name}.html`;

const sheet =
  "https://www.hamamatsu.com/content/dam/hamamatsu-photonics/sites/documents/99_SALES_LIBRARY/ssd/p15742_series_kird1139e.pdf";

const index =
  "https://www.hamamatsu.com/us/en/product/optical-sensors/infrared-detector/inassb-photovoltaic-detector-array.html";

const docs =
  "相关文档里免责声明 Disclaimer / Opto-semiconductors 标 37 KB/PDF，文件名是 disclaimer_en.pdf。安全注意事项 Safety consideration / Opto-semiconductors 标 34 KB/PDF，文件名是 notice_safe_e.pdf。化合物注意事项 Precautions / Compound opto-semiconductors (photosensors, light emitters) 标 390 KB/PDF，文件名是 kxx-a12047-eng.pdf。选型指南 Selection guide / Infrared detectors 标 2.2 MB/PDF，文件名是 infrared_kird0001e.pdf。技术笔记 Technical note / Compound opto-semiconductor photosensors 标 3.1 MB/PDF，文件名是 compound_kird9004e.pdf。这一页没有表面贴装注意事项，也没有二氧化碳应用笔记。";

const body = (name, elements) =>
  `产品页没有写发布日期。导语写 InAsSb photovoltaic detector array，array 是单数。页面标题和 og:title 写成 InAsSb photovoltaic detector array ${name}，型号和竖线之间有一个空格。keywords 写了两次 InAsSb photovoltaic detector arrays，中间是逗号。这一页没有 name="description"。og:description 是空标签，没有 content。型号区 class 含 Type--Migration。二级标题写在 h2 的 span class="Txt__Limit" 里，中间有一个 br，上一行是 Low crosstalk IR detector array (up to 5 μm band)，detector 是单数，下一行是 ${elements}-element arrays，arrays 是复数。μ 是 U+03BC。二级标题下面是一个只含不换行空格的 p，U+00A0，然后是正文。第一句写 The P15742 series is one-dimensional InAsSb photovoltaic detector array in a ceramic DIP (dual inline package).，series 后面用 is，detector array 是单数。The 后面是普通空格。下一句写 They have a back-illuminated structure that achieves low crosstalk. These are environmentally friendly infrared detectors that do not use lead, mercury, or cadmium, which are substances restricted by the RoHS Directive.，Directive 的 D 是大写。正文后面直接是特性。特性前面是 br，Features 是粗体，后面是 br。三条都是连字符后面有一个空格：High sensitivity、Low crosstalk、RoHS compliant (lead, mercury, cadmium free)。下载标 Datasheet 341 KB/PDF。面包屑 aria-label 写 InAsSb photovoltaic detector array ${name}。主图没有 alt。没有图注。锚点是 Specifications、Spectral response、Dimensional outline (unit: mm) 和 Related documents。unit 的 u 是小写。相关产品这一块是空的，class 是 JS__Load--ContentsRelated1 State--Hide，没有列型号。一级标题写 ${name}。这一页没有 State--New。`;

export const inassbArrayProducts = [
  {
    id: "p15742",
    date: "2026-07",
    companyId: "hamamatsu",
    category: "product",
    title: "P15742：滨松一维 InAsSb 光伏红外探测器阵列",
    summary:
      "两只产品页都没有写发布日期。手册文件名是 p15742_series_kird1139e.pdf。末页写 Cat. No. KIRD1139E05 和 Jul. 2026 DN，并写 Information described in this material is current as of July 2026，记为约 2026 年 7 月。索引 newState 都是 false，分别是第 1 行和第 2 行。两只都不制冷，峰值 4.1 μm，截止 5.3 μm，上升时间 15 ns。P15742-016DS 是 16 元，每元 0.45 × 0.7 mm，封装 18-pin ceramic DIP，光灵敏度 6.5 mA/W。P15742-046DS 是 46 元，每元 0.2 × 0.7 mm，封装 48-pin ceramic DIP，光灵敏度 14.6 mA/W。",
    applications: ["scientific"],
    technologies: [],
    models: [
      page("P15742-016DS", "2026-07", part("P15742-016DS"), [
        body("P15742-016DS", "16") +
          "主图 src 写成 k_p15742-016ds_pp_xx.jpg.thumb.252.252.jpg。",
        "规格表元件数 16。每元尺寸写成 Element size/element，0.45 × 0.7 mm，乘号是 U+00D7。封装 18-pin ceramic DIP。冷却 Non-cooled。峰值波长典型 4.1 μm。截止波长典型 5.3 μm。光灵敏度典型 6.5 mA/W。探测率典型 1.0 × 10<sup>9</sup> cm・Hz<sup>1/2</sup>/W，× 是 U+00D7，中间的点是 U+30FB。噪声等效功率典型 5.6 × 10<sup>-11</sup> W/Hz<sup>1/2</sup>。上升时间典型 15 ns。端子电容典型 40 pF。规格表没有分流电阻、元件间距和窗材料。测量条件写 Ta=25 ℃，℃ 是 U+2103，Detectivity D*: (λp, 1200, 1), Terminal capacitance: V<sub>R</sub>=0 V, f=1 MHz。光谱图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_14_new_Product_Dimensional outline_svg/KIRDB0687.svg，路径落在外形图目录里。coreimg 文件名写成小写 kirdb0687.svg，时间戳 1787191189524。光谱图没有 alt。外形图题写 Dimensional outline (unit: mm)。外形图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_14_new_Product_Dimensional outline_svg/KIRDA0270.svg。coreimg 文件名写成小写 kirda0270.svg，时间戳 1787191189575。外形图没有 alt。" +
          docs,
        "索引一级标题写 InAsSb photovoltaic detector arrays。页面标题写 InAsSb photovoltaic detector arrays | Hamamatsu Photonics。说明写 1D InAsSb photovoltaic arrays detectable up to 5 μm. 16-element and 46-element arrays are available.。这一行是第 1 行，newState 是 false。productName 写 InAsSb photovoltaic detector array。productExp 写成 Low crosstalk IR detector array (up to 5 μm band)<br>16-element arrays。thumbAlt 是 null。缩略图文件名是 k_p15742-016ds_pp_xx.jpg。typeNameSort 写成 P15742-0016DS。封装的值写成 18-pin ceramic，显示写成 18-pin ceramic DIP。冷却 Non-cooled。感光面的值写成 0.45 × 0.7，显示写成 0.45 × 0.7 mm。截止波长的值写成 5.3，显示写成 5.3 μm。峰值的值写成 4.1，显示写成 4.1 μm。光灵敏度 6.5 mA/W。探测率 1.0 × 10<sup>9</sup>。噪声等效功率 5.6 × 10<sup>-11</sup>。上升时间 15 ns。端子电容 40 pF。手册标 341 KB。索引地址 " +
          index +
          "。联系地址末尾没有 .html。P15742-046DS 是同一前缀，放在这一页。这一索引一共 2 行。",
        "手册 " +
          sheet +
          "。文件名是 p15742_series_kird1139e.pdf。pdf 信息里的 Title 写 InAsSb photovoltaic detector arrays P15742 series。Author 没有写。封面写 InAsSb photovoltaic detector arrays，再写 P15742 series。副题写成 Low crosstalk IR detector arrays (up to 5 µm band)，arrays 是复数，µm 是 U+00B5，下一行写 16-element / 46-element arrays。产品页二级标题写成 array，并把 µm 写成 μm。正文和产品页相同：The P15742 series is one-dimensional InAsSb photovoltaic detector array in a ceramic DIP (dual inline package).。特性写 High sensitivity、Low crosstalk、RoHS compliant (lead, mercury, cadmium free)。应用写 Infrared spectrophotometry、Temperature measurement、Remote sensing。结构表 P15742-016DS 元件数 16。每元尺寸 0.45 × 0.7，乘号是 U+00D7。元件间距 0.5 mm。窗材料 Sapphire 印在两只共用的格子里。封装 18-pin ceramic DIP。结构表没有写冷却。反向电压 1 V。工作温度 -20 to +70 °C，贮存温度 -20 to +80 °C，° 是 U+00B0，条件写 No dew condensation。注 *1 写 When there is a temperature difference between a product and the surrounding area in high humidity environments, dew condensation may occur on the product surface。电特性表头写 Ta=25 °C, per element。峰值 4.1 µm。截止最小 5、典型 5.3 µm。光灵敏度最小 5、典型 6.5 mA/W。分流电阻最小 70、典型 180 kΩ，Ω 是 U+2126，条件 VR=10 mV。探测率最小 8 × 10^8、典型 1 × 10^9，单位写成 cm·Hz1/2/W，中间的点是 U+00B7，条件 (λp, 1200, 1)。产品页探测率典型写成 1.0 × 10<sup>9</sup>。上升时间 15 ns，条件 VR=0 V，RL=50 Ω，10 to 90%，λ=1.55 µm。端子电容 40 pF。噪声等效功率典型 5.6 × 10-11、最大 7 × 10-11。注写 Uniform irradiation on the entire photosensitive area。光谱图题写 Spectral response，条件 Typ. Ta=25 °C，纵轴写 D* (cm⸱Hz1/2/W)，中间的点是 U+2E31，图号 KIRDB0687EB。产品页资源名是 KIRDB0687.svg。分流电阻温度图条件写 Typ.，图号 KIRDB0707EA。串扰图条件写 Typ. Ta=25 °C, λ=1.55 µm, VR=0 V, light spot size: approx. ɸ10 μm，ɸ 是 U+0278，这里的 μm 是 U+03BC，图号 KIRDB0708EA。外形图题写 Dimensional outlines (unit: mm)，outlines 是复数。P15742-016DS 图上写 22.86 ± 0.25、20.7 ± 0.1、1.95 ± 0.2、Window material、0.25 ± 0.05、7.87 ± 0.25、7.62 ± 0.25、5.7 ± 0.15、7.49 ± 0.2、Photosensitive surface、Index mark、1 ch、Photosensitive area、2.16 ± 0.25、0.5 ± 0.05、1.37 ± 0.2、0.89 ± 0.25、4.0 min.、2.54 ± 0.15、0.46 ± 0.05、20.32 ± 0.15，并写 Chip position accuracy with respect to package center，X, Y≤±0.3, θ≤±3°。± 是 U+00B1，≤ 是 U+2264，θ 是 U+03B8。图号 KIRDA0270EA。产品页资源名是 KIRDA0270.svg。感光面细部表写 16 元时 x 是 0.45、H 是 0.5，V 是 0.7，图号 KIRDC0131EA。引脚表写 1 和 10 是 KC，其余是通道号。注写 KC: cathode (common), other than cathode: anode。焊接写 Solder temperature: 260℃ (5 s or less, once)，℃ 是 U+2103，并写 Solder the leads at a point at leat 1.5mm away from the package body.，least 印成 leat，1.5 和 mm 之间没有空格。手册注意事项列出 Disclaimer、Safety consideration / Opto-semiconductor products、Precautions / Compound opto-semiconductors (photosensors, light emitters)。产品页安全注意事项写成 Safety consideration / Opto-semiconductors。末页写 Information described in this material is current as of July 2026。目录号写 Cat. No. KIRD1139E05。日期写 Jul. 2026 DN。并写 Created in Japan。记为约 2026 年 7 月。产品页峰值、截止、光灵敏度、噪声等效功率、上升时间和端子电容对得上手册典型值。产品页测量条件的 (λp, 1200, 1) 对得上手册探测率条件。手册应用写 Infrared spectrophotometry，对得上医疗与科学。Temperature measurement 和 Remote sensing 对不上本站另外几个应用标签。没有写 TOF，也没有写飞行时间。这一只是一维阵列，光谱响应是探测率曲线，不是按波段成像，所以不放在光谱探测下面。",
      ]),
      page("P15742-046DS", "2026-07", part("P15742-046DS"), [
        body("P15742-046DS", "46") +
          "主图 src 写成 k_p15742-046ds_pp_xx.jpg.thumb.252.252.jpg。",
        "规格表元件数 46。每元尺寸写成 Element size/element，0.2 × 0.7 mm，乘号是 U+00D7。封装 48-pin ceramic DIP。冷却 Non-cooled。峰值波长典型 4.1 μm。截止波长典型 5.3 μm。光灵敏度典型 14.6 mA/W。探测率典型 1.0 × 10<sup>9</sup> cm・Hz<sup>1/2</sup>/W，× 是 U+00D7，中间的点是 U+30FB。噪声等效功率典型 4.2 × 10<sup>-11</sup> W/Hz<sup>1/2</sup>。上升时间典型 15 ns。端子电容典型 50 pF。规格表没有分流电阻、元件间距和窗材料。测量条件与 P15742-016DS 相同。光谱图仍是 KIRDB0687.svg，data-asset 仍落在外形图目录里，coreimg 时间戳 1787191190676。外形图题写 Dimensional outline (unit: mm)。外形图 data-asset 写成 /content/dam/hamamatsu-photonics/sites/images/03_SSD/03_14_new_Product_Dimensional outline_svg/KIRDA0271.svg。coreimg 文件名写成小写 kirda0271.svg，时间戳 1787191190730。外形图没有 alt。相关文档和 P15742-016DS 相同。",
        "索引这一行是第 2 行，newState 是 false。productExp 写成 Low crosstalk IR detector array (up to 5 μm band)<br>46-element arrays。thumbAlt 是 null。缩略图文件名是 k_p15742-046ds_pp_xx.jpg。typeNameSort 写成 P15742-0046DS。封装的值写成 48-pin ceramic，显示写成 48-pin ceramic DIP。冷却 Non-cooled。感光面的值写成 0.2 × 0.7，显示写成 0.2 × 0.7 mm。截止波长 5.3 μm。峰值 4.1 μm。光灵敏度 14.6 mA/W。探测率 1.0 × 10<sup>9</sup>。噪声等效功率 4.2 × 10<sup>-11</sup>。上升时间 15 ns。端子电容 50 pF。手册标 341 KB。联系地址末尾没有 .html。这一行是索引最后一行。",
        "手册结构表 P15742-046DS 元件数 46。每元尺寸 0.2 × 0.7。元件间距 0.25 mm。封装 48-pin ceramic DIP。窗材料仍是共用的 Sapphire。电特性峰值 4.1 µm，截止最小 5、典型 5.3 µm。光灵敏度最小 11.6、典型 14.6 mA/W。分流电阻最小 24、典型 60 kΩ。探测率最小 8 × 10^8、典型 1 × 10^9。上升时间 15 ns。端子电容 50 pF。噪声等效功率典型 4.2 × 10-11、最大 5.3 × 10-11。光谱图仍是 KIRDB0687EB，两只共用一条曲线。串扰图条件与 P15742-016DS 相同，图号 KIRDB0709EA。外形图题仍写 Dimensional outlines (unit: mm)。P15742-046DS 图上写 65.0 ± 0.65、22.8 ± 0.35、1.35 ± 0.2、Window material、0.25 ± 0.05、15.24 ± 0.25、15.49 ± 0.25、15.11 ± 0.25、8.5 ± 0.35、Photosensitive surface、Index mark、1 ch、Photosensitive area、3.0 ± 0.3、4±1，4 和 ± 之间没有空格，2.54 ± 0.13、0.46 ± 0.05、58.42 ± 0.2，并写 Chip position accuracy with respect to package center，X, Y≤±0.3, θ≤±3°。图号 KIRDA0271EA。产品页资源名是 KIRDA0271.svg。感光面细部表写 46 元时 x 是 0.2、H 是 0.25，V 仍是共用的 0.7。引脚表写 1 和 25 是 KC。手册应用和日期与 P15742-016DS 相同。没有写 TOF，也没有写飞行时间。这一只也是一维阵列，光谱响应是探测率曲线，不是按波段成像，所以不放在光谱探测下面。",
      ]),
    ],
  },
];
